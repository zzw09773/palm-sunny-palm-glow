//#region node_modules/.nitro/vite/services/ssr/assets/grok-BUXKJX7j.js
async function grokJson(args) {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "AI 目前無法使用，請改用示範案件。"
	};
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			temperature: .2,
			max_tokens: args.maxTokens ?? 2800,
			messages: [{
				role: "system",
				content: args.system
			}, {
				role: "user",
				content: args.user
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: `分析服務暫時失敗（${res.status}）。`
	};
	return {
		ok: true,
		text: (await res.json()).choices?.[0]?.message?.content ?? ""
	};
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
//#endregion
export { extractJson as n, grokJson as r, asString as t };
