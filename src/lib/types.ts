export const DOC_KINDS = [
  "judgment",
  "appeal",
  "pleading",
  "evidence",
  "other",
] as const;

export type DocKind = (typeof DOC_KINDS)[number];

export const DOC_KIND_LABEL: Record<DocKind, string> = {
  judgment: "一審判決",
  appeal: "上訴理由",
  pleading: "我方書狀",
  evidence: "證據資料",
  other: "其他",
};

export type Citation = {
  docId: string;
  docName: string;
  page: number;
  excerpt: string;
};

export type CellStatus = "mapped" | "pending" | "missing" | "partial";

export type Confidence = "high" | "medium" | "low";

export type HumanStatus = "unreviewed" | "confirmed" | "rejected" | "needs_supplement";

export type HumanReview = {
  status: HumanStatus;
  actor: string;
  at: number;
  note?: string;
};

export type MappedCell = {
  text: string;
  citation: Citation | null;
  status: CellStatus;
};

export type EvidenceItem = {
  label: string;
  citation: Citation | null;
};

export type KnowledgeKind = "statute" | "precedent" | "internal";

export type IssueStrength = "strong" | "medium" | "weak" | "unclear";

export type CoverageLevel = "ok" | "thin" | "insufficient";

export type ForceStatus = "in_force" | "internal_current" | "teaching" | "superseded";

export type CiteClass = "binding" | "internal" | "teaching" | "do_not_cite";

export type LegalSourceRef = {
  entryId: string;
  title: string;
  kind: KnowledgeKind;
  excerpt: string;
  force: ForceStatus;
  versionDate: string;
  versionNote: string;
  citeClass: CiteClass;
};

export type RowAdvice = {
  strength: IssueStrength;
  strategy: string;
  risks: string[];
  sources: LegalSourceRef[];
  coverage: CoverageLevel;
};

export type MappingRow = {
  id: string;
  title: string;
  appeal: MappedCell;
  original: MappedCell;
  claim: MappedCell;
  evidence: EvidenceItem[];
  evidenceStatus: CellStatus;
  confidence: Confidence;
  human: HumanReview;
  gaps: string[];
  aiNote: string;
  advice: RowAdvice | null;
};

export type AlertType = "missing_doc" | "gap" | "contradiction" | "coverage";
export type AlertSeverity = "info" | "warn" | "block";

export type AlertAck = {
  actor: string;
  at: number;
  note: string;
};

export type AlertItem = {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  relatedRowIds: string[];
  ack?: AlertAck;
};

export type CaseMeta = {
  caseNo: string;
  court: string;
  appellant: string;
  appellee: string;
  cause: string;
};

export type CaseDocument = {
  id: string;
  kind: DocKind;
  name: string;
  text: string;
};

export type PipelineStatus = "idle" | "running" | "complete" | "error";

export type CasePhase = "intake" | "mapped" | "analyzed" | "drafted";

export type DraftSection = {
  id: string;
  rowId: string | null;
  heading: string;
  body: string;
};

export type CaseDraft = {
  title: string;
  disclaimer: string;
  caption: string;
  statement: string;
  sections: DraftSection[];
  closing: string;
  generatedAt: number;
};

export type CaseRecord = {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  isDemo?: boolean;
  documents: CaseDocument[];
  meta: CaseMeta;
  rows: MappingRow[];
  alerts: AlertItem[];
  pipelineStatus: PipelineStatus;
  pipelineStep: string;
  pipelineError?: string;
  phase: CasePhase;
  draft: CaseDraft | null;
};

export type AnalyzeResult = {
  meta: CaseMeta;
  rows: MappingRow[];
  alerts: AlertItem[];
};
