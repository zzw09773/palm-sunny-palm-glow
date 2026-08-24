import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, Play, Scale } from "lucide-react";
import { toast } from "sonner";
import { HostNotice } from "@/components/host-notice";
import { AlertsList } from "@/components/alerts-list";
import { AppHeader } from "@/components/app-header";
import { CitationBody } from "@/components/citation-panel";
import { DocumentPanel } from "@/components/document-panel";
import { DraftView } from "@/components/draft-view";
import { MappingTable, type CiteTarget } from "@/components/mapping-table";
import { PipelineBoard } from "@/components/pipeline-board";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { analyzeCase } from "@/lib/analyze";
import {
  applyDemoAdvice,
  buildDemoDraft,
  createDemoCase,
  DEMO_CASE_ID,
} from "@/lib/demo-case";
import { mergeCoverageAlerts, FORCE_LABEL } from "@/lib/knowledge";
import { generateDraft } from "@/lib/draft";
import {
  assertCanRunDraft,
  assertCanRunLegal,
  bulkConfirmable,
  formatReviewTime,
  gateMessage,
  isActorOk,
  openCaseBlocks,
} from "@/lib/gate";
import { analyzeLegal } from "@/lib/legal";
import { DRAFT_STEPS, LEGAL_STEPS, MAPPING_STEPS } from "@/lib/pipeline";
import { useCases, rehydrateCases } from "@/lib/store";
import { missingDocAlerts } from "@/lib/verify";
import type { CaseRecord, HumanStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/case/$caseId")({
  component: CaseWorkspace,
});

type Tab = "table" | "docs" | "flow" | "draft" | "gate";

function CaseWorkspace() {
  const { caseId } = Route.useParams();
  const hydrated = useCases((s) => s.hydrated);
  const setHydrated = useCases((s) => s.setHydrated);
  const record = useCases((s) => s.cases.find((c) => c.id === caseId));
  const ensureDemo = useCases((s) => s.ensureDemo);
  const patch = useCases((s) => s.patch);
  const updateDocuments = useCases((s) => s.updateDocuments);
  const setRowHuman = useCases((s) => s.setRowHuman);
  const confirmClearRows = useCases((s) => s.confirmClearRows);
  const ackCaseAlert = useCases((s) => s.ackAlert);
  const signer = useCases((s) => s.signer);
  const setSigner = useCases((s) => s.setSigner);

  const [tab, setTab] = useState<Tab>("table");
  const [cite, setCite] = useState<CiteTarget | null>(null);
  const rec = record;
  const openedId = rec?.id;

  useEffect(() => {
    if (record?.phase === "drafted" && record.draft) setTab("draft");
    else if (record) setTab("table");
  }, [openedId]);

  useEffect(() => {
    void rehydrateCases().then(() => setHydrated());
  }, [setHydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (caseId === DEMO_CASE_ID && !record) ensureDemo();
  }, [hydrated, caseId, record, ensureDemo]);

  const review = useMemo(() => {
    if (!rec) return { total: 0, confirmed: 0, pending: 0, advised: 0 };
    return {
      total: rec.rows.length,
      confirmed: rec.rows.filter((r) => r.human.status === "confirmed").length,
      pending: rec.rows.filter((r) => r.human.status !== "confirmed").length,
      advised: rec.rows.filter((r) => r.advice).length,
    };
  }, [rec]);

  if (!hydrated || (caseId === DEMO_CASE_ID && !record)) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-sm text-muted-foreground">
        載入卷宗…
      </div>
    );
  }

  if (!rec) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-serif text-xl">找不到這個案件</p>
        <Button asChild>
          <Link to="/">回到首頁</Link>
        </Button>
      </div>
    );
  }

  const running = rec.pipelineStatus === "running";
  const blocks = openCaseBlocks(rec.alerts);
  const confirmable = bulkConfirmable(rec.rows, rec.alerts);
  const signerOk = isActorOk(signer);
  const next = nextAction(review, rec.phase, Boolean(rec.draft), blocks.length, signerOk);

  async function runSteps(steps: { id: string }[], delay: number) {
    if (!rec) return;
    for (const step of steps) {
      patch(rec.id, { pipelineStatus: "running", pipelineStep: step.id });
      await wait(delay);
    }
  }

  async function runMapping() {
    if (!rec) return;
    const blocking = missingDocAlerts(rec.documents).filter((a) => a.severity === "block");
    if (blocking.length) {
      toast.error(blocking[0]?.message ?? "必要文件不足");
      setTab("docs");
      return;
    }

    patch(rec.id, {
      pipelineStatus: "running",
      pipelineStep: "2-1",
      pipelineError: undefined,
      draft: null,
    });
    setTab("flow");

    if (rec.isDemo) {
      await runSteps(MAPPING_STEPS, 280);
      const fresh = createDemoCase();
      patch(rec.id, {
        meta: fresh.meta,
        rows: fresh.rows,
        alerts: fresh.alerts,
        documents: rec.documents.length ? rec.documents : fresh.documents,
        pipelineStatus: "complete",
        pipelineStep: "2-6",
        phase: "mapped",
        draft: null,
      });
      setTab("table");
      toast.success("對照表已備妥。請逐列確認後，再做法源分析。");
      return;
    }

    await runSteps(MAPPING_STEPS.slice(0, 4), 160);
    const result = await analyzeCase({ data: { documents: rec.documents } });
    if (!result.ok) {
      patch(rec.id, { pipelineStatus: "error", pipelineError: result.error, pipelineStep: "" });
      toast.error(result.error);
      return;
    }
    await runSteps(MAPPING_STEPS.slice(4), 140);
    patch(rec.id, {
      meta: result.result.meta,
      rows: result.result.rows,
      alerts: result.result.alerts,
      pipelineStatus: "complete",
      pipelineStep: "2-6",
      phase: "mapped",
      draft: null,
    });
    setTab("table");
    toast.success("對照表已產出。摘錄已核對原文，請人工審查。");
  }

  async function runLegal() {
    if (!rec) return;
    const gateFail = assertCanRunLegal(rec.rows, rec.alerts);
    if (gateFail) {
      toast.error(gateMessage(gateFail, "legal"));
      setTab("gate");
      return;
    }
    patch(rec.id, { pipelineStatus: "running", pipelineStep: "s5", pipelineError: undefined });
    setTab("flow");

    if (rec.isDemo) {
      await runSteps(LEGAL_STEPS, 360);
      const rows = applyDemoAdvice(rec.rows);
      patch(rec.id, {
        rows,
        alerts: mergeCoverageAlerts(rec.alerts, rows),
        pipelineStatus: "complete",
        pipelineStep: "2-7",
        phase: "analyzed",
      });
      setTab("table");
      toast.success("法源已掛上。涵蓋不足的列不會寫進初稿。");
      return;
    }

    await runSteps(LEGAL_STEPS.slice(0, 1), 200);
    const result = await analyzeLegal({
      data: {
        rows: rec.rows.map((r) => ({
          id: r.id,
          title: r.title,
          appeal: r.appeal.text,
          original: r.original.text,
          claim: r.claim.text,
          gaps: r.gaps,
          confirmed: r.human.status === "confirmed",
          actor: r.human.actor,
          at: r.human.at,
        })),
        alerts: rec.alerts,
      },
    });
    if (!result.ok) {
      patch(rec.id, { pipelineStatus: "error", pipelineError: result.error, pipelineStep: "s5" });
      toast.error(result.error);
      return;
    }
    await runSteps(LEGAL_STEPS.slice(1), 180);
    const rows = rec.rows.map((r) => ({
      ...r,
      advice: result.adviceById[r.id] ?? r.advice,
    }));
    patch(rec.id, {
      rows,
      alerts: mergeCoverageAlerts(rec.alerts, rows),
      pipelineStatus: "complete",
      pipelineStep: "2-7",
      phase: "analyzed",
    });
    setTab("table");
    toast.success("法源均來自知識庫。涵蓋不足的列已標示，不會裝成已分析。");
  }

  async function runDraft() {
    if (!rec) return;
    const gateFail = assertCanRunDraft(rec.rows, rec.alerts);
    if (gateFail) {
      toast.error(gateMessage(gateFail, "draft"));
      setTab("gate");
      return;
    }
    patch(rec.id, { pipelineStatus: "running", pipelineStep: "s7", pipelineError: undefined });
    setTab("flow");

    if (rec.isDemo) {
      await runSteps(DRAFT_STEPS, 500);
      patch(rec.id, {
        draft: buildDemoDraft(rec.meta, rec.rows),
        pipelineStatus: "complete",
        pipelineStep: "s7",
        phase: "drafted",
      });
      setTab("draft");
      toast.success("初稿已產出。這不是送件版本。");
      return;
    }

    const result = await generateDraft({ data: { meta: rec.meta, rows: rec.rows, alerts: rec.alerts } });
    if (!result.ok) {
      patch(rec.id, { pipelineStatus: "error", pipelineError: result.error, pipelineStep: "s7" });
      toast.error(result.error);
      return;
    }
    patch(rec.id, {
      draft: result.draft,
      pipelineStatus: "complete",
      pipelineStep: "s7",
      phase: "drafted",
    });
    setTab("draft");
    toast.success("初稿已產出。請律師審閱。");
  }

  function onPrimary() {
    if (next.id === "map") void runMapping();
    else if (next.id === "legal") void runLegal();
    else if (next.id === "draft") void runDraft();
  }

  function onHuman(rowId: string, status: HumanStatus) {
    if (!rec) return;
    if (!isActorOk(signer)) {
      toast.error("請先填簽署人，確認才會留下紀錄。");
      return;
    }
    const ok = setRowHuman(rec.id, rowId, status, signer);
    if (!ok) toast.error("請先填簽署人。");
  }

  function confirmClear() {
    if (!rec) return;
    if (!isActorOk(signer)) {
      toast.error("請先填簽署人。");
      return;
    }
    const { confirmed, skipped } = confirmClearRows(rec.id, signer);
    if (confirmed === 0 && skipped === 0) {
      toast.error("沒有可一鍵確認的列。有阻擋提示的列必須先知悉或逐列處理。");
      return;
    }
    toast.success(
      skipped
        ? `已確認 ${confirmed} 列。另有 ${skipped} 列因阻擋提示未一鍵確認。`
        : `已確認 ${confirmed} 列。`,
    );
  }

  function onAck(alertId: string, note: string) {
    if (!rec) return;
    if (!ackCaseAlert(rec.id, alertId, signer, note)) {
      toast.error("請先填簽署人，並寫至少四字說明。");
      return;
    }
    toast.success("阻擋項已知悉，留下簽署紀錄。");
  }

  function exportJson() {
    if (!rec) return;
    const blob = new Blob([JSON.stringify(rec, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${rec.title}-卷宗.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "table", label: "對照表" },
    { id: "docs", label: "文件" },
    { id: "flow", label: "流程" },
    { id: "draft", label: "初稿" },
    { id: "gate", label: "管控" },
  ];

  return (
    <div className="min-h-dvh pb-24">
      <HostNotice />
      <AppHeader
        compact
        trailing={
          <>
            <Button variant="outline" size="sm" onClick={exportJson} disabled={!rec.rows.length}>
              <Download className="size-3.5" />
              <span className="hidden sm:inline">匯出</span>
            </Button>
            {rec.rows.length > 0 ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => void runMapping()}
                disabled={running}
                className="hidden sm:inline-flex"
              >
                重新對照
              </Button>
            ) : null}
            {confirmable.length > 0 ? (
              <Button variant="outline" size="sm" onClick={confirmClear} disabled={running || !signerOk}>
                確認無阻擋列
              </Button>
            ) : null}
            <Button size="sm" onClick={onPrimary} disabled={running || next.id === "wait"}>
              <Play className="size-3.5" />
              {running ? "處理中" : next.label}
            </Button>
          </>
        }
      />

      <div className="border-b border-border bg-card/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3" />
              全部案件
            </Link>
            <h1 className="mt-1 font-serif text-2xl leading-tight">{rec.title}</h1>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
              {rec.meta.caseNo || "案號未辨識"}
              {rec.meta.cause ? ` · ${rec.meta.cause}` : ""}
              {rec.isDemo ? " · 虛構示範卷宗" : ""}
            </p>
            <PhaseStrip phase={rec.phase} />
          </div>
          <dl className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
            <div>
              <dt className="tracking-widest">上訴人</dt>
              <dd className="text-foreground">{rec.meta.appellant || "—"}</dd>
            </div>
            <div>
              <dt className="tracking-widest">被上訴人</dt>
              <dd className="text-foreground">{rec.meta.appellee || "—"}</dd>
            </div>
            <div>
              <dt className="tracking-widest">審查</dt>
              <dd className="tabular-nums text-foreground">
                {review.confirmed}/{review.total} 已確認
              </dd>
            </div>
            <div className="min-w-40">
              <dt className="tracking-widest">本機簽署人</dt>
              <dd className="mt-1">
                <Input
                  className="h-9 w-44"
                  placeholder="姓名或職章"
                  value={signer}
                  onChange={(e) => setSigner(e.target.value)}
                  aria-label="本機簽署人"
                />
              </dd>
            </div>
          </dl>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "relative h-11 shrink-0 px-3 text-sm",
                tab === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
              {t.id === "gate" && rec.alerts.length > 0 ? (
                <span className="ml-1.5 inline-flex min-w-5 justify-center rounded-full bg-pending/15 px-1.5 text-[10px] tabular-nums text-pending">
                  {rec.alerts.length}
                </span>
              ) : null}
              {tab === t.id ? (
                <span className="absolute inset-x-2 -bottom-px h-px bg-primary" />
              ) : null}
            </button>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {next.hint ? (
          <p className="mb-4 rounded-lg bg-card px-4 py-3 text-sm leading-relaxed shadow-[var(--shadow-border)]">
            {next.hint}
          </p>
        ) : null}

        {tab === "table" ? (
          <div className="space-y-4">
            {rec.alerts.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {rec.alerts.map((a) => (
                  <li
                    key={a.id}
                    className={cn(
                      "max-w-full rounded-full px-3 py-1.5 text-xs leading-relaxed md:max-w-[34rem]",
                      a.severity === "block" && "bg-gap-fg text-gap",
                      a.severity === "warn" && "bg-pending-fg text-pending",
                      a.severity === "info" &&
                        "bg-card text-muted-foreground shadow-[var(--shadow-border)]",
                    )}
                  >
                    <span className="mr-1.5 font-medium">
                      {a.type === "missing_doc"
                        ? "缺件"
                        : a.type === "contradiction"
                          ? "矛盾"
                          : a.type === "coverage"
                            ? "涵蓋"
                            : "缺口"}
                    </span>
                    {a.message}
                  </li>
                ))}
              </ul>
            ) : null}
            {review.advised > 0 ? <CaseSources record={rec} onCite={setCite} /> : null}
            <MappingTable record={rec} onCite={setCite} onHuman={onHuman} canSign={signerOk} />
            <p className="px-1 text-[11px] leading-relaxed text-muted-foreground">
              點出處回到原文或知識庫條文。涵蓋不足的列、未確認的列都不會寫進答辯初稿。
            </p>
          </div>
        ) : null}

        {tab === "docs" ? (
          <DocumentPanel
            documents={rec.documents}
            onChange={(docs) => updateDocuments(rec.id, docs)}
          />
        ) : null}

        {tab === "flow" ? (
          <div className="space-y-6">
            <PipelineBoard status={rec.pipelineStatus} currentStep={rec.pipelineStep} />
            {rec.pipelineError ? (
              <p className="rounded-lg bg-gap-fg px-4 py-3 text-sm text-gap">{rec.pipelineError}</p>
            ) : null}
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Agent 依階段推進：對照（Skill 1–4）→ 人工審查 → 法源與策略（5–6）→ 再確認 → 初稿（7）。重大判斷不會自動跳過 Human Gate。
            </p>
          </div>
        ) : null}

        {tab === "draft" ? (
          rec.draft ? (
            <DraftView draft={rec.draft} />
          ) : (
            <div className="rounded-xl bg-card px-6 py-16 text-center shadow-[var(--shadow-border)]">
              <p className="font-serif text-lg">還沒有答辯初稿</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                先確認對照表，再做法源分析，最後才生成初稿。未確認列不會寫進去。
              </p>
              <Button className="mt-6" onClick={onPrimary} disabled={running || next.id === "wait"}>
                {next.label}
              </Button>
            </div>
          )
        ) : null}

        {tab === "gate" ? (
          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-xl bg-card p-5 shadow-[var(--shadow-border)]">
              <h2 className="flex items-center gap-2 font-serif text-lg">
                <Scale className="size-4" />
                管控原則
              </h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed">
                <li>1. 不得捏造資料；資料不足標示「待確認」。</li>
                <li>2. 所有事實、證據、法源均須可追溯來源。法源只來自知識庫。</li>
                <li>3. 知識庫沒有的條文必須標「涵蓋不足」，不得裝成已分析。</li>
                <li>4. 確認必須留下簽署人與時間。有阻擋提示的列不能一鍵帶過。</li>
                <li>5. 未知悉的阻擋項不能做法源分析或撰稿。涵蓋不足只擋該列。</li>
                <li>6. 教學要旨與已停止採用之內部意見不得寫進初稿。</li>
              </ol>
            </section>
            <section className="rounded-xl bg-card p-5 shadow-[var(--shadow-border)]">
              <h2 className="font-serif text-lg">人工審查進度</h2>
              <p className="mt-2 font-serif text-4xl tabular-nums">
                {review.confirmed}
                <span className="text-lg text-muted-foreground"> / {review.total}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{next.hint}</p>
              <div className="mt-5">
                <AlertsList alerts={rec.alerts} actor={signer} onAck={onAck} />
              </div>
            </section>
            <section className="rounded-xl bg-card p-5 shadow-[var(--shadow-border)] md:col-span-2">
              <h2 className="font-serif text-lg">簽署紀錄</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                本機簽署人不是帳號。正式系統應接內網身分。
              </p>
              <ul className="mt-4 divide-y divide-border text-sm">
                {rec.rows.filter((r) => r.human.at).length === 0 ? (
                  <li className="py-3 text-muted-foreground">還沒有確認紀錄。</li>
                ) : (
                  rec.rows
                    .filter((r) => r.human.at)
                    .map((r) => (
                      <li key={r.id} className="flex flex-wrap justify-between gap-2 py-3">
                        <span>
                          {r.title}
                          <span className="ml-2 text-xs text-muted-foreground">
                            {r.human.status === "confirmed"
                              ? "確認"
                              : r.human.status === "rejected"
                                ? "退回"
                                : "補件"}
                          </span>
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {r.human.actor} · {formatReviewTime(r.human.at)}
                        </span>
                      </li>
                    ))
                )}
              </ul>
            </section>
          </div>
        ) : null}
      </div>

      <Sheet open={Boolean(cite)} onOpenChange={(o) => !o && setCite(null)}>
        {cite ? (
          <SheetContent title={`${cite.column} · 原文`} side="right">
            <div className="space-y-5 p-5">
              <CitationBody
                citation={cite.citation}
                documents={rec.documents}
                caption={cite.caption}
              />
            </div>
          </SheetContent>
        ) : null}
      </Sheet>
    </div>
  );
}

function PhaseStrip({ phase }: { phase: string }) {
  const current =
    phase === "drafted" ? 3 : phase === "analyzed" ? 2 : phase === "mapped" ? 1 : 0;
  const labels = ["對照", "審查", "法源", "初稿"];
  return (
    <ol className="mt-3 flex flex-wrap gap-2 text-[11px] tracking-widest">
      {labels.map((label, i) => (
        <li
          key={label}
          className={cn(
            "rounded-full px-2.5 py-1",
            i === current && "bg-primary text-primary-foreground",
            i < current && "bg-confirm/10 text-confirm",
            i > current && "bg-muted text-muted-foreground",
          )}
        >
          {label}
        </li>
      ))}
    </ol>
  );
}

function CaseSources({
  record,
  onCite,
}: {
  record: CaseRecord;
  onCite: (target: CiteTarget) => void;
}) {
  const seen = new Set<string>();
  const sources = record.rows.flatMap((r) => r.advice?.sources ?? []).filter((s) => {
    if (seen.has(s.entryId)) return false;
    seen.add(s.entryId);
    return true;
  });
  if (sources.length === 0) return null;
  return (
    <section className="rounded-xl bg-card p-4 shadow-[var(--shadow-border)]">
      <h2 className="text-sm font-medium">本案已引用法源</h2>
      <p className="mt-1 text-[11px] text-muted-foreground">
        每則都帶效力。現行有效與內部仍採用可點核對。教學用不得引為實務。
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {sources.map((s) => (
          <li key={s.entryId}>
            <button
              type="button"
              className={cn(
                "rounded-full px-3 py-1.5 text-xs",
                s.citeClass === "binding" && "bg-primary/8 text-primary",
                s.citeClass === "internal" && "bg-muted text-muted-foreground",
                s.citeClass === "teaching" && "bg-pending/10 text-pending",
                s.citeClass === "do_not_cite" && "bg-gap-fg text-gap",
              )}
              onClick={() =>
                onCite({
                  rowId: "",
                  column: "法源",
                  citation: {
                    docId: s.entryId,
                    docName: s.title,
                    page: 1,
                    excerpt: s.excerpt,
                  },
                  caption: `${s.title}（${FORCE_LABEL[s.force]}）`,
                })
              }
            >
              {s.title}
              <span className="ml-1 opacity-70">{FORCE_LABEL[s.force]}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function nextAction(
  review: { total: number; confirmed: number; advised: number },
  phase: string,
  hasDraft: boolean,
  blockCount: number,
  signerOk: boolean,
) {
  if (review.total === 0) {
    return { id: "map" as const, label: "開始分析", hint: "請先備妥一審判決與上訴理由。" };
  }
  if (blockCount > 0) {
    return {
      id: "wait" as const,
      label: "待知悉阻擋項",
      hint: `有 ${blockCount} 則阻擋提示尚未知悉。請到「管控」以簽署人留下說明後，才能做法源分析。`,
    };
  }
  if (!signerOk) {
    return {
      id: "wait" as const,
      label: "待填簽署人",
      hint: "確認、退回、補件都會留下簽署人與時間。請先在案件頁填寫本機簽署人。",
    };
  }
  if (review.confirmed === 0) {
    return {
      id: "wait" as const,
      label: "待確認後繼續",
      hint: "對照表已產出。請逐列確認，或確認無阻擋列。有阻擋提示的列不能一鍵帶過。",
    };
  }
  if (review.advised === 0) {
    return {
      id: "legal" as const,
      label: "法源與策略分析",
      hint: `已確認 ${review.confirmed} 列。下一步是 Skill 5 法源檢索與 Skill 6 策略建議（供參考）。`,
    };
  }
  if (!hasDraft) {
    return {
      id: "draft" as const,
      label: "生成答辯初稿",
      hint: "分析已掛上。涵蓋不足的列不會寫進初稿。教學要旨不得作為實務引用。",
    };
  }
  return {
    id: "draft" as const,
    label: "重新生成初稿",
    hint: phase === "drafted" ? "初稿已在「初稿」頁。可依最新確認列重新生成。" : "",
  };
}

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
