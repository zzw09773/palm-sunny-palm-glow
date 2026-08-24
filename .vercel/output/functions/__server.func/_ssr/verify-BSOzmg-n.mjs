import { r as blankHuman } from "./gate-NBgAVkoM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-BSOzmg-n.js
function splitPages(text) {
	const matches = [...text.matchAll(/【第\s*(\d+)\s*頁】/g)];
	if (matches.length === 0) {
		const chunks = [];
		const size = 900;
		let page = 1;
		for (let i = 0; i < text.length; i += size) {
			chunks.push({
				page,
				text: text.slice(i, i + size)
			});
			page += 1;
		}
		return chunks.length ? chunks : [{
			page: 1,
			text
		}];
	}
	const pages = [];
	const preamble = text.slice(0, matches[0].index).trim();
	if (preamble) pages.push({
		page: 1,
		text: preamble
	});
	for (let i = 0; i < matches.length; i++) {
		const pageNum = Number(matches[i][1]);
		const start = (matches[i].index ?? 0) + matches[i][0].length;
		const end = i + 1 < matches.length ? matches[i + 1].index ?? text.length : text.length;
		const body = text.slice(start, end).trim();
		const existing = pages.find((p) => p.page === pageNum);
		if (existing) existing.text = `${existing.text}\n${body}`.trim();
		else pages.push({
			page: pageNum,
			text: body
		});
	}
	return pages.sort((a, b) => a.page - b.page);
}
function normalizeText(value) {
	return value.replace(/\s+/g, "").trim();
}
function findExcerptLocation(excerpt, docs) {
	const needle = normalizeText(excerpt);
	if (!needle || needle.length < 4) return null;
	for (const doc of docs) {
		if (!normalizeText(doc.text).includes(needle)) continue;
		const pages = splitPages(doc.text);
		for (const page of pages) if (normalizeText(page.text).includes(needle)) return {
			doc,
			page: page.page
		};
		return {
			doc,
			page: 1
		};
	}
	return null;
}
function surroundingContext(text, excerpt, radius = 80) {
	const nText = text.replace(/\s+/g, " ");
	const nEx = excerpt.replace(/\s+/g, " ").trim();
	const idx = nText.indexOf(nEx);
	if (idx < 0) return nEx;
	const start = Math.max(0, idx - radius);
	const end = Math.min(nText.length, idx + nEx.length + radius);
	return `${start > 0 ? "…" : ""}${nText.slice(start, end)}${end < nText.length ? "…" : ""}`;
}
var DOC_KIND_LABEL = {
	judgment: "一審判決",
	appeal: "上訴理由",
	pleading: "我方書狀",
	evidence: "證據資料",
	other: "其他"
};
var COLUMN_KIND = {
	appeal: "appeal",
	original: "judgment",
	claim: "pleading",
	evidence: "evidence"
};
function unverifiable(cell, docs, kind, columnLabel) {
	if (cell.status === "missing") return { cell: {
		...cell,
		citation: null
	} };
	if (!cell.citation?.excerpt) return { cell: {
		...cell,
		citation: null,
		status: cell.status === "mapped" ? "pending" : cell.status
	} };
	const scoped = docs.filter((d) => d.kind === kind);
	const loc = findExcerptLocation(cell.citation.excerpt, scoped);
	if (loc) return { cell: {
		...cell,
		citation: {
			...cell.citation,
			docId: loc.doc.id,
			docName: loc.doc.name,
			page: loc.page
		}
	} };
	const elsewhere = findExcerptLocation(cell.citation.excerpt, docs);
	const gap = elsewhere ? `${columnLabel}摘錄對得上「${elsewhere.doc.name}」，但該欄只能引用${DOC_KIND_LABEL[kind]}，已改為待確認。` : `${columnLabel}摘錄無法在${DOC_KIND_LABEL[kind]}定位，已改為待確認。`;
	return {
		cell: {
			text: cell.text,
			citation: null,
			status: "pending"
		},
		gap
	};
}
function verifyEvidenceItem(item, docs) {
	if (!item.citation?.excerpt) return { item: {
		...item,
		citation: null
	} };
	const scoped = docs.filter((d) => d.kind === COLUMN_KIND.evidence);
	const loc = findExcerptLocation(item.citation.excerpt, scoped);
	if (loc) return { item: {
		...item,
		citation: {
			...item.citation,
			docId: loc.doc.id,
			docName: loc.doc.name,
			page: loc.page
		}
	} };
	const elsewhere = findExcerptLocation(item.citation.excerpt, docs);
	const gap = elsewhere ? `證據摘錄對得上「${elsewhere.doc.name}」，但證據欄只能引用${DOC_KIND_LABEL.evidence}，已移除引用。` : "證據摘錄無法在證據資料定位，已移除引用。";
	return {
		item: {
			...item,
			citation: null
		},
		gap
	};
}
function verifyAnalyzeResult(result, docs) {
	const extraAlerts = [];
	const rows = result.rows.map((row) => {
		const appeal = unverifiable(row.appeal, docs, COLUMN_KIND.appeal, "上訴理由");
		const original = unverifiable(row.original, docs, COLUMN_KIND.original, "原審理由");
		const claim = unverifiable(row.claim, docs, COLUMN_KIND.claim, "我方主張");
		const evidenceBits = row.evidence.map((item) => verifyEvidenceItem(item, docs));
		const evidence = evidenceBits.map((b) => b.item);
		const gaps = [...row.gaps];
		if (appeal.gap) gaps.push(appeal.gap);
		if (original.gap) gaps.push(original.gap);
		if (claim.gap) gaps.push(claim.gap);
		for (const bit of evidenceBits) if (bit.gap) gaps.push(bit.gap);
		const evidenceStatus = evidence.length === 0 ? "missing" : evidence.every((e) => e.citation) ? "mapped" : evidence.some((e) => e.citation) ? "partial" : "pending";
		if (gaps.length > row.gaps.length) extraAlerts.push({
			id: `verify-${row.id}`,
			type: "gap",
			severity: "warn",
			message: `爭點「${row.title}」部分摘錄無法在對應文書定位，已標待確認。`,
			relatedRowIds: [row.id]
		});
		return {
			...row,
			appeal: appeal.cell,
			original: original.cell,
			claim: claim.cell,
			evidence,
			evidenceStatus,
			gaps,
			human: blankHuman()
		};
	});
	return {
		meta: result.meta,
		rows,
		alerts: [...result.alerts, ...extraAlerts]
	};
}
function missingDocAlerts(docs) {
	const kinds = new Set(docs.filter((d) => d.text.trim()).map((d) => d.kind));
	const alerts = [];
	if (!kinds.has("judgment")) alerts.push({
		id: "miss-judgment",
		type: "missing_doc",
		severity: "block",
		message: "尚未上傳一審判決，無法對原審理由。",
		relatedRowIds: []
	});
	if (!kinds.has("appeal")) alerts.push({
		id: "miss-appeal",
		type: "missing_doc",
		severity: "block",
		message: "尚未上傳上訴理由，無法拆爭點。",
		relatedRowIds: []
	});
	if (!kinds.has("pleading")) alerts.push({
		id: "miss-pleading",
		type: "missing_doc",
		severity: "warn",
		message: "尚未上傳我方歷次書狀，「我方既有主張」欄將標待確認。",
		relatedRowIds: []
	});
	if (!kinds.has("evidence")) alerts.push({
		id: "miss-evidence",
		type: "missing_doc",
		severity: "warn",
		message: "尚未上傳證據目錄或附件，「相關證據」欄將不完整。",
		relatedRowIds: []
	});
	return alerts;
}
//#endregion
export { verifyAnalyzeResult as i, missingDocAlerts as n, surroundingContext as r, DOC_KIND_LABEL as t };
