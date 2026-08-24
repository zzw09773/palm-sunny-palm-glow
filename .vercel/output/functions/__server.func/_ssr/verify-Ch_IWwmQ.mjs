//#region node_modules/.nitro/vite/services/ssr/assets/verify-Ch_IWwmQ.js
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
function unverifiable(cell, docs) {
	if (cell.status === "missing") return {
		...cell,
		citation: null
	};
	if (!cell.citation?.excerpt) return {
		...cell,
		citation: null,
		status: cell.status === "mapped" ? "pending" : cell.status
	};
	const loc = findExcerptLocation(cell.citation.excerpt, docs);
	if (!loc) return {
		text: cell.text,
		citation: null,
		status: "pending"
	};
	return {
		...cell,
		citation: {
			...cell.citation,
			docId: loc.doc.id,
			docName: loc.doc.name,
			page: loc.page
		}
	};
}
function verifyAnalyzeResult(result, docs) {
	const extraAlerts = [];
	const rows = result.rows.map((row) => {
		const appeal = unverifiable(row.appeal, docs);
		const original = unverifiable(row.original, docs);
		const claim = unverifiable(row.claim, docs);
		const evidence = row.evidence.map((item) => {
			if (!item.citation?.excerpt) return {
				...item,
				citation: null
			};
			const loc = findExcerptLocation(item.citation.excerpt, docs);
			if (!loc) return {
				...item,
				citation: null
			};
			return {
				...item,
				citation: {
					...item.citation,
					docId: loc.doc.id,
					docName: loc.doc.name,
					page: loc.page
				}
			};
		});
		const gaps = [...row.gaps];
		if (row.appeal.citation && !appeal.citation) gaps.push("上訴理由摘錄無法在原文定位，已改為待確認。");
		if (row.original.citation && !original.citation) gaps.push("原審理由摘錄無法在原文定位，已改為待確認。");
		if (row.claim.citation && !claim.citation) gaps.push("我方主張摘錄無法在原文定位，已改為待確認。");
		const lostEvidence = row.evidence.filter((item, i) => item.citation && !evidence[i]?.citation);
		if (lostEvidence.length) gaps.push(`有 ${lostEvidence.length} 筆證據摘錄無法定位，已自對照表移除引用。`);
		const evidenceStatus = evidence.length === 0 ? "missing" : evidence.every((e) => e.citation) ? "mapped" : evidence.some((e) => e.citation) ? "partial" : "pending";
		if (gaps.length > row.gaps.length) extraAlerts.push({
			id: `verify-${row.id}`,
			type: "gap",
			severity: "warn",
			message: `爭點「${row.title}」部分摘錄無法回溯原文，已標待確認。`,
			relatedRowIds: [row.id]
		});
		return {
			...row,
			appeal,
			original,
			claim,
			evidence,
			evidenceStatus,
			gaps,
			humanStatus: "unreviewed"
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
export { surroundingContext as n, verifyAnalyzeResult as r, missingDocAlerts as t };
