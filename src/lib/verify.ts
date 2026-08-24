import { findExcerptLocation } from "./pages";
import type {
  AlertItem,
  AnalyzeResult,
  CaseDocument,
  CellStatus,
  MappedCell,
  MappingRow,
} from "./types";

function unverifiable(cell: MappedCell, docs: CaseDocument[]): MappedCell {
  if (cell.status === "missing") return { ...cell, citation: null };
  if (!cell.citation?.excerpt) {
    return {
      ...cell,
      citation: null,
      status: cell.status === "mapped" ? "pending" : cell.status,
    };
  }
  const loc = findExcerptLocation(cell.citation.excerpt, docs);
  if (!loc) {
    return {
      text: cell.text,
      citation: null,
      status: "pending",
    };
  }
  return {
    ...cell,
    citation: {
      ...cell.citation,
      docId: loc.doc.id,
      docName: loc.doc.name,
      page: loc.page,
    },
  };
}

export function verifyAnalyzeResult(
  result: AnalyzeResult,
  docs: CaseDocument[],
): AnalyzeResult {
  const extraAlerts: AlertItem[] = [];
  const rows: MappingRow[] = result.rows.map((row) => {
    const appeal = unverifiable(row.appeal, docs);
    const original = unverifiable(row.original, docs);
    const claim = unverifiable(row.claim, docs);
    const evidence = row.evidence.map((item) => {
      if (!item.citation?.excerpt) return { ...item, citation: null };
      const loc = findExcerptLocation(item.citation.excerpt, docs);
      if (!loc) return { ...item, citation: null };
      return {
        ...item,
        citation: {
          ...item.citation,
          docId: loc.doc.id,
          docName: loc.doc.name,
          page: loc.page,
        },
      };
    });
    const gaps = [...row.gaps];
    if (row.appeal.citation && !appeal.citation) {
      gaps.push("上訴理由摘錄無法在原文定位，已改為待確認。");
    }
    if (row.original.citation && !original.citation) {
      gaps.push("原審理由摘錄無法在原文定位，已改為待確認。");
    }
    if (row.claim.citation && !claim.citation) {
      gaps.push("我方主張摘錄無法在原文定位，已改為待確認。");
    }
    const lostEvidence = row.evidence.filter((item, i) => item.citation && !evidence[i]?.citation);
    if (lostEvidence.length) {
      gaps.push(`有 ${lostEvidence.length} 筆證據摘錄無法定位，已自對照表移除引用。`);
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
        message: `爭點「${row.title}」部分摘錄無法回溯原文，已標待確認。`,
        relatedRowIds: [row.id],
      });
    }

    return {
      ...row,
      appeal,
      original,
      claim,
      evidence,
      evidenceStatus,
      gaps,
      humanStatus: "unreviewed" as const,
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
