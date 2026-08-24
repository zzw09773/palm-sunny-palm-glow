import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createDemoCase, createFinishedDemo, DEMO_CASE_ID } from "./demo-case";
import { hydrateSource } from "./knowledge";
import { missingDocAlerts } from "./verify";
import type { CaseDocument, CaseRecord, HumanStatus } from "./types";

type CaseState = {
  cases: CaseRecord[];
  hydrated: boolean;
  setHydrated: () => void;
  upsert: (record: CaseRecord) => void;
  remove: (id: string) => void;
  get: (id: string) => CaseRecord | undefined;
  ensureDemo: () => CaseRecord;
  finishDemo: () => CaseRecord;
  createBlank: (title: string) => CaseRecord;
  updateDocuments: (id: string, documents: CaseDocument[]) => void;
  patch: (id: string, patch: Partial<CaseRecord>) => void;
  setRowHuman: (caseId: string, rowId: string, status: HumanStatus) => void;
  confirmAllRows: (caseId: string) => void;
};

function stamp(record: CaseRecord): CaseRecord {
  return { ...record, updatedAt: Date.now() };
}

function migrate(c: CaseRecord): CaseRecord {
  return {
    ...c,
    phase: c.phase ?? (c.rows?.length ? "mapped" : "intake"),
    draft: c.draft ?? null,
    rows: (c.rows ?? []).map((r) => ({
      ...r,
      advice: r.advice
        ? {
            ...r.advice,
            coverage: r.advice.coverage ?? "ok",
            sources: (r.advice.sources ?? []).map((s) =>
              s.force ? s : hydrateSource(s),
            ),
          }
        : null,
    })),
  };
}

export const useCases = create<CaseState>()(
  persist(
    (set, get) => ({
      cases: [],
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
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
      setRowHuman: (caseId, rowId, status) =>
        set((s) => ({
          cases: s.cases.map((c) =>
            c.id !== caseId
              ? c
              : stamp({
                  ...c,
                  rows: c.rows.map((r) =>
                    r.id === rowId ? { ...r, humanStatus: status } : r,
                  ),
                }),
          ),
        })),
      confirmAllRows: (caseId) =>
        set((s) => ({
          cases: s.cases.map((c) =>
            c.id !== caseId
              ? c
              : stamp({
                  ...c,
                  rows: c.rows.map((r) =>
                    r.humanStatus === "rejected"
                      ? r
                      : { ...r, humanStatus: "confirmed" as const },
                  ),
                }),
          ),
        })),
    }),
    {
      name: "duizhao-v3",
      partialize: (s) => ({ cases: s.cases }),
      skipHydration: true,
    },
  ),
);

export function rehydrateCases(): Promise<void> {
  return Promise.resolve(useCases.persist.rehydrate()).then(() => undefined);
}
