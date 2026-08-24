import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { verifyAnalyzeResult } from "./verify.ts";
import { blankHuman } from "./gate.ts";
import type { AnalyzeResult, CaseDocument } from "./types.ts";

const docs: CaseDocument[] = [
  {
    id: "doc-judgment",
    kind: "judgment",
    name: "一審判決",
    text: "【第 1 頁】本院認瑕疵抗辯不能成立。買賣契約應認已成立。",
  },
  {
    id: "doc-appeal",
    kind: "appeal",
    name: "上訴理由狀",
    text: "【第 1 頁】原審謂持續使用逾一年始提出，與函文時點顯不相符。上訴人轉述：本院認瑕疵抗辯不能成立。",
  },
  {
    id: "doc-pleading",
    kind: "pleading",
    name: "我方書狀",
    text: "【第 1 頁】會議紀錄已載明必要之點。",
  },
  {
    id: "doc-evidence",
    kind: "evidence",
    name: "證據目錄",
    text: "【第 1 頁】原證1 會議紀錄",
  },
];

function baseResult(over: Partial<AnalyzeResult["rows"][number]>): AnalyzeResult {
  return {
    meta: { caseNo: "x", court: "", appellant: "", appellee: "", cause: "" },
    alerts: [],
    rows: [
      {
        id: "r1",
        title: "契約",
        appeal: { text: "", citation: null, status: "pending" },
        original: { text: "", citation: null, status: "pending" },
        claim: { text: "", citation: null, status: "pending" },
        evidence: [],
        evidenceStatus: "missing",
        confidence: "medium",
        human: blankHuman(),
        gaps: [],
        aiNote: "",
        advice: null,
        ...over,
      },
    ],
  };
}

describe("verifyAnalyzeResult column scope", () => {
  it("does not rewrite 原審理由 citation to the appeal brief", () => {
    const result = verifyAnalyzeResult(
      baseResult({
        original: {
          text: "上訴人轉述原審",
          status: "mapped",
          citation: {
            docId: "doc-appeal",
            docName: "上訴理由狀",
            page: 1,
            excerpt: "原審謂持續使用逾一年始提出，與函文時點顯不相符",
          },
        },
      }),
      docs,
    );
    const cell = result.rows[0]!.original;
    assert.equal(cell.citation, null);
    assert.equal(cell.status, "pending");
    assert.ok(result.rows[0]!.gaps.some((g) => g.includes("只能引用一審判決")));
  });

  it("keeps 原審理由 when the excerpt is in the judgment", () => {
    const result = verifyAnalyzeResult(
      baseResult({
        original: {
          text: "瑕疵抗辯不成立",
          status: "mapped",
          citation: {
            docId: "doc-judgment",
            docName: "一審判決",
            page: 1,
            excerpt: "本院認瑕疵抗辯不能成立",
          },
        },
      }),
      docs,
    );
    const cell = result.rows[0]!.original;
    assert.equal(cell.status, "mapped");
    assert.equal(cell.citation?.docId, "doc-judgment");
  });

  it("does not accept a judgment excerpt in the 上訴理由 column", () => {
    const result = verifyAnalyzeResult(
      baseResult({
        appeal: {
          text: "誤把判決當上訴",
          status: "mapped",
          citation: {
            docId: "doc-judgment",
            docName: "一審判決",
            page: 1,
            excerpt: "買賣契約應認已成立",
          },
        },
      }),
      docs,
    );
    assert.equal(result.rows[0]!.appeal.citation, null);
    assert.ok(result.rows[0]!.gaps.some((g) => g.includes("只能引用上訴理由")));
  });
});
