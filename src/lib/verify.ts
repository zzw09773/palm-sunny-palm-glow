import { blankHuman } from "./gate.ts";
import { findExcerptLocation } from "./pages.ts";
import type {
  AlertItem,
  AnalyzeResult,
  CaseDocument,
  CellStatus,
  DocKind,
  MappedCell,
  MappingRow,
} from "./types.ts";
import { DOC_KIND_LABEL } from "./types.ts";

export const COLUMN_KIND = {
  appeal: "appeal",
  original: "judgment",
  claim: "pleading",
  evidence: "evidence",
} as const satisfies Record<string, DocKind>;

function unverifiable(
  cell: MappedCell,
  docs: CaseDocument[],
  kind: DocKind,
  columnLabel: string,
): { cell: MappedCell; gap?: string } {
  if (cell.status === "missing") return { cell: { ...cell, citation: null } };
  if (!cell.citation?.excerpt) {
    return {
      cell: {
        ...cell,
        citation: null,
        status: cell.status === "mapped" ? "pending" : cell.status,
      },
    };
  }
  const scoped = docs.filter((d) => d.kind === kind);
  const loc = findExcerptLocation(cell.citation.excerpt, scoped);
  if (loc) {
    return {
      cell: {
        ...cell,
        citation: {
          ...cell.citation,
          docId: loc.doc.id,
          docName: loc.doc.name,
          page: loc.page,
        },
      },
    };
  }
  const elsewhere = findExcerptLocation(cell.citation.excerpt, docs);
  const gap = elsewhere
    ? `${columnLabel}摘錄對得上「${elsewhere.doc.name}」，但該欄只能引用${DOC_KIND_LABEL[kind]}，已改為待確認。`
    : `${columnLabel}摘錄無法在${DOC_KIND_LABEL[kind]}定位，已改為待確認。`;
  return {
    cell: { text: cell.text, citation: null, status: "pending" },
    gap,
  };
}

function verifyEvidenceItem(
  item: MappingRow["evidence"][number],
  docs: CaseDocument[],
): { item: MappingRow["evidence"][number]; gap?: string } {
  if (!item.citation?.excerpt) return { item: { ...item, citation: null } };
  const scoped = docs.filter((d) => d.kind === COLUMN_KIND.evidence);
  const loc = findExcerptLocation(item.citation.excerpt, scoped);
  if (loc) {
    return {
      item: {
        ...item,
        citation: {
          ...item.citation,
          docId: loc.doc.id,
          docName: loc.doc.name,
          page: loc.page,
        },
      },
    };
  }
  const elsewhere = findExcerptLocation(item.citation.excerpt, docs);
  const gap = elsewhere
    ? `證據摘錄對得上「${elsewhere.doc.name}」，但證據欄只能引用${DOC_KIND_LABEL.evidence}，已移除引用。`
    : "證據摘錄無法在證據資料定位，已移除引用。";
  return { item: { ...item, citation: null }, gap };
}

export function verifyAnalyzeResult(
  result: AnalyzeResult,
  docs: CaseDocument[],
): AnalyzeResult {
  const extraAlerts: AlertItem[] = [];
  const rows: MappingRow[] = result.rows.map((row) => {
    const appeal = unverifiable(row.appeal, docs, COLUMN_KIND.appeal, "上訴理由");
    const original = unverifiable(row.original, docs, COLUMN_KIND.original, "原審理由");
    const claim = unverifiable(row.claim, docs, COLUMN_KIND.claim, "我方主張");
    const evidenceBits = row.evidence.map((item) => verifyEvidenceItem(item, docs));
    const evidence = evidenceBits.map((b) => b.item);
    const gaps = [...row.gaps];
    if (appeal.gap) gaps.push(appeal.gap);
    if (original.gap) gaps.push(original.gap);
    if (claim.gap) gaps.push(claim.gap);
    for (const bit of evidenceBits) {
      if (bit.gap) gaps.push(bit.gap);
    }
    const evidenceStatus: CellStatus =
      evidence.length === 0
        ? "missing"
        : evidence.every((e) => e.citation)
          ? "mapped"
          : evidence.some((e) => e.citation)
            ? "partial"
            : "pending";

    if (gaps.length > row.gaps.length) {
      extraAlerts.push({
        id: `verify-${row.id}`,
        type: "gap",
        severity: "warn",
        message: `爭點「${row.title}」部分摘錄無法在對應文書定位，已標待確認。`,
        relatedRowIds: [row.id],
      });
    }

    return {
      ...row,
      appeal: appeal.cell,
      original: original.cell,
      claim: claim.cell,
      evidence,
      evidenceStatus,
      gaps,
      human: blankHuman(),
    };
  });

  return {
    meta: result.meta,
    rows,
    alerts: [...result.alerts, ...extraAlerts],
  };
}

export function missingDocAlerts(docs: CaseDocument[]): AlertItem[] {
  const kinds = new Set(docs.filter((d) => d.text.trim()).map((d) => d.kind));
  const alerts: AlertItem[] = [];
  if (!kinds.has("judgment")) {
    alerts.push({
      id: "miss-judgment",
      type: "missing_doc",
      severity: "block",
      message: "尚未上傳一審判決，無法對原審理由。",
      relatedRowIds: [],
    });
  }
  if (!kinds.has("appeal")) {
    alerts.push({
      id: "miss-appeal",
      type: "missing_doc",
      severity: "block",
      message: "尚未上傳上訴理由，無法拆爭點。",
      relatedRowIds: [],
    });
  }
  if (!kinds.has("pleading")) {
    alerts.push({
      id: "miss-pleading",
      type: "missing_doc",
      severity: "warn",
      message: "尚未上傳我方歷次書狀，「我方既有主張」欄將標待確認。",
      relatedRowIds: [],
    });
  }
  if (!kinds.has("evidence")) {
    alerts.push({
      id: "miss-evidence",
      type: "missing_doc",
      severity: "warn",
      message: "尚未上傳證據目錄或附件，「相關證據」欄將不完整。",
      relatedRowIds: [],
    });
  }
  return alerts;
}
