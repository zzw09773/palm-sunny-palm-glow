import type { ReactNode } from "react";
import { Fragment } from "react";
import { Check, FileSearch, RotateCcw, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AdviceBand } from "@/components/advice-band";
import { Badge } from "@/components/ui/badge";
import { CellStatusPill, ConfidencePill, CoveragePill, HumanPill } from "@/components/status-pills";
import { formatReviewTime, rowHasOpenBlock } from "@/lib/gate";
import type { CaseRecord, Citation, HumanStatus, MappedCell, MappingRow } from "@/lib/types";
import { cn } from "@/lib/utils";

export type CiteTarget = {
  rowId: string;
  column: string;
  citation: Citation;
  caption: string;
};

export function MappingTable({
  record,
  onCite,
  onHuman,
  canSign,
}: {
  record: CaseRecord;
  onCite: (target: CiteTarget) => void;
  onHuman: (rowId: string, status: HumanStatus) => void;
  canSign: boolean;
}) {
  if (record.rows.length === 0) {
    return (
      <div className="rounded-xl bg-card px-6 py-16 text-center shadow-[var(--shadow-border)]">
        <p className="font-serif text-lg">還沒有對照表</p>
        <p className="mt-2 text-sm text-muted-foreground">
          請先上傳一審判決與上訴理由，再執行分析。
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl bg-card shadow-[var(--shadow-border)] lg:block">
        <table className="w-full min-w-[1080px] table-fixed border-collapse text-left text-sm">
          <colgroup>
            <col className="w-[16%]" />
            <col className="w-[18%]" />
            <col className="w-[18%]" />
            <col className="w-[18%]" />
            <col className="w-[16%]" />
            <col className="w-[14%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-border bg-muted/60 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <th className="px-4 py-3 font-medium">爭點</th>
              <th className="px-4 py-3 font-medium">上訴理由</th>
              <th className="px-4 py-3 font-medium">原審理由</th>
              <th className="px-4 py-3 font-medium">我方既有主張</th>
              <th className="px-4 py-3 font-medium">相關證據</th>
              <th className="px-4 py-3 font-medium">審查</th>
            </tr>
          </thead>
          <tbody>
            {record.rows.map((row) => (
              <Fragment key={row.id}>
              <tr className="border-b border-border align-top last:border-0">
                <td className="px-4 py-4">
                  <p className="font-medium leading-snug">{row.title}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <ConfidencePill value={row.confidence} />
                    <HumanPill status={row.human.status} />
                    {row.advice ? <CoveragePill value={row.advice.coverage} /> : null}
                    {rowHasOpenBlock(row.id, record.alerts) ? <Badge variant="missing">有阻擋</Badge> : null}
                  </div>
                  {row.human.at ? (
                    <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                      {row.human.actor} · {formatReviewTime(row.human.at)}
                    </p>
                  ) : null}
                </td>
                <CellTd
                  cell={row.appeal}
                  onCite={() =>
                    row.appeal.citation &&
                    onCite({
                      rowId: row.id,
                      column: "上訴理由",
                      citation: row.appeal.citation,
                      caption: row.title,
                    })
                  }
                />
                <CellTd
                  cell={row.original}
                  onCite={() =>
                    row.original.citation &&
                    onCite({
                      rowId: row.id,
                      column: "原審理由",
                      citation: row.original.citation,
                      caption: row.title,
                    })
                  }
                />
                <CellTd
                  cell={row.claim}
                  onCite={() =>
                    row.claim.citation &&
                    onCite({
                      rowId: row.id,
                      column: "我方既有主張",
                      citation: row.claim.citation,
                      caption: row.title,
                    })
                  }
                />
                <td className="px-4 py-4">
                  <div className="mb-2">
                    <CellStatusPill status={row.evidenceStatus} />
                  </div>
                  <ul className="space-y-1.5">
                    {row.evidence.map((ev, i) => (
                      <li key={i}>
                        {ev.citation ? (
                          <button
                            type="button"
                            className="text-left text-xs leading-relaxed text-primary underline-offset-2 hover:underline"
                            onClick={() =>
                              onCite({
                                rowId: row.id,
                                column: ev.label,
                                citation: ev.citation!,
                                caption: row.title,
                              })
                            }
                          >
                            {ev.label}
                          </button>
                        ) : (
                          <span className="text-xs text-muted-foreground">{ev.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-4">
                  <RowActions row={row} onHuman={onHuman} canSign={canSign} />
                </td>
              </tr>
              {row.advice ? (
                <tr className="border-b border-border last:border-0">
                  <td colSpan={6} className="px-4 pb-4">
                    <AdviceBand
                      advice={row.advice}
                      onCite={(citation, caption) =>
                        onCite({
                          rowId: row.id,
                          column: "法源",
                          citation,
                          caption,
                        })
                      }
                    />
                  </td>
                </tr>
              ) : null}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 lg:hidden">
        {record.rows.map((row) => (
          <article
            key={row.id}
            className="rounded-xl bg-card p-4 shadow-[var(--shadow-border)]"
          >
            <header className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-serif text-base">{row.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                <ConfidencePill value={row.confidence} />
                <HumanPill status={row.human.status} />
                {rowHasOpenBlock(row.id, record.alerts) ? <Badge variant="missing">有阻擋</Badge> : null}
                {row.advice ? <CoveragePill value={row.advice.coverage} /> : null}
              </div>
            </header>
            {row.human.at ? (
              <p className="mt-2 text-[11px] text-muted-foreground">
                {row.human.actor} · {formatReviewTime(row.human.at)}
              </p>
            ) : null}
            <Separator className="my-3" />
            <MobileBlock
              label="上訴理由"
              cell={row.appeal}
              onCite={() =>
                row.appeal.citation &&
                onCite({
                  rowId: row.id,
                  column: "上訴理由",
                  citation: row.appeal.citation,
                  caption: row.title,
                })
              }
            />
            <MobileBlock
              label="原審理由"
              cell={row.original}
              onCite={() =>
                row.original.citation &&
                onCite({
                  rowId: row.id,
                  column: "原審理由",
                  citation: row.original.citation,
                  caption: row.title,
                })
              }
            />
            <MobileBlock
              label="我方既有主張"
              cell={row.claim}
              onCite={() =>
                row.claim.citation &&
                onCite({
                  rowId: row.id,
                  column: "我方既有主張",
                  citation: row.claim.citation,
                  caption: row.title,
                })
              }
            />
            <div className="py-2">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="text-[11px] tracking-widest text-muted-foreground">相關證據</p>
                <CellStatusPill status={row.evidenceStatus} />
              </div>
              <ul className="space-y-1">
                {row.evidence.map((ev, i) => (
                  <li key={i} className="text-sm">
                    {ev.citation ? (
                      <button
                        type="button"
                        className="text-left text-primary underline-offset-2 hover:underline"
                        onClick={() =>
                          onCite({
                            rowId: row.id,
                            column: ev.label,
                            citation: ev.citation!,
                            caption: row.title,
                          })
                        }
                      >
                        {ev.label}
                      </button>
                    ) : (
                      ev.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {row.gaps.length > 0 ? (
              <ul className="mt-2 space-y-1 rounded-lg bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
                {row.gaps.map((g) => (
                  <li key={g}>· {g}</li>
                ))}
              </ul>
            ) : null}
            {row.advice ? (
              <div className="mt-3">
                <AdviceBand
                  advice={row.advice}
                  onCite={(citation, caption) =>
                    onCite({
                      rowId: row.id,
                      column: "法源",
                      citation,
                      caption,
                    })
                  }
                />
              </div>
            ) : null}
            <div className="mt-3">
              <RowActions row={row} onHuman={onHuman} canSign={canSign} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function CellTd({
  cell,
  onCite,
}: {
  cell: MappedCell;
  onCite: () => void;
}) {
  return (
    <td className="px-4 py-4">
      <div className="mb-2">
        <CellStatusPill status={cell.status} />
      </div>
      <p className="text-[13px] leading-relaxed text-foreground/90">{cell.text || "—"}</p>
      {cell.citation ? (
        <button
          type="button"
          onClick={onCite}
          className="mt-2 inline-flex items-center gap-1 text-[11px] text-primary underline-offset-2 hover:underline"
        >
          <FileSearch className="size-3" />
          {cell.citation.docName} · p.{cell.citation.page}
        </button>
      ) : (
        <p className="mt-2 text-[11px] text-muted-foreground">無可回溯原文</p>
      )}
    </td>
  );
}

function MobileBlock({
  label,
  cell,
  onCite,
}: {
  label: string;
  cell: MappedCell;
  onCite: () => void;
}) {
  return (
    <div className="py-2">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <p className="text-[11px] tracking-widest text-muted-foreground">{label}</p>
        <CellStatusPill status={cell.status} />
      </div>
      <p className="text-sm leading-relaxed">{cell.text || "—"}</p>
      {cell.citation ? (
        <button
          type="button"
          onClick={onCite}
          className="mt-1.5 text-xs text-primary underline-offset-2 hover:underline"
        >
          {cell.citation.docName} · 第 {cell.citation.page} 頁
        </button>
      ) : null}
    </div>
  );
}

function RowActions({
  row,
  onHuman,
  canSign,
}: {
  row: MappingRow;
  onHuman: (rowId: string, status: HumanStatus) => void;
  canSign: boolean;
}) {
  const btn = (status: HumanStatus, label: string, icon: ReactNode) => (
    <Button
      type="button"
      size="sm"
      variant={row.human.status === status ? "default" : "outline"}
      aria-label={label}
      title={canSign ? label : "請先填簽署人"}
      disabled={!canSign && row.human.status !== status}
      className={cn("h-10 min-w-10 px-2.5", row.human.status === status && "pointer-events-none")}
      onClick={() => onHuman(row.id, status)}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
  return (
    <div className="flex flex-wrap gap-1.5">
      {btn("confirmed", "確認", <Check className="size-3.5" />)}
      {btn("needs_supplement", "補件", <RotateCcw className="size-3.5" />)}
      {btn("rejected", "退回", <Undo2 className="size-3.5" />)}
    </div>
  );
}
