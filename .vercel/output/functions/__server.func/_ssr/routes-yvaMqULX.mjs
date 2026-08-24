import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as Button, r as HostNotice, t as AppHeader } from "./app-header-BHhNK3Ut.mjs";
import { a as ShieldCheck, b as BookOpen, d as Gavel, g as FileCheck2, h as FilePenLine, l as Library, o as Scale, x as ArrowRight } from "../_libs/lucide-react.mjs";
import { a as rehydrateCases, o as useCases, t as DEMO_CASE_ID } from "./store-Cr1V80dz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-yvaMqULX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const navigate = useNavigate();
	const hydrated = useCases((s) => s.hydrated);
	const cases = useCases((s) => s.cases);
	const setHydrated = useCases((s) => s.setHydrated);
	const ensureDemo = useCases((s) => s.ensureDemo);
	const finishDemo = useCases((s) => s.finishDemo);
	const createBlank = useCases((s) => s.createBlank);
	(0, import_react.useEffect)(() => {
		rehydrateCases().then(() => setHydrated());
	}, [setHydrated]);
	function openDemo() {
		const demo = ensureDemo();
		navigate({
			to: "/case/$caseId",
			params: { caseId: demo.id }
		});
	}
	function openFinished() {
		const demo = finishDemo();
		navigate({
			to: "/case/$caseId",
			params: { caseId: demo.id }
		});
	}
	function openBlank() {
		const rec = createBlank("新案件");
		navigate({
			to: "/case/$caseId",
			params: { caseId: rec.id }
		});
	}
	const others = hydrated ? cases.filter((c) => c.id !== DEMO_CASE_ID) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HostNotice, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHeader, { trailing: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "sm",
				onClick: openBlank,
				disabled: !hydrated,
				children: "空白案件"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				onClick: openDemo,
				disabled: !hydrated,
				children: "開啟示範"
			})] }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pt-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.22em] text-muted-foreground",
							children: "流程驗證機 · 非正式入口"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-4 max-w-3xl font-serif text-4xl leading-[1.15] tracking-tight text-ink md:text-6xl",
							children: [
								"每一格，",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"都要對得回原文。"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg",
							children: "從卷宗對照、法源檢索、策略備註到答辯初稿。知識庫沒有的條文會標涵蓋不足，不會裝成已分析。正式系統須資料、服務、模型全在內網。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									onClick: openDemo,
									disabled: !hydrated,
									children: ["從對照表走一遍", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "lg",
									variant: "outline",
									onClick: openFinished,
									disabled: !hydrated,
									children: "查看完整產出"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "lg",
									variant: "outline",
									onClick: openBlank,
									disabled: !hydrated,
									children: "空白案件"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-y border-border bg-card/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-4",
						children: [
							{
								n: "01",
								t: "不捏造",
								d: "摘錄對不上原文或知識庫，就標待確認。"
							},
							{
								n: "02",
								t: "可回溯",
								d: "事實、證據、法源都留得出處與效力。"
							},
							{
								n: "03",
								t: "人來拍板",
								d: "確認留下簽署人與時間。有阻擋提示的列不能一鍵帶過。"
							},
							{
								n: "04",
								t: "初稿待審",
								d: "只寫已確認且法源足夠的列。教學要旨不得引為實務。"
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "bg-background px-5 py-8 md:px-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: item.n
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-serif text-xl",
									children: item.t
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted-foreground",
									children: item.d
								})
							]
						}, item.n))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-5 py-16 md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.22em] text-muted-foreground",
							children: "SKILLS 1–7"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-3xl",
							children: "對齊、檢索、分析、撰稿"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 grid gap-4 md:grid-cols-2",
							children: [
								{
									icon: FileCheck2,
									t: "Skill 1 文件辨識",
									d: "辨識文書類型、案號、法院、當事人與案由。"
								},
								{
									icon: Scale,
									t: "Skill 2 上訴理由拆解",
									d: "拆成個別爭點、攻擊點與相關事實。"
								},
								{
									icon: Gavel,
									t: "Skill 3 原審理由 Mapping",
									d: "找出各上訴理由對應的原審判斷及理由。"
								},
								{
									icon: ShieldCheck,
									t: "Skill 4 主張／證據 Mapping",
									d: "對上我方既有主張與相關證據，建出處。"
								},
								{
									icon: BookOpen,
									t: "Skill 5 法源檢索",
									d: "只從知識庫取法。沒有有效法源就標涵蓋不足，不裝成已分析。"
								},
								{
									icon: Library,
									t: "Skill 6 法律分析",
									d: "爭點強度、策略方向與風險，標示供參考。"
								},
								{
									icon: FilePenLine,
									t: "Skill 7 草稿生成",
									d: "只寫已確認且法源足夠的列。教學要旨與已停止意見不入稿。"
								}
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex gap-4 rounded-xl bg-card p-5 shadow-[var(--shadow-border)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "mt-0.5 size-5 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium",
									children: s.t
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-relaxed text-muted-foreground",
									children: s.d
								})] })]
							}, s.t))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-5 pb-16 md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.22em] text-muted-foreground",
							children: "人機互動"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-3xl",
							children: "上傳、對照、確認、再分析"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
							children: [
								{
									n: "1",
									t: "上傳卷宗",
									d: "請用示範或虛構資料。勿貼真實卷宗。"
								},
								{
									n: "2",
									t: "自動對照",
									d: "Agent + Skills 1–4 出表。"
								},
								{
									n: "3",
									t: "簽署確認",
									d: "阻擋項要知識。確認留下人與時間。"
								},
								{
									n: "4",
									t: "法源分析",
									d: "Skills 5–6。沒檢到就說沒檢到。"
								},
								{
									n: "5",
									t: "初稿待審",
									d: "Skill 7 跳過涵蓋不足的列。"
								}
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl bg-card p-4 shadow-[var(--shadow-border)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-[11px] text-muted-foreground",
										children: s.n
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 font-medium",
										children: s.t
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm leading-relaxed text-muted-foreground",
										children: s.d
									})
								]
							}, s.n))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mx-auto max-w-6xl px-5 pb-16 md:px-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-2xl bg-primary text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-8 p-6 md:grid-cols-2 md:p-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] tracking-[0.22em] text-primary-foreground/60",
									children: "示範卷宗"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-serif text-3xl",
									children: "晨光精密 對 北辰機電"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-primary-foreground/75",
									children: "虛構的買賣價金二審。第五點政府採購法用來示範：知識庫沒有的，就標涵蓋不足，初稿不寫。"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "bg-paper text-ink hover:bg-paper/90",
										onClick: openDemo,
										disabled: !hydrated,
										children: ["從對照表開始", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										className: "border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10",
										onClick: openFinished,
										disabled: !hydrated,
										children: "查看完整產出"
									})]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "grid grid-cols-2 gap-4 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-[11px] tracking-widest text-primary-foreground/50",
										children: "案號"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 font-mono text-xs leading-relaxed",
										children: "114年度上字第372號"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-[11px] tracking-widest text-primary-foreground/50",
										children: "案由"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1",
										children: "給付買賣價金"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-[11px] tracking-widest text-primary-foreground/50",
										children: "爭點"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1",
										children: "契約 · 瑕疵 · 受領 · 違約金 · 採購法"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-[11px] tracking-widest text-primary-foreground/50",
										children: "提示"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1",
										children: "含涵蓋不足示範列"
									})] })
								]
							})]
						})
					})
				}),
				others.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-5 pb-16 md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-2xl",
							children: "本機案件"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "保存在此瀏覽器。請勿貼公務或真實當事人卷宗。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 divide-y divide-border rounded-xl bg-card shadow-[var(--shadow-border)]",
							children: others.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/case/$caseId",
								params: { caseId: c.id },
								className: "flex items-center justify-between gap-3 px-5 py-4 hover:bg-accent/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: c.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										c.rows.length,
										" 個爭點 · ",
										c.documents.length,
										" 份文件"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 text-muted-foreground" })]
							}) }, c.id))
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "border-t border-border px-5 py-10 text-center text-xs text-muted-foreground",
					children: "此為流程驗證機，非正式入口。不得上傳公務、機密或真實當事人卷宗。初稿須律師審閱，不得直接送件。示範案件為虛構。"
				})
			] })
		]
	});
}
//#endregion
export { Home as component };
