import { useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, FileCheck2, FilePenLine, Gavel, Library, Scale, ShieldCheck } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { HostNotice } from "@/components/host-notice";
import { Button } from "@/components/ui/button";
import { useCases, rehydrateCases } from "@/lib/store";
import { DEMO_CASE_ID } from "@/lib/demo-case";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const navigate = useNavigate();
  const hydrated = useCases((s) => s.hydrated);
  const cases = useCases((s) => s.cases);
  const setHydrated = useCases((s) => s.setHydrated);
  const ensureDemo = useCases((s) => s.ensureDemo);
  const finishDemo = useCases((s) => s.finishDemo);
  const createBlank = useCases((s) => s.createBlank);

  useEffect(() => {
    void rehydrateCases().then(() => setHydrated());
  }, [setHydrated]);

  function openDemo() {
    const demo = ensureDemo();
    void navigate({ to: "/case/$caseId", params: { caseId: demo.id } });
  }

  function openFinished() {
    const demo = finishDemo();
    void navigate({ to: "/case/$caseId", params: { caseId: demo.id } });
  }

  function openBlank() {
    const rec = createBlank("新案件");
    void navigate({ to: "/case/$caseId", params: { caseId: rec.id } });
  }

  const others = hydrated ? cases.filter((c) => c.id !== DEMO_CASE_ID) : [];

  return (
    <div className="min-h-dvh">
      <HostNotice />
      <AppHeader
        trailing={
          <>
            <Button variant="ghost" size="sm" onClick={openBlank} disabled={!hydrated}>
              空白案件
            </Button>
            <Button size="sm" onClick={openDemo} disabled={!hydrated}>
              開啟示範
            </Button>
          </>
        }
      />

      <main>
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pt-20">
          <p className="text-[11px] tracking-[0.22em] text-muted-foreground">
            流程驗證機 · 非正式入口
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.15] tracking-tight text-ink md:text-6xl">
            每一格，
            <br />
            都要對得回原文。
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            從卷宗對照、法源檢索、策略備註到答辯初稿。知識庫沒有的條文會標涵蓋不足，不會裝成已分析。正式系統須資料、服務、模型全在內網。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={openDemo} disabled={!hydrated}>
              從對照表走一遍
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={openFinished} disabled={!hydrated}>
              查看完整產出
            </Button>
            <Button size="lg" variant="outline" onClick={openBlank} disabled={!hydrated}>
              空白案件
            </Button>
          </div>
        </section>

        <section className="border-y border-border bg-card/60">
          <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-4">
            {[
              { n: "01", t: "不捏造", d: "摘錄對不上原文或知識庫，就標待確認。" },
              { n: "02", t: "可回溯", d: "事實、證據、法源都留得出處與效力。" },
              { n: "03", t: "人來拍板", d: "確認留下簽署人與時間。有阻擋提示的列不能一鍵帶過。" },
              { n: "04", t: "初稿待審", d: "只寫已確認且法源足夠的列。教學要旨不得引為實務。" },
            ].map((item) => (
              <article key={item.n} className="bg-background px-5 py-8 md:px-8">
                <p className="font-mono text-[11px] text-muted-foreground">{item.n}</p>
                <h2 className="mt-3 font-serif text-xl">{item.t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <p className="text-[11px] tracking-[0.22em] text-muted-foreground">SKILLS 1–7</p>
          <h2 className="mt-2 font-serif text-3xl">對齊、檢索、分析、撰稿</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              {
                icon: FileCheck2,
                t: "Skill 1 文件辨識",
                d: "辨識文書類型、案號、法院、當事人與案由。",
              },
              {
                icon: Scale,
                t: "Skill 2 上訴理由拆解",
                d: "拆成個別爭點、攻擊點與相關事實。",
              },
              {
                icon: Gavel,
                t: "Skill 3 原審理由 Mapping",
                d: "找出各上訴理由對應的原審判斷及理由。",
              },
              {
                icon: ShieldCheck,
                t: "Skill 4 主張／證據 Mapping",
                d: "對上我方既有主張與相關證據，建出處。",
              },
              {
                icon: BookOpen,
                t: "Skill 5 法源檢索",
                d: "只從知識庫取法。沒有有效法源就標涵蓋不足，不裝成已分析。",
              },
              {
                icon: Library,
                t: "Skill 6 法律分析",
                d: "爭點強度、策略方向與風險，標示供參考。",
              },
              {
                icon: FilePenLine,
                t: "Skill 7 草稿生成",
                d: "只寫已確認且法源足夠的列。教學要旨與已停止意見不入稿。",
              },
            ].map((s) => (
              <article
                key={s.t}
                className="flex gap-4 rounded-xl bg-card p-5 shadow-[var(--shadow-border)]"
              >
                <s.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-medium">{s.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <p className="text-[11px] tracking-[0.22em] text-muted-foreground">人機互動</p>
          <h2 className="mt-2 font-serif text-3xl">上傳、對照、確認、再分析</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { n: "1", t: "上傳卷宗", d: "請用示範或虛構資料。勿貼真實卷宗。" },
              { n: "2", t: "自動對照", d: "Agent + Skills 1–4 出表。" },
              { n: "3", t: "簽署確認", d: "阻擋項要知悉。確認留下人與時間。" },
              { n: "4", t: "法源分析", d: "Skills 5–6。沒檢到就說沒檢到。" },
              { n: "5", t: "初稿待審", d: "Skill 7 跳過涵蓋不足的列。" },
            ].map((s) => (
              <li key={s.n} className="rounded-xl bg-card p-4 shadow-[var(--shadow-border)]">
                <p className="font-mono text-[11px] text-muted-foreground">{s.n}</p>
                <h3 className="mt-2 font-medium">{s.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <div className="overflow-hidden rounded-2xl bg-primary text-primary-foreground">
            <div className="grid gap-8 p-6 md:grid-cols-2 md:p-10">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-primary-foreground/60">
                  示範卷宗
                </p>
                <h2 className="mt-2 font-serif text-3xl">晨光精密 對 北辰機電</h2>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                  虛構的買賣價金二審。第五點政府採購法用來示範：知識庫沒有的，就標涵蓋不足，初稿不寫。
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button
                    className="bg-paper text-ink hover:bg-paper/90"
                    onClick={openDemo}
                    disabled={!hydrated}
                  >
                    從對照表開始
                    <ArrowRight className="size-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                    onClick={openFinished}
                    disabled={!hydrated}
                  >
                    查看完整產出
                  </Button>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-widest text-primary-foreground/50">案號</dt>
                  <dd className="mt-1 font-mono text-xs leading-relaxed">
                    114年度上字第372號
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-widest text-primary-foreground/50">案由</dt>
                  <dd className="mt-1">給付買賣價金</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-widest text-primary-foreground/50">爭點</dt>
                  <dd className="mt-1">契約 · 瑕疵 · 受領 · 違約金 · 採購法</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-widest text-primary-foreground/50">提示</dt>
                  <dd className="mt-1">含涵蓋不足示範列</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {others.length > 0 ? (
          <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
            <h2 className="font-serif text-2xl">本機案件</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              保存在此瀏覽器。請勿貼公務或真實當事人卷宗。
            </p>
            <ul className="mt-4 divide-y divide-border rounded-xl bg-card shadow-[var(--shadow-border)]">
              {others.map((c) => (
                <li key={c.id}>
                  <Link
                    to="/case/$caseId"
                    params={{ caseId: c.id }}
                    className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-accent/60"
                  >
                    <div>
                      <p className="font-medium">{c.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.rows.length} 個爭點 · {c.documents.length} 份文件
                      </p>
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="border-t border-border px-5 py-10 text-center text-xs text-muted-foreground">
          此為流程驗證機，非正式入口。不得上傳公務、機密或真實當事人卷宗。初稿須律師審閱，不得直接送件。示範案件為虛構。
        </footer>
      </main>
    </div>
  );
}
