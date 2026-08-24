import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
import { r as blankHuman } from "./gate-D_cdzZ7d.mjs";
import { i as verifyAnalyzeResult, n as missingDocAlerts } from "./verify-DMx7rUkh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analyze-CQLmEwSQ.js
var MAX_DOC_CHARS = 7e3;
var MAX_TOKENS = 3500;
function clipDocs(docs) {
	return docs.map((d) => ({
		...d,
		text: d.text.length > MAX_DOC_CHARS ? `${d.text.slice(0, MAX_DOC_CHARS)}\n…（已截斷）` : d.text
	}));
}
function extractJson(text) {
	const fenced = text.match(/```json\s*([\s\S]*?)```/i);
	const raw = fenced ? fenced[1] : text;
	const start = raw.indexOf("{");
	const end = raw.lastIndexOf("}");
	if (start < 0 || end <= start) throw new Error("模型未回傳 JSON");
	return JSON.parse(raw.slice(start, end + 1));
}
function asString(v, fallback = "") {
	return typeof v === "string" ? v : fallback;
}
function asCell(v) {
	const o = v ?? {};
	const cit = o.citation;
	const statusRaw = asString(o.status, "pending");
	const status = statusRaw === "mapped" || statusRaw === "missing" || statusRaw === "partial" ? statusRaw : "pending";
	return {
		text: asString(o.text),
		status,
		citation: cit ? {
			docId: asString(cit.docId),
			docName: asString(cit.docName),
			page: typeof cit.page === "number" ? cit.page : 1,
			excerpt: asString(cit.excerpt)
		} : null
	};
}
function coerceResult(raw) {
	const o = raw ?? {};
	const metaIn = o.meta ?? {};
	return {
		meta: {
			caseNo: asString(metaIn.caseNo),
			court: asString(metaIn.court),
			appellant: asString(metaIn.appellant),
			appellee: asString(metaIn.appellee),
			cause: asString(metaIn.cause)
		},
		rows: (Array.isArray(o.rows) ? o.rows : []).map((row, i) => {
			const r = row ?? {};
			const evidenceIn = Array.isArray(r.evidence) ? r.evidence : [];
			const confidenceRaw = asString(r.confidence, "medium");
			const confidence = confidenceRaw === "high" || confidenceRaw === "low" ? confidenceRaw : "medium";
			return {
				id: asString(r.id, `r${i + 1}`),
				title: asString(r.title, `爭點 ${i + 1}`),
				appeal: asCell(r.appeal),
				original: asCell(r.original),
				claim: asCell(r.claim),
				evidence: evidenceIn.map((item) => {
					const e = item ?? {};
					const cit = e.citation;
					return {
						label: asString(e.label, "證據"),
						citation: cit ? {
							docId: asString(cit.docId),
							docName: asString(cit.docName),
							page: typeof cit.page === "number" ? cit.page : 1,
							excerpt: asString(cit.excerpt)
						} : null
					};
				}),
				evidenceStatus: "pending",
				confidence,
				human: blankHuman(),
				gaps: Array.isArray(r.gaps) ? r.gaps.filter((g) => typeof g === "string") : [],
				aiNote: asString(r.aiNote),
				advice: null
			};
		}),
		alerts: (Array.isArray(o.alerts) ? o.alerts : []).map((a, i) => {
			const x = a ?? {};
			const typeRaw = asString(x.type, "gap");
			const type = typeRaw === "missing_doc" || typeRaw === "contradiction" ? typeRaw : "gap";
			const sevRaw = asString(x.severity, "warn");
			const severity = sevRaw === "block" || sevRaw === "info" ? sevRaw : "warn";
			return {
				id: asString(x.id, `alert-${i + 1}`),
				type,
				severity,
				message: asString(x.message, "需人工確認"),
				relatedRowIds: Array.isArray(x.relatedRowIds) ? x.relatedRowIds.filter((id) => typeof id === "string") : []
			};
		})
	};
}
var analyzeCase_createServerFn_handler = createServerRpc({
	id: "3d2fed9e7e1d7f545904939d5e793cbddac8b5c7245b840ef81e38082c1ecc67",
	name: "analyzeCase",
	filename: "src/lib/analyze.ts"
}, (opts) => analyzeCase.__executeServer(opts));
var analyzeCase = createServerFn({ method: "POST" }).validator((input) => input).handler(analyzeCase_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "AI 分析目前無法使用，請改開示範案件。"
	};
	const docs = clipDocs(data.documents.filter((d) => d.text.trim()));
	if (docs.length === 0) return {
		ok: false,
		error: "沒有可分析的文件內容。"
	};
	const inventory = missingDocAlerts(data.documents);
	const payload = docs.map((d) => `### ${d.name} (id=${d.id}, kind=${d.kind})\n${d.text}`).join("\n\n");
	const system = `你是台灣民事二審卷宗的對照分析器。任務是把上傳文件整理成「爭點對照表」，供法務人員人工審查。

硬性規則：
1. 不得捏造事實、案號、法條、證據或引文。所有 excerpt 必須是來源文件中的連續原文片段（可短，不可改寫）。
2. 找不到對應就 status 設為 pending 或 missing，citation 設為 null，並在 gaps 說明缺什麼。
3. 不要給勝負預測或教人怎麼打贏。aiNote 只能指出對齊情況、缺件與「供參考」的觀察。
4. 頁碼若文件有【第 N 頁】標記就用該頁；否則填 1。
5. appeal.citation 只能出自 kind=appeal 的文件；original 只能出自 judgment；claim 只能出自 pleading；evidence 只能出自 evidence。上訴狀轉述原審的句子不得標成原審理由出處。
6. 只輸出 JSON，不要 markdown。`;
	const user = `請依 Skills 1–4 產出對照表。
Skill 1 文件辨識：案號、法院、當事人、案由。
Skill 2 將上訴理由拆成個別爭點。
Skill 3 對每個爭點找出原審判決對應段落。
Skill 4 找出我方既有主張與相關證據。

JSON 形狀：
{
  "meta": { "caseNo": "", "court": "", "appellant": "", "appellee": "", "cause": "" },
  "rows": [
    {
      "id": "r1",
      "title": "短爭點名",
      "appeal": { "text": "改寫摘要", "status": "mapped|pending|missing", "citation": { "docId": "", "docName": "", "page": 1, "excerpt": "原文片段" } },
      "original": { "text": "", "status": "mapped|pending|missing", "citation": null },
      "claim": { "text": "", "status": "mapped|pending|missing", "citation": null },
      "evidence": [{ "label": "原證1 …", "citation": { "docId": "", "docName": "", "page": 1, "excerpt": "" } }],
      "confidence": "high|medium|low",
      "gaps": ["…"],
      "aiNote": "供參考，不評勝負"
    }
  ],
  "alerts": [
    { "id": "a1", "type": "missing_doc|gap|contradiction", "severity": "info|warn|block", "message": "", "relatedRowIds": ["r1"] }
  ]
}

citation 可為 null。excerpt 必須逐字出現在該文件。

文件如下：
${payload}`;
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			temperature: .2,
			max_tokens: MAX_TOKENS,
			messages: [{
				role: "system",
				content: system
			}, {
				role: "user",
				content: user
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: `分析服務暫時失敗（${res.status}），請稍後再試或改開示範案件。`
	};
	const text = (await res.json()).choices?.[0]?.message?.content ?? "";
	try {
		const coerced = coerceResult(extractJson(text));
		const verified = verifyAnalyzeResult(coerced, data.documents);
		const mergedAlerts = [...inventory.filter((a) => !verified.alerts.some((b) => b.message === a.message)), ...verified.alerts];
		return {
			ok: true,
			result: {
				...verified,
				alerts: mergedAlerts
			}
		};
	} catch {
		return {
			ok: false,
			error: "分析結果無法解析。請精簡文件後重試，或改開示範案件。"
		};
	}
});
//#endregion
export { analyzeCase_createServerFn_handler };
