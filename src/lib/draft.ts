import { createServerFn } from "@tanstack/react-start";
import { asString, extractJson, grokJson } from "./grok";
import { assertCanRunDraft, gateMessage } from "./gate";
import type { AlertItem, CaseDraft, CaseMeta, MappingRow } from "./types";

type DraftInput = {
  meta: CaseMeta;
  rows: MappingRow[];
  alerts: AlertItem[];
};

export const generateDraft = createServerFn({ method: "POST" })
  .validator((input: DraftInput) => input)
  .handler(async ({ data }) => {
    const gateErr = assertCanRunDraft(data.rows, data.alerts);
    if (gateErr) return { ok: false as const, error: gateMessage(gateErr, "draft") };

    const confirmed = data.rows.filter((r) => r.human.status === "confirmed");
    if (confirmed.length === 0) {
      return { ok: false as const, error: "沒有已確認的爭點，不能生成初稿。" };
    }

    const skipped = confirmed.filter((r) => r.advice?.coverage === "insufficient");
    const writable = confirmed.filter((r) => r.advice?.coverage !== "insufficient");

    const payload = writable.map((r) => ({
      id: r.id,
      title: r.title,
      claim: r.claim.text,
      original: r.original.text,
      appeal: r.appeal.text,
      evidence: r.evidence.map((e) => e.label),
      strategy: r.advice?.strategy ?? "",
      coverage: r.advice?.coverage ?? "ok",
      sources: (r.advice?.sources ?? [])
        .filter((s) => s.citeClass === "binding" || s.citeClass === "internal")
        .map((s) => `${s.title}（${s.force}，版本${s.versionDate}）：${s.excerpt}`),
      teachingOnly: (r.advice?.sources ?? [])
        .filter((s) => s.citeClass === "teaching")
        .map((s) => s.title),
      gaps: r.gaps,
    }));

    const skippedBlocks = skipped.map((r) => ({
      id: `skip-${r.id}`,
      rowId: r.id,
      heading: `未撰寫：${r.title}`,
      body: "本爭點因知識庫涵蓋不足，系統未撰寫答辯理由。請補有效法源或內部意見後重跑，不得把空白當成已判斷。",
    }));

    if (writable.length === 0) {
      const draft: CaseDraft = {
        title: `${data.meta.appellee || "被上訴人"} 民事答辯狀初稿`,
        disclaimer:
          "本文件為內部工作初稿，須經承辦律師審閱用印後始得使用。系統不保證法律效果，亦不得作為已送件書狀。已確認列均因法源涵蓋不足未撰寫。",
        caption: `案號：${data.meta.caseNo}\n被上訴人：${data.meta.appellee}\n上訴人：${data.meta.appellant}`,
        statement: "（無可寫入之爭點，未擬答辯聲明）",
        sections: skippedBlocks,
        closing: "謹狀",
        generatedAt: Date.now(),
      };
      return { ok: true as const, draft };
    }

    const result = await grokJson({
      maxTokens: 3200,
      system: `你是台灣民事二審被上訴人答辯狀的初稿撰寫助手。只根據已確認爭點與已提供、且標示現行有效或內部仍採用的法源寫作。不得引用教學要旨當作裁判字號。不得捏造證據或未提供的法條。未確認事實寫「待確認」。文稿必須標示為初稿。只輸出 JSON。`,
      user: `案號：${data.meta.caseNo}
法院：${data.meta.court}
上訴人：${data.meta.appellant}
被上訴人：${data.meta.appellee}
案由：${data.meta.cause}

可撰寫爭點：
${JSON.stringify(payload, null, 2)}

JSON：
{
  "caption": "答辯狀開頭（案號、當事人，一短段）",
  "statement": "答辯聲明（編號條列）",
  "sections": [
    { "rowId": "r1", "heading": "關於○○", "body": "答辯理由段落，只引用已給的有效法源與卷內事實" }
  ],
  "closing": "結尾與狀尾"
}`,
    });

    if (!result.ok) return result;

    try {
      const raw = extractJson(result.text) as Record<string, unknown>;
      const sectionsIn = Array.isArray(raw.sections) ? raw.sections : [];
      const draft: CaseDraft = {
        title: `${data.meta.appellee || "被上訴人"} 民事答辯狀初稿`,
        disclaimer:
          "本文件為內部工作初稿，須經承辦律師審閱用印後始得使用。系統不保證法律效果，亦不得作為已送件書狀。教學要旨未作為實務引用；法源涵蓋不足之列未撰寫。",
        caption: asString(raw.caption),
        statement: asString(raw.statement),
        sections: [
          ...sectionsIn.map((s, i) => {
            const o = (s ?? {}) as Record<string, unknown>;
            const rowId = asString(o.rowId);
            const allowed = writable.some((r) => r.id === rowId);
            return {
              id: `sec-${i + 1}`,
              rowId: allowed ? rowId : null,
              heading: asString(o.heading, `段落 ${i + 1}`),
              body: asString(o.body),
            };
          }),
          ...skippedBlocks,
        ],
        closing: asString(raw.closing),
        generatedAt: Date.now(),
      };
      return { ok: true as const, draft };
    } catch {
      return { ok: false as const, error: "初稿無法解析。" };
    }
  });
