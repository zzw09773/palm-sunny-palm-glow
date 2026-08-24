import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  assertCanRunDraft,
  assertCanRunLegal,
  bulkConfirmable,
  gateMessage,
  openCaseBlocks,
  rowHasOpenBlock,
  stampHuman,
  blankHuman,
} from "./gate.ts";
import type { AlertItem } from "./types.ts";

const blockR1: AlertItem = {
  id: "a2",
  type: "gap",
  severity: "block",
  message: "被證1原文對不上",
  relatedRowIds: ["r1"],
};

const coverage: AlertItem = {
  id: "cov-insufficient",
  type: "coverage",
  severity: "block",
  message: "1 列涵蓋不足",
  relatedRowIds: ["r5"],
};

describe("human gate", () => {
  it("bulk confirm skips rows with unacked block alerts", () => {
    const rows = [
      { id: "r1", human: blankHuman() },
      { id: "r2", human: blankHuman() },
      { id: "r4", human: { status: "rejected" as const, actor: "林", at: 1 } },
    ];
    const ok = bulkConfirmable(rows, [blockR1]);
    assert.deepEqual(
      ok.map((r) => r.id),
      ["r2"],
    );
  });

  it("coverage block does not freeze the case", () => {
    assert.equal(openCaseBlocks([coverage]).length, 0);
    assert.equal(rowHasOpenBlock("r5", [coverage]), false);
  });

  it("runLegal requires ack of case blocks and signed confirms", () => {
    const unsigned = [{ id: "r2", human: { status: "confirmed" as const, actor: "", at: 0 } }];
    assert.equal(assertCanRunLegal(unsigned, [blockR1])?.code, "open_blocks");

    const signed = [{ id: "r2", human: stampHuman("confirmed", "林律師") }];
    assert.equal(assertCanRunLegal(signed, [blockR1])?.code, "open_blocks");

    const acked = [{ ...blockR1, ack: { actor: "林律師", at: 1, note: "已知悉，先分析" } }];
    assert.equal(assertCanRunLegal(signed, acked), null);
    assert.equal(assertCanRunLegal(signed, [coverage]), null);
  });

  it("draft copy follows the code, not string surgery", () => {
    const none: { id: string; human: ReturnType<typeof blankHuman> }[] = [];
    const noConfirm = assertCanRunDraft(none, []);
    assert.equal(noConfirm?.code, "no_confirmed");
    const draftNone = gateMessage(noConfirm!, "draft");
    assert.equal(draftNone, "至少確認一列，才能生成初稿。");
    assert.equal(draftNone.includes("阻擋"), false);

    const blocked = assertCanRunDraft(none, [blockR1]);
    assert.equal(blocked?.code, "open_blocks");
    assert.match(gateMessage(blocked!, "draft"), /未知悉的阻擋項/);

    const unsigned = [{ id: "r2", human: { status: "confirmed" as const, actor: "", at: 0 } }];
    assert.equal(assertCanRunDraft(unsigned, [])?.code, "unsigned");
    assert.equal(gateMessage({ code: "unsigned" }, "draft"), "已確認列缺少簽署人或時間，請重新確認。");
  });
});
