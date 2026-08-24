import type {
  AlertItem,
  CaseDocument,
  CiteClass,
  CoverageLevel,
  ForceStatus,
  KnowledgeKind,
  LegalSourceRef,
  MappingRow,
} from "./types";

export type KnowledgeEntry = {
  id: string;
  kind: KnowledgeKind;
  title: string;
  citation: string;
  text: string;
  tags: string[];
  force: ForceStatus;
  versionDate: string;
  versionNote: string;
};

const CIV = {
  force: "in_force" as const,
  versionDate: "2021-01-20",
  versionNote: "知識庫擷取之現行條文，非正式公報。適用前請核對全國法規資料庫。",
};

const CCP = {
  force: "in_force" as const,
  versionDate: "2023-11-29",
  versionNote: "知識庫擷取之現行條文，非正式公報。適用前請核對全國法規資料庫。",
};

const TEACH = {
  force: "teaching" as const,
  versionDate: "2026-08-01",
  versionNote: "教學用擬製要旨，非實務案號，不得作為裁判字號或判例引用。",
};

const OP = {
  force: "internal_current" as const,
  versionDate: "2026-03-01",
  versionNote: "法務內部意見，仍採用。非正式解釋。",
};

export const LEGAL_KB: KnowledgeEntry[] = [
  {
    id: "civ-153",
    kind: "statute",
    title: "民法第153條",
    citation: "民法第153條第1項",
    text: "當事人互相表示意思一致者，無論其為明示或默示，契約即為成立。",
    tags: ["契約", "意思表示", "合致", "成立", "153"],
    ...CIV,
  },
  {
    id: "civ-345",
    kind: "statute",
    title: "民法第345條",
    citation: "民法第345條",
    text: "稱買賣者，謂當事人約定一方移轉財產權於他方，他方支付價金之契約。當事人就標的物及其價金互相同意時，買賣契約即為成立。",
    tags: ["買賣", "價金", "標的物", "成立", "345", "書面"],
    ...CIV,
  },
  {
    id: "civ-354",
    kind: "statute",
    title: "民法第354條",
    citation: "民法第354條第1項",
    text: "物之出賣人對於買受人，應擔保其物依第三百七十三條之規定危險移轉於買受人時無滅失或減少其價值之瑕疵，亦無滅失或減少其通常效用或契約預定效用之瑕疵。但減少之程度，無關重要者，不得視為瑕疵。出賣人並應擔保其物於危險移轉時，具有其所保證之品質。",
    tags: ["瑕疵", "擔保", "效用", "品質", "354", "主軸"],
    ...CIV,
  },
  {
    id: "civ-356",
    kind: "statute",
    title: "民法第356條",
    citation: "民法第356條",
    text: "買受人應按物之性質，依通常程序從速檢查其所受領之物。如發見有應由出賣人負擔保責任之瑕疵時，應即通知出賣人。買受人怠於為前項之通知者，除依通常之檢查不能發見之瑕疵外，視為承認其所受領之物。不能即知之瑕疵，至日後發見者，應即通知出賣人，怠於為通知者，視為承認其所受領之物。",
    tags: ["檢查", "通知", "從速", "受領", "承認", "356", "瑕疵"],
    ...CIV,
  },
  {
    id: "civ-359",
    kind: "statute",
    title: "民法第359條",
    citation: "民法第359條",
    text: "買賣因物有瑕疵，而出賣人應負擔保之責者，買受人得解除其契約或請求減少其價金。但依情形，解除契約顯失公平者，買受人僅得請求減少價金。",
    tags: ["減少價金", "解除", "瑕疵", "359"],
    ...CIV,
  },
  {
    id: "civ-252",
    kind: "statute",
    title: "民法第252條",
    citation: "民法第252條",
    text: "約定之違約金額過高者，法院得減至相當之數額。",
    tags: ["違約金", "酌減", "252"],
    ...CIV,
  },
  {
    id: "civ-229",
    kind: "statute",
    title: "民法第229條",
    citation: "民法第229條第1項",
    text: "給付有確定期限者，債務人自期限屆滿時起，負遲延責任。",
    tags: ["遲延", "給付", "229", "價金"],
    ...CIV,
  },
  {
    id: "ccp-277",
    kind: "statute",
    title: "民事訴訟法第277條",
    citation: "民事訴訟法第277條",
    text: "當事人主張有利於己之事實者，就其事實有舉證之責任。但法律別有規定，或依其情形顯失公平者，不在此限。",
    tags: ["舉證", "責任", "277", "鑑定"],
    ...CCP,
  },
  {
    id: "ccp-288",
    kind: "statute",
    title: "民事訴訟法第288條",
    citation: "民事訴訟法第288條第1項",
    text: "法院不能依當事人聲明之證據而得心證，為發現真實認為必要時，得依職權調查證據。",
    tags: ["職權", "調查", "證據", "鑑定", "288"],
    ...CCP,
  },
  {
    id: "ccp-446",
    kind: "statute",
    title: "民事訴訟法第446條",
    citation: "民事訴訟法第446條第1項",
    text: "當事人不得提出新攻擊或防禦方法。但有下列情形之一者，不在此限：一、因第一審法院違背法令致未能提出者。二、事實發生於第一審法院言詞辯論終結後者。三、對於在第一審已提出之攻擊或防禦方法為補充者。四、事實於法院已顯著或為其職務上所已知或應依職權調查證據者。五、其他非可歸責於當事人之事由，致未能於第一審提出者。六、如不許其提出顯失公平者。",
    tags: ["二審", "新攻擊", "防禦", "446", "減少價金"],
    ...CCP,
  },
  {
    id: "ccp-469",
    kind: "statute",
    title: "民事訴訟法第469條第6款",
    citation: "民事訴訟法第469條第6款",
    text: "有下列各款情形之一者，其判決當然為違背法令：……六、判決不備理由或理由矛盾者。",
    tags: ["不備理由", "理由矛盾", "469", "當然違背法令"],
    ...CCP,
  },
  {
    id: "t-01",
    kind: "precedent",
    title: "教學要旨：買賣不以書面為成立要件",
    citation: "教學用裁判要旨 T-01（非實務案號）",
    text: "買賣契約為不要式契約。當事人就標的物及價金互相同意時即為成立。會議紀錄、其後交貨簽收及部分給付，得作為意思表示合致之證明。若相對人主張僅屬磋商，應就「尚未合意」負舉證之責。",
    tags: ["買賣", "書面", "會議紀錄", "合致", "磋商"],
    ...TEACH,
  },
  {
    id: "t-02",
    kind: "precedent",
    title: "教學要旨：送貨簽收與驗收合格",
    citation: "教學用裁判要旨 T-02（非實務案號）",
    text: "送貨簽收通常僅證明標的物已交付至指定處所，不能當然等同買受人承認物無瑕疵或驗收合格。是否受領、是否承認，應綜合使用期間、異議內容與通知時點判斷。",
    tags: ["簽收", "驗收", "受領", "交付", "投產"],
    ...TEACH,
  },
  {
    id: "t-03",
    kind: "precedent",
    title: "教學要旨：從速檢查之通知內容",
    citation: "教學用裁判要旨 T-03（非實務案號）",
    text: "民法第356條之通知，應足使出賣人知悉瑕疵之種類與範圍。僅稱「運轉聲音偏大、請派人查看」，與具體指摘「主軸徑向跳動數值」之證明力不同。通知是否到達、內容是否特定，應以函文原文為準。",
    tags: ["356", "通知", "存證信函", "檢查", "精度"],
    ...TEACH,
  },
  {
    id: "t-04",
    kind: "precedent",
    title: "教學要旨：違約金酌減之審酌",
    citation: "教學用裁判要旨 T-04（非實務案號）",
    text: "法院依民法第252條酌減違約金，得審酌債務人已為部分給付、債權人實際損害、約定比例與雙方交易地位。第二審爭執酌減幅度，應指出原審審酌顯失公平之處，而非空言過低。",
    tags: ["違約金", "酌減", "252", "損害"],
    ...TEACH,
  },
  {
    id: "t-05",
    kind: "precedent",
    title: "教學要旨：二審始請求減少價金",
    citation: "教學用裁判要旨 T-05（非實務案號）",
    text: "減少價金為獨立之權利主張。若當事人於第一審未為該聲明，第二審始行提出，應檢視民事訴訟法第446條各款例外。是否「對於在第一審已提出之攻擊或防禦方法為補充」，屬重大程序判斷，應由律師確認後再寫。",
    tags: ["減少價金", "446", "二審", "新攻擊", "聲明"],
    ...TEACH,
  },
  {
    id: "op-01",
    kind: "internal",
    title: "內部意見：函文原件核對",
    citation: "法務內部意見 OP-01",
    text: "上訴理由所引函文關鍵句，若卷內影本無該句，答辯前必須調原件或郵局存證內文。未核對前，不在書狀中直接斷言「並無此句」或「確有此句」。對照表標待確認。",
    tags: ["函文", "原件", "被證1", "待確認"],
    ...OP,
  },
  {
    id: "op-02",
    kind: "internal",
    title: "內部意見：二審答辯結構",
    citation: "法務內部意見 OP-02",
    text: "二審答辯宜按爭點對列：先表明原審認定、次表明上訴指摘、再表明我方既有主張與證據，最後才作法效果請求。未經確認之爭點不寫進聲明。鑑定、調卷列為備位聲請，避免當成已認定事實。",
    tags: ["答辯", "結構", "爭點", "聲明"],
    ...OP,
  },
  {
    id: "op-03",
    kind: "internal",
    title: "內部意見：鑑定聲請評估",
    citation: "法務內部意見 OP-03",
    text: "雙方均無第三人鑑定時，是否聲請鑑定取決於：瑕疵抗辯是否仍可能影響價金、測量方法是否可重現、以及原審已否說明無鑑定必要。聲請鑑定是程序選項，不是對精度數值的自認。",
    tags: ["鑑定", "職權", "瑕疵", "主軸"],
    ...OP,
  },
  {
    id: "op-04",
    kind: "internal",
    title: "內部意見：違約金一律主張為零（已停止）",
    citation: "法務內部意見 OP-04（已停止採用）",
    text: "舊意見：二審一律主張違約金應減至零。此則已於2025年停止採用。現行改依民法第252條就已給付、實際損害與約定比例個案審酌，不得空言請求歸零。",
    tags: ["違約金", "酌減", "已停止", "252"],
    force: "superseded",
    versionDate: "2024-06-01",
    versionNote: "已於2025-01-15停止採用。不得寫進初稿。",
  },
];

export const FORCE_LABEL: Record<ForceStatus, string> = {
  in_force: "現行有效",
  internal_current: "內部仍採用",
  teaching: "教學用，不得引為實務",
  superseded: "已停止採用",
};

export function citeClassOf(force: ForceStatus): CiteClass {
  if (force === "in_force") return "binding";
  if (force === "internal_current") return "internal";
  if (force === "superseded") return "do_not_cite";
  return "teaching";
}

export function isDraftCitable(force: ForceStatus): boolean {
  return force === "in_force" || force === "internal_current";
}

export function knowledgeAsDocuments(): CaseDocument[] {
  return LEGAL_KB.map((e) => ({
    id: e.id,
    kind: "other" as const,
    name: e.title,
    text: `${e.citation}\n${e.versionNote}\n${e.text}`,
  }));
}

export function getKnowledge(id: string): KnowledgeEntry | undefined {
  return LEGAL_KB.find((e) => e.id === id);
}

export type RetrievalHit = { entry: KnowledgeEntry; score: number };

export function retrieveScored(query: string, limit = 8): RetrievalHit[] {
  const q = query.replace(/\s+/g, "");
  if (!q) return [];
  return LEGAL_KB.map((e) => {
    let score = 0;
    for (const tag of e.tags) {
      if (q.includes(tag) || query.includes(tag)) score += 3;
    }
    if (q.includes(e.title.replace(/\s+/g, ""))) score += 5;
    if (query.includes(e.citation)) score += 5;
    return { entry: e, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function retrieveLegal(query: string, limit = 8): KnowledgeEntry[] {
  if (!query.trim()) return LEGAL_KB.slice(0, limit);
  return retrieveScored(query, limit).map((h) => h.entry);
}

export function assessCoverage(hits: RetrievalHit[]): CoverageLevel {
  const live = hits.filter(
    (h) => h.entry.force === "in_force" || h.entry.force === "internal_current",
  );
  if (hits.length === 0 || live.length === 0) return "insufficient";
  if (live[0] && live[0].score < 3) return "thin";
  if (live.length === 1 && hits.every((h) => h.entry.force === "teaching" || h.entry.id === live[0].entry.id) && live[0].score < 6) {
    return "thin";
  }
  return "ok";
}

export function refsFromIds(ids: string[], excerpts: Record<string, string> = {}): LegalSourceRef[] {
  const out: LegalSourceRef[] = [];
  for (const id of ids) {
    const e = getKnowledge(id);
    if (!e || e.force === "superseded") continue;
    const excerpt = excerpts[id] ?? e.text.slice(0, 80);
    if (!e.text.includes(excerpt) && excerpt !== e.text.slice(0, 80)) continue;
    out.push(toSourceRef(e, e.text.includes(excerpt) ? excerpt : e.text.slice(0, 90)));
  }
  return out;
}

export function toSourceRef(e: KnowledgeEntry, excerpt: string): LegalSourceRef {
  return {
    entryId: e.id,
    title: e.title,
    kind: e.kind,
    excerpt,
    force: e.force,
    versionDate: e.versionDate,
    versionNote: e.versionNote,
    citeClass: citeClassOf(e.force),
  };
}

export function hydrateSource(partial: {
  entryId: string;
  title: string;
  kind: string;
  excerpt: string;
  force?: ForceStatus;
}): LegalSourceRef {
  const e = getKnowledge(partial.entryId);
  if (!e) {
    return {
      ...partial,
      kind: (["statute", "precedent", "internal"].includes(partial.kind)
        ? partial.kind
        : "internal") as KnowledgeKind,
      force: "teaching",
      versionDate: "",
      versionNote: "知識庫無此條，不得引用。",
      citeClass: "do_not_cite",
    };
  }
  return toSourceRef(e, partial.excerpt);
}

export function sourceToCitation(ref: LegalSourceRef): {
  docId: string;
  docName: string;
  page: number;
  excerpt: string;
} {
  return {
    docId: ref.entryId,
    docName: ref.title,
    page: 1,
    excerpt: ref.excerpt,
  };
}

export function insufficientAdvice(title: string): import("./types").RowAdvice {
  return {
    strength: "unclear",
    coverage: "insufficient",
    strategy: `知識庫沒有足以支撐「${title}」的有效法源（現行條文或仍採用之內部意見）。本題不能當成已分析，初稿不會寫這一列。`,
    risks: ["若逕行撰稿，會把涵蓋缺口裝成法律判斷。", "請補法規、函釋或內部意見後重跑 Skill 5。"],
    sources: [],
  };
}

export function coverageAlertsFromRows(rows: MappingRow[]): AlertItem[] {
  const alerts: AlertItem[] = [];
  const insufficient = rows.filter((r) => r.advice?.coverage === "insufficient");
  const thin = rows.filter((r) => r.advice?.coverage === "thin");
  if (insufficient.length) {
    alerts.push({
      id: "cov-insufficient",
      type: "coverage",
      severity: "block",
      message: `${insufficient.length} 列法源涵蓋不足（${insufficient.map((r) => r.title).join("、")}），分析未完成，初稿不會寫入。`,
      relatedRowIds: insufficient.map((r) => r.id),
    });
  }
  if (thin.length) {
    alerts.push({
      id: "cov-thin",
      type: "coverage",
      severity: "warn",
      message: `${thin.length} 列法源偏薄（${thin.map((r) => r.title).join("、")}）。可寫初稿，但教學要旨不得引為實務。`,
      relatedRowIds: thin.map((r) => r.id),
    });
  }
  return alerts;
}

export function mergeCoverageAlerts(existing: AlertItem[], rows: MappingRow[]): AlertItem[] {
  return [...existing.filter((a) => a.type !== "coverage"), ...coverageAlertsFromRows(rows)];
}
