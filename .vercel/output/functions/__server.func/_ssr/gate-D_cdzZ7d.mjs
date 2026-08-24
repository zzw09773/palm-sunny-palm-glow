//#region node_modules/.nitro/vite/services/ssr/assets/gate-D_cdzZ7d.js
function blankHuman() {
	return {
		status: "unreviewed",
		actor: "",
		at: 0
	};
}
function stampHuman(status, actor, note) {
	const trimmed = note?.trim();
	return {
		status,
		actor: actor.trim(),
		at: Date.now(),
		...trimmed ? { note: trimmed } : {}
	};
}
function isActorOk(actor) {
	return actor.trim().length >= 2;
}
/**
* Case-level blocks freeze Skill 5–7 until acked.
* Coverage-insufficient is row-level (that row is not written) and does not freeze the case.
*/
function openCaseBlocks(alerts) {
	return alerts.filter((a) => a.severity === "block" && a.type !== "coverage" && !a.ack);
}
function rowHasOpenBlock(rowId, alerts) {
	return openCaseBlocks(alerts).some((a) => a.relatedRowIds.length === 0 || a.relatedRowIds.includes(rowId));
}
function bulkConfirmable(rows, alerts) {
	return rows.filter((r) => r.human.status !== "rejected" && r.human.status !== "confirmed" && !rowHasOpenBlock(r.id, alerts));
}
function assertCanRunLegal(rows, alerts) {
	const blocks = openCaseBlocks(alerts);
	if (blocks.length) return `尚有 ${blocks.length} 則未知識的阻擋項。請先在管控頁知悉並放行，或退回相關列。`;
	const confirmed = rows.filter((r) => r.human.status === "confirmed");
	if (confirmed.length === 0) return "至少確認一列，才會做法源檢索與策略分析。";
	if (confirmed.filter((r) => !isActorOk(r.human.actor) || !r.human.at).length) return "已確認列缺少簽署人或時間，請重新確認。";
	return null;
}
function assertCanRunDraft(rows, alerts) {
	const legal = assertCanRunLegal(rows, alerts);
	if (legal) return legal.includes("法源") ? "尚有未知識的阻擋項，不能生成初稿。" : legal.replace("做法源檢索與策略分析", "生成初稿");
	return null;
}
function formatReviewTime(at) {
	if (!at) return "";
	return new Date(at).toLocaleString("zh-Hant-TW", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false
	});
}
//#endregion
export { formatReviewTime as a, rowHasOpenBlock as c, bulkConfirmable as i, stampHuman as l, assertCanRunLegal as n, isActorOk as o, blankHuman as r, openCaseBlocks as s, assertCanRunDraft as t };
