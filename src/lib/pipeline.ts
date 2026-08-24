export const PIPELINE_STEPS = [
  { id: "2-1", label: "接收案件與文件", group: "agent" },
  { id: "2-2", label: "檢查必要文件", group: "agent" },
  { id: "s1", label: "文件辨識", group: "skill", skill: "Skill 1" },
  { id: "s2", label: "上訴理由拆解", group: "skill", skill: "Skill 2" },
  { id: "s3", label: "原審理由 Mapping", group: "skill", skill: "Skill 3" },
  { id: "s4", label: "主張／證據 Mapping", group: "skill", skill: "Skill 4" },
  { id: "2-4", label: "整合各 Skill 輸出", group: "agent" },
  { id: "2-5", label: "缺口／矛盾偵測", group: "agent" },
  { id: "2-6", label: "送交人工審查", group: "gate" },
  { id: "s5", label: "法源檢索", group: "skill", skill: "Skill 5" },
  { id: "s6", label: "法律分析", group: "skill", skill: "Skill 6" },
  { id: "2-7", label: "確認後繼續", group: "gate" },
  { id: "s7", label: "草稿生成", group: "skill", skill: "Skill 7" },
] as const;

export const MAPPING_STEPS = PIPELINE_STEPS.filter((s) =>
  ["2-1", "2-2", "s1", "s2", "s3", "s4", "2-4", "2-5", "2-6"].includes(s.id),
);

export const LEGAL_STEPS = PIPELINE_STEPS.filter((s) =>
  ["s5", "s6", "2-7"].includes(s.id),
);

export const DRAFT_STEPS = PIPELINE_STEPS.filter((s) => s.id === "s7");

export type PipelineStepId = (typeof PIPELINE_STEPS)[number]["id"];
