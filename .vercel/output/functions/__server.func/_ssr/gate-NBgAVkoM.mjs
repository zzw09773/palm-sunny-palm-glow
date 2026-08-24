//#region node_modules/.nitro/vite/services/ssr/assets/gate-NBgAVkoM.js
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
function assertCanRun(rows, alerts) {
	const blocks = openCaseBlocks(alerts);
	if (blocks.length) return {
		code: "open_blocks",
		blockCount: blocks.length
	};
	const confirmed = rows.filter((r) => r.human.status === "confirmed");
	if (confirmed.length === 0) return { code: "no_confirmed" };
	if (confirmed.filter((r) => !isActorOk(r.human.actor) || !r.human.at).length) return { code: "unsigned" };
	return null;
}
function assertCanRunLegal(rows, alerts) {
	return assertCanRun(rows, alerts);
}
function assertCanRunDraft(rows, alerts) {
	return assertCanRun(rows, alerts);
}
function gateMessage(fail, skill) {
	if (fail.code === "open_blocks") {
		const n = fail.blockCount ?? 1;
		return skill === "draft" ? `尚有 ${n} 則未知悉的阻擋項，不能生成初稿。請先在管控頁知悉並放行，或退回相關列。` : `尚有 ${n} 則未知悉的阻擋項。請先在管控頁知悉並放行，或退回相關列。`;
	}
	if (fail.code === "no_confirmed") return skill === "draft" ? "至少確認一列，才能生成初稿。" : "至少確認一列，才會做法源檢索與策略分析。";
	return "已確認列缺少簽署人或時間，請重新確認。";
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
export { formatReviewTime as a, openCaseBlocks as c, bulkConfirmable as i, rowHasOpenBlock as l, assertCanRunLegal as n, gateMessage as o, blankHuman as r, isActorOk as s, assertCanRunDraft as t, stampHuman as u };
