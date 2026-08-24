import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as LEGAL_KB, t as FORCE_LABEL, u as retrieveLegal } from "./knowledge-CgCadX7m.mjs";
import { i as cn, n as Button, r as HostNotice, t as AppHeader } from "./button-Bw3-y1kF.mjs";
import { t as Badge } from "./badge-Bb6grNmF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/knowledge-CIg7deCD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("flex h-11 w-full rounded-md border border-input bg-paper px-3 text-sm text-foreground shadow-[var(--shadow-border)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-50", className),
		...props
	});
}
var KIND_FILTERS = [
	{
		id: "all",
		label: "全部"
	},
	{
		id: "statute",
		label: "法規"
	},
	{
		id: "precedent",
		label: "教學要旨"
	},
	{
		id: "internal",
		label: "內部意見"
	}
];
var FORCE_FILTERS = [
	{
		id: "all",
		label: "全部效力"
	},
	{
		id: "live",
		label: "仍有效"
	},
	{
		id: "teaching",
		label: "教學"
	},
	{
		id: "superseded",
		label: "已停止"
	}
];
function matchesForce(e, f) {
	if (f === "all") return true;
	if (f === "live") return e.force === "in_force" || e.force === "internal_current";
	return e.force === f;
}
function forceBadge(force) {
	if (force === "superseded") return "missing";
	if (force === "teaching") return "warn";
	if (force === "internal_current") return "info";
	return "mapped";
}
function KnowledgePage() {
	const [q, setQ] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("all");
	const [force, setForce] = (0, import_react.useState)("all");
	const [active, setActive] = (0, import_react.useState)(LEGAL_KB[0] ?? null);
	const list = (0, import_react.useMemo)(() => {
		return (q.trim() ? retrieveLegal(q, 40) : LEGAL_KB).filter((e) => (kind === "all" || e.kind === kind) && matchesForce(e, force));
	}, [
		q,
		kind,
		force
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HostNotice, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[320px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-[0.22em] text-muted-foreground",
						children: "區塊 7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 font-serif text-3xl",
						children: "法律知識庫"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted-foreground",
						children: "Skill 5 只從這裡取法源。沒有的條文標涵蓋不足。教學要旨不是真實案號；已停止採用的內部意見（如 OP-04）不得寫進初稿。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "mt-4",
						placeholder: "搜尋條文、爭點或關鍵字",
						value: q,
						onChange: (e) => setQ(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-1.5",
						children: KIND_FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: kind === f.id ? "default" : "outline",
							onClick: () => setKind(f.id),
							children: f.label
						}, f.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-1.5",
						children: FORCE_FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: force === f.id ? "default" : "outline",
							onClick: () => setForce(f.id),
							children: f.label
						}, f.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 max-h-[60vh] space-y-1 overflow-y-auto",
						children: list.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActive(e),
							className: cn("w-full rounded-lg px-3 py-2.5 text-left text-sm hover:bg-accent", active?.id === e.id && "bg-primary text-primary-foreground hover:bg-primary"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-[10px] tracking-widest opacity-70",
								children: [
									e.kind === "statute" ? "法規" : e.kind === "precedent" ? "要旨" : "內部",
									" · ",
									FORCE_LABEL[e.force]
								]
							}), e.title]
						}) }, e.id))
					})
				] }), active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-xl bg-paper p-6 shadow-[var(--shadow-border)] md:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: active.citation
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: forceBadge(active.force),
								children: FORCE_LABEL[active.force]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-2xl",
							children: active.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[11px] leading-relaxed text-muted-foreground",
							children: [
								"版本 ",
								active.versionDate,
								" · ",
								active.versionNote
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 font-serif text-base leading-relaxed",
							children: active.text
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 flex flex-wrap gap-1.5",
							children: active.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground",
								children: t
							}, t))
						}),
						active.force === "teaching" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-xs leading-relaxed text-pending",
							children: "教學用擬製，不得作為裁判字號或判例引用。"
						}) : null,
						active.force === "superseded" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-xs leading-relaxed text-gap",
							children: "此則已停止採用，Skill 7 不會寫進初稿。"
						}) : null
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "沒有符合的條目。"
				})]
			})
		]
	});
}
//#endregion
export { KnowledgePage as component };
