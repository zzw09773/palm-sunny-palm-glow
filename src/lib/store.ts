import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createDemoCase, createFinishedDemo, DEMO_CASE_ID } from "./demo-case";
import {
  blankHuman,
  bulkConfirmable,
  isActorOk,
  stampHuman,
} from "./gate";
import { hydrateSource } from "./knowledge";
import { missingDocAlerts } from "./verify";
import type {
  AlertItem,
  CaseDocument,
  CaseRecord,
  HumanReview,
  HumanStatus,
  MappingRow,
} from "./types";

type CaseState = {
  cases: CaseRecord[];
  signer: string;
  hydrated: boolean;
  setHydrated: () => void;
  setSigner: (name: string) => void;
  upsert: (record: CaseRecord) => void;
  remove: (id: string) => void;
  get: (id: string) => CaseRecord | undefined;
  ensureDemo: () => CaseRecord;
  finishDemo: () => CaseRecord;
  createBlank: (title: string) => CaseRecord;
  updateDocuments: (id: string, documents: CaseDocument[]) => void;
  patch: (id: string, patch: Partial<CaseRecord>) => void;
  setRowHuman: (caseId: string, rowId: string, status: HumanStatus, actor: string, note?: string) => boolean;
  confirmClearRows: (caseId: string, actor: string) => { confirmed: number; skipped: number };
  ackAlert: (caseId: string, alertId: string, actor: string, note: string) => boolean;
};

type LegacyRow = MappingRow & { humanStatus?: HumanStatus };

function stamp(record: CaseRecord): CaseRecord {
  return { ...record, updatedAt: Date.now() };
}

function asHuman(r: LegacyRow, fallbackAt: number): HumanReview {
  if (r.human?.status) return r.human;
  const status = r.humanStatus ?? "unreviewed";
  if (status === "unreviewed") return blankHuman();
  return { status, actor: "（舊資料，簽署人未記錄）", at: fallbackAt };
}

function migrate(c: CaseRecord): CaseRecord {
  return {
    ...c,
    phase: c.phase ?? (c.rows?.length ? "mapped" : "intake"),
    draft: c.draft ?? null,
    rows: (c.rows ?? []).map((r) => ({
      ...r,
      human: asHuman(r, c.updatedAt ?? c.createdAt ?? 0),
      advice: r.advice
        ? {
            ...r.advice,
            coverage: r.advice.coverage ?? "ok",
            sources: (r.advice.sources ?? []).map((s) => (s.force ? s : hydrateSource(s))),
          }
        : null,
    })),
  };
}

export const useCases = create<CaseState>()(
  persist(
    (set, get) => ({
      cases: [],
      signer: "",
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      setSigner: (name) => set({ signer: name }),
      upsert: (record) =>
        set((s) => {
          const next = stamp(migrate(record));
          const idx = s.cases.findIndex((c) => c.id === next.id);
          if (idx < 0) return { cases: [next, ...s.cases] };
          const copy = [...s.cases];
          copy[idx] = next;
          return { cases: copy };
        }),
      remove: (id) => set((s) => ({ cases: s.cases.filter((c) => c.id !== id) })),
      get: (id) => get().cases.find((c) => c.id === id),
      ensureDemo: () => {
        const demo = createDemoCase();
        set((s) => ({ cases: [demo, ...s.cases.filter((c) => c.id !== DEMO_CASE_ID)] }));
        return demo;
      },
      finishDemo: () => {
        const demo = createFinishedDemo();
        set((s) => ({ cases: [demo, ...s.cases.filter((c) => c.id !== DEMO_CASE_ID)] }));
        return demo;
      },
      createBlank: (title) => {
        const record: CaseRecord = {
          id: `case-${crypto.randomUUID()}`,
          title: title.trim() || "未命名案件",
          createdAt: Date.now(),
          updatedAt: Date.now(),
          documents: [],
          meta: { caseNo: "", court: "", appellant: "", appellee: "", cause: "" },
          rows: [],
          alerts: missingDocAlerts([]),
          pipelineStatus: "idle",
          pipelineStep: "",
          phase: "intake",
          draft: null,
        };
        set((s) => ({ cases: [record, ...s.cases] }));
        return record;
      },
      updateDocuments: (id, documents) =>
        set((s) => ({
          cases: s.cases.map((c) =>
            c.id === id
              ? stamp({
                  ...c,
                  documents,
                  alerts: [
                    ...missingDocAlerts(documents),
                    ...c.alerts.filter((a) => a.type !== "missing_doc"),
                  ],
                })
              : c,
          ),
        })),
      patch: (id, patch) =>
        set((s) => ({
          cases: s.cases.map((c) => (c.id === id ? stamp({ ...c, ...patch }) : c)),
        })),
      setRowHuman: (caseId, rowId, status, actor, note) => {
        if (!isActorOk(actor)) return false;
        set((s) => ({
          cases: s.cases.map((c) =>
            c.id !== caseId
              ? c
              : stamp({
                  ...c,
                  rows: c.rows.map((r) =>
                    r.id === rowId ? { ...r, human: stampHuman(status, actor, note) } : r,
                  ),
                }),
          ),
        }));
        return true;
      },
      confirmClearRows: (caseId, actor) => {
        if (!isActorOk(actor)) return { confirmed: 0, skipped: 0 };
        const rec = get().cases.find((c) => c.id === caseId);
        if (!rec) return { confirmed: 0, skipped: 0 };
        const okIds = new Set(bulkConfirmable(rec.rows, rec.alerts).map((r) => r.id));
        const confirmed = okIds.size;
        const skipped = rec.rows.filter(
          (r) =>
            r.human.status !== "rejected" &&
            r.human.status !== "confirmed" &&
            !okIds.has(r.id),
        ).length;
        set((s) => ({
          cases: s.cases.map((c) => {
            if (c.id !== caseId) return c;
            return stamp({
              ...c,
              rows: c.rows.map((r) =>
                okIds.has(r.id) ? { ...r, human: stampHuman("confirmed", actor) } : r,
              ),
            });
          }),
        }));
        return { confirmed, skipped };
      },
      ackAlert: (caseId, alertId, actor, note) => {
        if (!isActorOk(actor) || note.trim().length < 4) return false;
        let found = false;
        set((s) => ({
          cases: s.cases.map((c) => {
            if (c.id !== caseId) return c;
            const alerts: AlertItem[] = c.alerts.map((a) => {
              if (a.id !== alertId) return a;
              found = true;
              return {
                ...a,
                ack: { actor: actor.trim(), at: Date.now(), note: note.trim() },
              };
            });
            return stamp({ ...c, alerts });
          }),
        }));
        return found;
      },
    }),
    {
      name: "duizhao-v4",
      partialize: (s) => ({ cases: s.cases, signer: s.signer }),
      skipHydration: true,
    },
  ),
);

export function rehydrateCases(): Promise<void> {
  return Promise.resolve(useCases.persist.rehydrate()).then(() => undefined);
}
