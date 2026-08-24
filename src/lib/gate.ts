import type { AlertItem, HumanReview, HumanStatus } from "./types.ts";

export const MIN_ACTOR_LEN = 2;
export const MIN_ACK_NOTE = 4;

export type GateRow = {
  id: string;
  human: HumanReview;
};

export type GateCode = "open_blocks" | "no_confirmed" | "unsigned";

export type GateFail = {
  code: GateCode;
  blockCount?: number;
};

export type GateSkill = "legal" | "draft";

export function blankHuman(): HumanReview {
  return { status: "unreviewed", actor: "", at: 0 };
}

export function stampHuman(status: HumanStatus, actor: string, note?: string): HumanReview {
  const trimmed = note?.trim();
  return {
    status,
    actor: actor.trim(),
    at: Date.now(),
    ...(trimmed ? { note: trimmed } : {}),
  };
}

export function isActorOk(actor: string): boolean {
  return actor.trim().length >= MIN_ACTOR_LEN;
}

/**
 * Case-level blocks freeze Skill 5–7 until acked.
 * Coverage-insufficient is row-level (that row is not written) and does not freeze the case.
 */
export function openCaseBlocks(alerts: AlertItem[]): AlertItem[] {
  return alerts.filter((a) => a.severity === "block" && a.type !== "coverage" && !a.ack);
}

export function rowHasOpenBlock(rowId: string, alerts: AlertItem[]): boolean {
  return openCaseBlocks(alerts).some(
    (a) => a.relatedRowIds.length === 0 || a.relatedRowIds.includes(rowId),
  );
}

export function bulkConfirmable(rows: GateRow[], alerts: AlertItem[]): GateRow[] {
  return rows.filter(
    (r) =>
      r.human.status !== "rejected" &&
      r.human.status !== "confirmed" &&
      !rowHasOpenBlock(r.id, alerts),
  );
}

export function assertCanRun(rows: GateRow[], alerts: AlertItem[]): GateFail | null {
  const blocks = openCaseBlocks(alerts);
  if (blocks.length) return { code: "open_blocks", blockCount: blocks.length };
  const confirmed = rows.filter((r) => r.human.status === "confirmed");
  if (confirmed.length === 0) return { code: "no_confirmed" };
  const unsigned = confirmed.filter((r) => !isActorOk(r.human.actor) || !r.human.at);
  if (unsigned.length) return { code: "unsigned" };
  return null;
}

export function assertCanRunLegal(rows: GateRow[], alerts: AlertItem[]): GateFail | null {
  return assertCanRun(rows, alerts);
}

export function assertCanRunDraft(rows: GateRow[], alerts: AlertItem[]): GateFail | null {
  return assertCanRun(rows, alerts);
}

export function gateMessage(fail: GateFail, skill: GateSkill): string {
  if (fail.code === "open_blocks") {
    const n = fail.blockCount ?? 1;
    return skill === "draft"
      ? `尚有 ${n} 則未知悉的阻擋項，不能生成初稿。請先在管控頁知悉並放行，或退回相關列。`
      : `尚有 ${n} 則未知悉的阻擋項。請先在管控頁知悉並放行，或退回相關列。`;
  }
  if (fail.code === "no_confirmed") {
    return skill === "draft"
      ? "至少確認一列，才能生成初稿。"
      : "至少確認一列，才會做法源檢索與策略分析。";
  }
  return "已確認列缺少簽署人或時間，請重新確認。";
}

export function ackAlert(alert: AlertItem, actor: string, note: string): AlertItem {
  return {
    ...alert,
    ack: { actor: actor.trim(), at: Date.now(), note: note.trim() },
  };
}

export function formatReviewTime(at: number): string {
  if (!at) return "";
  return new Date(at).toLocaleString("zh-Hant-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
