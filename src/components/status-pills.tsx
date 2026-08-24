import { Badge } from "@/components/ui/badge";
import type { CellStatus, Confidence, CoverageLevel, HumanStatus } from "@/lib/types";

export function CellStatusPill({ status }: { status: CellStatus }) {
  const map = {
    mapped: { variant: "mapped" as const, label: "已對上" },
    pending: { variant: "pending" as const, label: "待確認" },
    missing: { variant: "missing" as const, label: "缺資料" },
    partial: { variant: "warn" as const, label: "部分對上" },
  };
  const v = map[status];
  return <Badge variant={v.variant}>{v.label}</Badge>;
}

export function ConfidencePill({ value }: { value: Confidence }) {
  const label = value === "high" ? "信心高" : value === "medium" ? "信心中" : "信心低";
  const variant = value === "high" ? "mapped" : value === "medium" ? "warn" : "missing";
  return <Badge variant={variant}>{label}</Badge>;
}

export function HumanPill({ status }: { status: HumanStatus }) {
  if (status === "confirmed") return <Badge variant="mapped">已確認</Badge>;
  if (status === "rejected") return <Badge variant="missing">退回</Badge>;
  if (status === "needs_supplement") return <Badge variant="pending">待補件</Badge>;
  return <Badge variant="outline">未審查</Badge>;
}

export function CoveragePill({ value }: { value: CoverageLevel }) {
  if (value === "insufficient") return <Badge variant="missing">涵蓋不足</Badge>;
  if (value === "thin") return <Badge variant="warn">法源偏薄</Badge>;
  return <Badge variant="mapped">法源足夠</Badge>;
}
