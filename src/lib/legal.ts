import { createServerFn } from "@tanstack/react-start";
import { asString, extractJson, grokJson } from "./grok";
import { assertCanRunLegal, gateMessage } from "./gate";
import {
  assessCoverage,
  insufficientAdvice,
  refsFromIds,
  retrieveScored,
  type RetrievalHit,
} from "./knowledge";
import type { AlertItem, CoverageLevel, IssueStrength, RowAdvice } from "./types";

type LegalInput = {
  rows: Array<{
    id: string;
    title: string;
    appeal: string;
    original: string;
    claim: string;
    gaps: string[];
    confirmed: boolean;
    actor: string;
    at: number;
  }>;
  alerts: AlertItem[];
};

const STRENGTHS: IssueStrength[] = ["strong", "medium", "weak", "unclear"];

function queryOf(r: LegalInput["rows"][number]) {
  return `${r.title} ${r.appeal} ${r.original} ${r.claim} ${r.gaps.join(" ")}`;
}

export const analyzeLegal = createServerFn({ method: "POST" })
  .validator((input: LegalInput) => input)
  .handler(async ({ data }) => {
    const gateErr = assertCanRunLegal(
      data.rows.map((r) => ({
        id: r.id,
        human: {
          status: r.confirmed ? "confirmed" : "unreviewed",
          actor: r.actor,
          at: r.at,
        },
      })),
      data.alerts,
    );
    if (gateErr) return { ok: false as const, error: gateMessage(gateErr, "legal") };

    const adviceById: Record<string, RowAdvice> = {};
    const hitsById: Record<string, RetrievalHit[]> = {};
    const confirmed = data.rows.filter((r) => r.confirmed);

    for (const row of confirmed) {
      const hits = retrieveScored(queryOf(row), 8);
      hitsById[row.id] = hits;
      const coverage = assessCoverage(hits);
      if (coverage === "insufficient") {
        adviceById[row.id] = insufficientAdvice(row.title);
      }
    }

    const needModel = confirmed.filter((r) => !adviceById[r.id]);
    if (needModel.length === 0) {
      return { ok: true as const, adviceById };
    }

    const catalogIds = new Set<string>();
    const catalogLines: string[] = [];
    for (const row of needModel) {
      for (const hit of hitsById[row.id] ?? []) {
        if (catalogIds.has(hit.entry.id) || hit.entry.force === "superseded") continue;
        catalogIds.add(hit.entry.id);
        catalogLines.push(
          `- ${hit.entry.id} | ${hit.entry.kind} | ${hit.entry.force} | ${hit.entry.title} | ${hit.entry.citation}\n  ${hit.entry.text}`,
        );
      }
    }

    if (catalogLines.length === 0) {
      for (const row of needModel) {
        adviceById[row.id] = insufficientAdvice(row.title);
      }
      return { ok: true as const, adviceById };
    }

    const result = await grokJson({
      maxTokens: 2500,
      system: `你是台灣民事二審的法源對照與策略備註器。只能引用使用者提供的知識庫條目 id。不得編造法條、案號或裁判字號。不得引用 force 為 teaching 的條目當作實務裁判。分析供法務參考，不代替律師決定。只輸出 JSON。`,
      user: `知識庫（只能用這些 id；teaching 僅能當內部對照）：
${catalogLines.join("\n")}

請為每個爭點產出 Skill 5 法源 + Skill 6 分析。sourceIds 必須是上列 id。excerpt 必須是該條原文的連續片段。

JSON：
{
  "rows": [
    {
      "id": "r1",
      "strength": "strong|medium|weak|unclear",
      "strategy": "供參考的策略方向，不評必勝",
      "risks": ["風險1"],
      "sourceIds": ["civ-345"],
      "excerpts": { "civ-345": "原文片段" }
    }
  ]
}

爭點：
${JSON.stringify(needModel, null, 2)}`,
    });

    if (!result.ok) return result;

    try {
      const raw = extractJson(result.text) as { rows?: unknown[] };
      for (const item of raw.rows ?? []) {
        const o = (item ?? {}) as Record<string, unknown>;
        const id = asString(o.id);
        if (!id || adviceById[id]) continue;
        const strengthRaw = asString(o.strength, "unclear") as IssueStrength;
        const strength = STRENGTHS.includes(strengthRaw) ? strengthRaw : "unclear";
        const ids = Array.isArray(o.sourceIds)
          ? o.sourceIds.filter((x): x is string => typeof x === "string")
          : [];
        const excerpts =
          o.excerpts && typeof o.excerpts === "object"
            ? (o.excerpts as Record<string, string>)
            : {};
        const sources = refsFromIds(ids, excerpts);
        const hits = hitsById[id] ?? [];
        let coverage: CoverageLevel = assessCoverage(hits);
        const live = sources.filter((s) => s.citeClass === "binding" || s.citeClass === "internal");
        if (live.length === 0) coverage = sources.length ? "thin" : "insufficient";
        if (coverage === "insufficient") {
          const title = needModel.find((r) => r.id === id)?.title ?? id;
          adviceById[id] = insufficientAdvice(title);
          continue;
        }
        adviceById[id] = {
          strength: coverage === "thin" ? "unclear" : strength,
          strategy: asString(o.strategy) || "待法務確認。",
          risks: Array.isArray(o.risks)
            ? o.risks.filter((x): x is string => typeof x === "string")
            : [],
          sources,
          coverage,
        };
      }
      for (const row of needModel) {
        if (!adviceById[row.id]) adviceById[row.id] = insufficientAdvice(row.title);
      }
      return { ok: true as const, adviceById };
    } catch {
      return { ok: false as const, error: "法源分析結果無法解析。" };
    }
  });
