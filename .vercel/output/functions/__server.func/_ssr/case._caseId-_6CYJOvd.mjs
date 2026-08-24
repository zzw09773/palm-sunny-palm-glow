import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as formatReviewTime, c as openCaseBlocks, i as bulkConfirmable, l as rowHasOpenBlock, n as assertCanRunLegal, o as gateMessage, s as isActorOk, t as assertCanRunDraft } from "./gate-NBgAVkoM.mjs";
import { n as missingDocAlerts, r as surroundingContext, t as DOC_KIND_LABEL } from "./verify-BSOzmg-n.mjs";
import { c as mergeCoverageAlerts, f as sourceToCitation, i as getKnowledge, s as knowledgeAsDocuments, t as FORCE_LABEL } from "./knowledge-CgCadX7m.mjs";
import { i as cn, n as Button, r as HostNotice, t as AppHeader } from "./app-header-BHhNK3Ut.mjs";
import { S as ArrowLeft, _ as Download, b as BookOpen, c as Play, f as FileUp, i as Trash2, m as FileSearch, n as Undo2, o as Scale, p as FileText, r as TriangleAlert, s as RotateCcw, t as X, u as Info, v as CircleAlert, y as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Route } from "./router-B2-14HSF.mjs";
import { n as Input, t as Badge } from "./badge-DMO-R7ZR.mjs";
import { a as rehydrateCases, i as createDemoCase, n as applyDemoAdvice, o as useCases, r as buildDemoDraft } from "./store-pZUdrObc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/case._caseId-_6CYJOvd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AlertsList({ alerts, compact, actor, onAck }) {
	if (alerts.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "目前沒有缺件、矛盾或法源涵蓋提示。"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: cn("grid gap-2", compact && "md:grid-cols-2"),
		children: alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: cn("flex gap-3 rounded-lg px-3 py-3 text-sm leading-relaxed shadow-[var(--shadow-border)]", a.severity === "block" && !a.ack && a.type !== "coverage" && "bg-gap-fg", a.severity === "block" && (a.ack || a.type === "coverage") && "bg-gap-fg/60", a.severity === "warn" && "bg-pending-fg", a.severity === "info" && "bg-card"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 shrink-0 text-muted-foreground",
				children: a.severity === "block" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4 text-gap" }) : a.severity === "warn" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4 text-pending" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-4" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10px] tracking-[0.14em] text-muted-foreground",
						children: [
							a.type === "missing_doc" ? "缺件" : a.type === "contradiction" ? "矛盾" : a.type === "coverage" ? "法源涵蓋" : "缺口",
							a.severity === "block" && a.type !== "coverage" && !a.ack ? " · 阻擋" : "",
							a.ack ? " · 已知悉" : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5",
						children: a.message
					}),
					a.ack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-[11px] text-muted-foreground",
						children: [
							a.ack.actor,
							" · ",
							formatReviewTime(a.ack.at),
							" · ",
							a.ack.note
						]
					}) : null,
					onAck && openCaseBlocks([a]).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AckRow, {
						actor: actor ?? "",
						onAck: (note) => onAck(a.id, note)
					}) : null
				]
			})]
		}, a.id))
	});
}
function AckRow({ actor, onAck }) {
	const [note, setNote] = (0, import_react.useState)("");
	const ready = actor.trim().length >= 2 && note.trim().length >= 4;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 flex flex-col gap-2 sm:flex-row sm:items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			className: "h-9",
			placeholder: "知悉說明（必填，例如：已調原件／先分析）",
			value: note,
			onChange: (e) => setNote(e.target.value)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			size: "sm",
			disabled: !ready,
			title: !actor.trim() ? "請先填簽署人" : "知悉並放行",
			onClick: () => onAck(note),
			children: "知悉並放行"
		})]
	});
}
function CitationBody({ citation, documents, caption }) {
	const kb = getKnowledge(citation.docId);
	const doc = [...documents, ...knowledgeAsDocuments()].find((d) => d.id === citation.docId);
	const pieces = splitHighlight(doc ? surroundingContext(doc.text, citation.excerpt, 110) : citation.excerpt, citation.excerpt.replace(/\s+/g, " ").trim());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-foreground",
				children: caption
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
				children: [
					kb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-3.5" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: citation.docName }),
					kb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: kb.force === "superseded" ? "missing" : kb.force === "teaching" ? "warn" : "mapped",
						children: FORCE_LABEL[kb.force]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						children: [
							"第 ",
							citation.page,
							" 頁"
						]
					})
				]
			}),
			kb ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] text-muted-foreground",
				children: [
					kb.citation,
					" · 版本 ",
					kb.versionDate,
					" · ",
					kb.versionNote
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "rounded-lg bg-paper px-4 py-3 font-serif text-sm leading-relaxed text-ink shadow-[var(--shadow-border)]",
				children: pieces.map((p, i) => p.hit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", {
					className: "bg-pending/20 text-ink",
					children: p.text
				}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.text }, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-muted-foreground",
				children: kb ? kb.force === "teaching" ? "教學用擬製，不得作為裁判字號或判例引用。" : kb.force === "superseded" ? "此則已停止採用，不得寫進初稿。" : "法源只來自知識庫既有條文。沒有登錄的條號不會出現。" : "摘錄必須能在原文定位。若無法對上，系統會改標「待確認」。"
			})
		]
	});
}
function splitHighlight(context, excerpt) {
	if (!excerpt) return [{
		text: context,
		hit: false
	}];
	const idx = context.indexOf(excerpt);
	if (idx < 0) return [{
		text: context,
		hit: false
	}];
	return [
		{
			text: context.slice(0, idx),
			hit: false
		},
		{
			text: excerpt,
			hit: true
		},
		{
			text: context.slice(idx + excerpt.length),
			hit: false
		}
	].filter((p) => p.text);
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-36 w-full rounded-md border border-input bg-paper px-3 py-2.5 text-sm text-foreground shadow-[var(--shadow-border)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-50", className),
		...props
	});
}
async function extractPdfText(file) {
	const { getDocument, GlobalWorkerOptions } = await import("../_libs/pdfjs-dist.mjs").then((n) => n.t);
	GlobalWorkerOptions.workerSrc = (await import("./pdf.worker.min-C4v1Kq3M.mjs")).default;
	const pdf = await getDocument({ data: await file.arrayBuffer() }).promise;
	const pages = [];
	const max = Math.min(pdf.numPages, 40);
	for (let i = 1; i <= max; i++) {
		const text = (await (await pdf.getPage(i)).getTextContent()).items.map((item) => "str" in item ? item.str : "").join(" ");
		pages.push(`【第 ${i} 頁】\n${text.trim()}`);
	}
	if (pdf.numPages > max) pages.push(`…（僅擷取前 ${max} 頁）`);
	const joined = pages.join("\n\n").replace(/[ \t]+/g, " ").trim();
	if (joined.replace(/【第\s*\d+\s*頁】/g, "").trim().length < 20) throw new Error("這份 PDF 幾乎抽不到文字，可能是掃描件，請改貼文字檔。");
	return joined;
}
var SLOTS = [
	"judgment",
	"appeal",
	"pleading",
	"evidence"
];
function DocumentPanel({ documents, onChange }) {
	function upsert(kind, patch) {
		const existing = documents.find((d) => d.kind === kind);
		if (existing) {
			onChange(documents.map((d) => d.id === existing.id ? {
				...existing,
				...patch
			} : d));
			return;
		}
		onChange([...documents, {
			id: `doc-${kind}`,
			kind,
			name: patch.name ?? DOC_KIND_LABEL[kind],
			text: patch.text ?? ""
		}]);
	}
	function remove(kind) {
		onChange(documents.filter((d) => d.kind !== kind));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "rounded-lg bg-pending-fg px-4 py-3 text-sm leading-relaxed text-pending",
			children: "此預覽不得上傳公務、機密或真實當事人卷宗。請用示範或虛構資料。掃描 PDF 抽不出文字時會明白告知，不會假裝讀過。"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: SLOTS.map((kind) => {
				const doc = documents.find((d) => d.kind === kind);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocSlot, {
					kind,
					doc,
					required: kind === "judgment" || kind === "appeal",
					onText: (text, name) => upsert(kind, {
						text,
						name: name ?? doc?.name
					}),
					onRemove: () => remove(kind)
				}, kind);
			})
		})]
	});
}
function DocSlot({ kind, doc, required, onText, onRemove }) {
	const inputRef = (0, import_react.useRef)(null);
	const filled = Boolean(doc?.text.trim());
	async function onFile(file) {
		if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
			try {
				onText(await extractPdfText(file), file.name);
			} catch (err) {
				onText(`（無法從「${file.name}」抽取文字：${err instanceof Error ? err.message : "請改貼純文字"}）`, file.name);
			}
			return;
		}
		onText(await file.text(), file.name);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("flex flex-col rounded-xl bg-card p-4 shadow-[var(--shadow-border)]", filled && "ring-1 ring-confirm/20"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-3 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.16em] text-muted-foreground",
					children: required ? "必要" : "建議"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-serif text-base",
					children: DOC_KIND_LABEL[kind]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							type: "file",
							accept: ".txt,.md,.text,.pdf,text/plain,application/pdf",
							className: "hidden",
							onChange: (e) => {
								const f = e.target.files?.[0];
								if (f) onFile(f);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: () => inputRef.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "size-3.5" }), "上傳"]
						}),
						filled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "icon",
							variant: "ghost",
							onClick: onRemove,
							"aria-label": "清除",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				value: doc?.text ?? "",
				placeholder: `貼上${DOC_KIND_LABEL[kind]}全文。可加【第 1 頁】標記以便回溯頁碼。請勿貼真實卷宗。`,
				onChange: (e) => onText(e.target.value, doc?.name ?? DOC_KIND_LABEL[kind]),
				className: "min-h-40 font-serif text-[13px] leading-relaxed"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: [filled ? `${doc.text.length.toLocaleString()} 字` : "尚未提供", doc?.name && filled ? ` · ${doc.name}` : ""]
			})
		]
	});
}
function DraftView({ draft }) {
	function copyAll() {
		const text = serializeDraft(draft);
		navigator.clipboard.writeText(text).then(() => toast.success("已複製全文"), () => toast.error("無法複製，請改用下載"));
	}
	function download() {
		const blob = new Blob([serializeDraft(draft)], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${draft.title}.txt`;
		a.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-3xl rounded-xl bg-paper p-6 shadow-[var(--shadow-border)] md:p-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-md bg-pending-fg px-3 py-2 text-xs leading-relaxed text-pending",
				children: draft.disclaimer
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 font-serif text-2xl",
				children: draft.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-4 whitespace-pre-wrap font-serif text-sm leading-relaxed",
				children: draft.caption
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-8 font-serif text-lg",
				children: "答辯聲明"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-2 whitespace-pre-wrap font-serif text-sm leading-relaxed",
				children: draft.statement
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-8 font-serif text-lg",
				children: "答辯理由"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 space-y-6",
				children: draft.sections.map((sec) => {
					const skipped = sec.heading.startsWith("未撰寫");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: cn(skipped && "rounded-lg bg-gap-fg px-4 py-3"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: cn("font-medium", skipped && "text-gap"),
							children: sec.heading
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: cn("mt-2 whitespace-pre-wrap font-serif text-sm leading-relaxed", skipped ? "text-gap" : "text-ink"),
							children: sec.body
						})]
					}, sec.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-8 whitespace-pre-wrap font-serif text-sm leading-relaxed",
				children: draft.closing
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					onClick: copyAll,
					children: "複製全文"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					onClick: download,
					children: "下載文字稿"
				})]
			})
		]
	});
}
function serializeDraft(draft) {
	return [
		"【內部初稿，非送件版本】",
		draft.disclaimer,
		"",
		draft.title,
		"",
		draft.caption,
		"",
		"答辯聲明",
		draft.statement,
		"",
		"答辯理由",
		...draft.sections.flatMap((s) => [
			"",
			s.heading,
			s.body
		]),
		"",
		draft.closing
	].join("\n");
}
function Separator({ className, orientation = "horizontal", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "separator",
		className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className),
		...props
	});
}
var STRENGTH = {
	strong: {
		label: "相對有據",
		variant: "mapped"
	},
	medium: {
		label: "互有攻防",
		variant: "warn"
	},
	weak: {
		label: "較弱",
		variant: "missing"
	},
	unclear: {
		label: "待確認",
		variant: "outline"
	}
};
var COVER = {
	ok: {
		label: "法源足夠",
		variant: "mapped"
	},
	thin: {
		label: "法源偏薄",
		variant: "warn"
	},
	insufficient: {
		label: "涵蓋不足，未完成分析",
		variant: "missing"
	}
};
function AdviceBand({ advice, onCite }) {
	const s = STRENGTH[advice.strength];
	const c = COVER[advice.coverage ?? "ok"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-2 rounded-lg px-3 py-3", advice.coverage === "insufficient" ? "bg-gap-fg" : "bg-muted/50"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] tracking-widest text-muted-foreground",
						children: "AI 建議（供參考）"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: c.variant,
						children: c.label
					}),
					advice.coverage !== "insufficient" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: s.variant,
						children: s.label
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed",
				children: advice.strategy
			}),
			advice.risks.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-0.5 text-xs text-muted-foreground",
				children: advice.risks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["風險：", r] }, r))
			}) : null,
			advice.sources.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5 pt-1",
				children: advice.sources.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: cn("rounded-full px-2.5 py-1 text-[11px] underline-offset-2 hover:underline", src.citeClass === "binding" && "bg-primary/8 text-primary", src.citeClass === "internal" && "bg-card text-muted-foreground shadow-[var(--shadow-border)]", src.citeClass === "teaching" && "bg-pending/10 text-pending", src.citeClass === "do_not_cite" && "bg-gap-fg text-gap"),
					onClick: () => onCite(sourceToCitation(src), src.title),
					children: [src.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-1 opacity-70",
						children: FORCE_LABEL[src.force]
					})]
				}, src.entryId))
			}) : null
		]
	});
}
function CellStatusPill({ status }) {
	const v = {
		mapped: {
			variant: "mapped",
			label: "已對上"
		},
		pending: {
			variant: "pending",
			label: "待確認"
		},
		missing: {
			variant: "missing",
			label: "缺資料"
		},
		partial: {
			variant: "warn",
			label: "部分對上"
		}
	}[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: v.variant,
		children: v.label
	});
}
function ConfidencePill({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: value === "high" ? "mapped" : value === "medium" ? "warn" : "missing",
		children: value === "high" ? "信心高" : value === "medium" ? "信心中" : "信心低"
	});
}
function HumanPill({ status }) {
	if (status === "confirmed") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "mapped",
		children: "已確認"
	});
	if (status === "rejected") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "missing",
		children: "退回"
	});
	if (status === "needs_supplement") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "pending",
		children: "待補件"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		children: "未審查"
	});
}
function CoveragePill({ value }) {
	if (value === "insufficient") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "missing",
		children: "涵蓋不足"
	});
	if (value === "thin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "warn",
		children: "法源偏薄"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "mapped",
		children: "法源足夠"
	});
}
function MappingTable({ record, onCite, onHuman, canSign }) {
	if (record.rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-card px-6 py-16 text-center shadow-[var(--shadow-border)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-serif text-lg",
			children: "還沒有對照表"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted-foreground",
			children: "請先上傳一審判決與上訴理由，再執行分析。"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "hidden overflow-x-auto rounded-xl bg-card shadow-[var(--shadow-border)] lg:block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[1080px] table-fixed border-collapse text-left text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("colgroup", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "w-[16%]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "w-[18%]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "w-[18%]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "w-[18%]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "w-[16%]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { className: "w-[14%]" })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border bg-muted/60 text-[11px] uppercase tracking-[0.14em] text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "爭點"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "上訴理由"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "原審理由"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "我方既有主張"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "相關證據"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-medium",
							children: "審查"
						})
					]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: record.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border align-top last:border-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium leading-snug",
									children: row.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex flex-wrap gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidencePill, { value: row.confidence }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HumanPill, { status: row.human.status }),
										row.advice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoveragePill, { value: row.advice.coverage }) : null,
										rowHasOpenBlock(row.id, record.alerts) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "missing",
											children: "有阻擋"
										}) : null
									]
								}),
								row.human.at ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-[11px] leading-relaxed text-muted-foreground",
									children: [
										row.human.actor,
										" · ",
										formatReviewTime(row.human.at)
									]
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellTd, {
							cell: row.appeal,
							onCite: () => row.appeal.citation && onCite({
								rowId: row.id,
								column: "上訴理由",
								citation: row.appeal.citation,
								caption: row.title
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellTd, {
							cell: row.original,
							onCite: () => row.original.citation && onCite({
								rowId: row.id,
								column: "原審理由",
								citation: row.original.citation,
								caption: row.title
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellTd, {
							cell: row.claim,
							onCite: () => row.claim.citation && onCite({
								rowId: row.id,
								column: "我方既有主張",
								citation: row.claim.citation,
								caption: row.title
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellStatusPill, { status: row.evidenceStatus })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5",
								children: row.evidence.map((ev, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: ev.citation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-left text-xs leading-relaxed text-primary underline-offset-2 hover:underline",
									onClick: () => onCite({
										rowId: row.id,
										column: ev.label,
										citation: ev.citation,
										caption: row.title
									}),
									children: ev.label
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: ev.label
								}) }, i))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowActions, {
								row,
								onHuman,
								canSign
							})
						})
					]
				}), row.advice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
					className: "border-b border-border last:border-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 6,
						className: "px-4 pb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdviceBand, {
							advice: row.advice,
							onCite: (citation, caption) => onCite({
								rowId: row.id,
								column: "法源",
								citation,
								caption
							})
						})
					})
				}) : null] }, row.id)) })
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4 lg:hidden",
		children: record.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-xl bg-card p-4 shadow-[var(--shadow-border)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex flex-wrap items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif text-base",
						children: row.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidencePill, { value: row.confidence }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HumanPill, { status: row.human.status }),
							rowHasOpenBlock(row.id, record.alerts) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "missing",
								children: "有阻擋"
							}) : null,
							row.advice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoveragePill, { value: row.advice.coverage }) : null
						]
					})]
				}),
				row.human.at ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-[11px] text-muted-foreground",
					children: [
						row.human.actor,
						" · ",
						formatReviewTime(row.human.at)
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-3" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileBlock, {
					label: "上訴理由",
					cell: row.appeal,
					onCite: () => row.appeal.citation && onCite({
						rowId: row.id,
						column: "上訴理由",
						citation: row.appeal.citation,
						caption: row.title
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileBlock, {
					label: "原審理由",
					cell: row.original,
					onCite: () => row.original.citation && onCite({
						rowId: row.id,
						column: "原審理由",
						citation: row.original.citation,
						caption: row.title
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileBlock, {
					label: "我方既有主張",
					cell: row.claim,
					onCite: () => row.claim.citation && onCite({
						rowId: row.id,
						column: "我方既有主張",
						citation: row.claim.citation,
						caption: row.title
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-widest text-muted-foreground",
							children: "相關證據"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellStatusPill, { status: row.evidenceStatus })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1",
						children: row.evidence.map((ev, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm",
							children: ev.citation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-left text-primary underline-offset-2 hover:underline",
								onClick: () => onCite({
									rowId: row.id,
									column: ev.label,
									citation: ev.citation,
									caption: row.title
								}),
								children: ev.label
							}) : ev.label
						}, i))
					})]
				}),
				row.gaps.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1 rounded-lg bg-muted/60 px-3 py-2 text-xs text-muted-foreground",
					children: row.gaps.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", g] }, g))
				}) : null,
				row.advice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdviceBand, {
						advice: row.advice,
						onCite: (citation, caption) => onCite({
							rowId: row.id,
							column: "法源",
							citation,
							caption
						})
					})
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowActions, {
						row,
						onHuman,
						canSign
					})
				})
			]
		}, row.id))
	})] });
}
function CellTd({ cell, onCite }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
		className: "px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellStatusPill, { status: cell.status })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[13px] leading-relaxed text-foreground/90",
				children: cell.text || "—"
			}),
			cell.citation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onCite,
				className: "mt-2 inline-flex items-center gap-1 text-[11px] text-primary underline-offset-2 hover:underline",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { className: "size-3" }),
					cell.citation.docName,
					" · p.",
					cell.citation.page
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: "無可回溯原文"
			})
		]
	});
}
function MobileBlock({ label, cell, onCite }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-1.5 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-widest text-muted-foreground",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellStatusPill, { status: cell.status })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed",
				children: cell.text || "—"
			}),
			cell.citation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onCite,
				className: "mt-1.5 text-xs text-primary underline-offset-2 hover:underline",
				children: [
					cell.citation.docName,
					" · 第 ",
					cell.citation.page,
					" 頁"
				]
			}) : null
		]
	});
}
function RowActions({ row, onHuman, canSign }) {
	const btn = (status, label, icon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		type: "button",
		size: "sm",
		variant: row.human.status === status ? "default" : "outline",
		"aria-label": label,
		title: canSign ? label : "請先填簽署人",
		disabled: !canSign && row.human.status !== status,
		className: cn("h-10 min-w-10 px-2.5", row.human.status === status && "pointer-events-none"),
		onClick: () => onHuman(row.id, status),
		children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden sm:inline",
			children: label
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-1.5",
		children: [
			btn("confirmed", "確認", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" })),
			btn("needs_supplement", "補件", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" })),
			btn("rejected", "退回", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-3.5" }))
		]
	});
}
var PIPELINE_STEPS = [
	{
		id: "2-1",
		label: "接收案件與文件",
		group: "agent"
	},
	{
		id: "2-2",
		label: "檢查必要文件",
		group: "agent"
	},
	{
		id: "s1",
		label: "文件辨識",
		group: "skill",
		skill: "Skill 1"
	},
	{
		id: "s2",
		label: "上訴理由拆解",
		group: "skill",
		skill: "Skill 2"
	},
	{
		id: "s3",
		label: "原審理由 Mapping",
		group: "skill",
		skill: "Skill 3"
	},
	{
		id: "s4",
		label: "主張／證據 Mapping",
		group: "skill",
		skill: "Skill 4"
	},
	{
		id: "2-4",
		label: "整合各 Skill 輸出",
		group: "agent"
	},
	{
		id: "2-5",
		label: "缺口／矛盾偵測",
		group: "agent"
	},
	{
		id: "2-6",
		label: "送交人工審查",
		group: "gate"
	},
	{
		id: "s5",
		label: "法源檢索",
		group: "skill",
		skill: "Skill 5"
	},
	{
		id: "s6",
		label: "法律分析",
		group: "skill",
		skill: "Skill 6"
	},
	{
		id: "2-7",
		label: "確認後繼續",
		group: "gate"
	},
	{
		id: "s7",
		label: "草稿生成",
		group: "skill",
		skill: "Skill 7"
	}
];
var MAPPING_STEPS = PIPELINE_STEPS.filter((s) => [
	"2-1",
	"2-2",
	"s1",
	"s2",
	"s3",
	"s4",
	"2-4",
	"2-5",
	"2-6"
].includes(s.id));
var LEGAL_STEPS = PIPELINE_STEPS.filter((s) => [
	"s5",
	"s6",
	"2-7"
].includes(s.id));
var DRAFT_STEPS = PIPELINE_STEPS.filter((s) => s.id === "s7");
function PipelineBoard({ status, currentStep }) {
	const currentIdx = PIPELINE_STEPS.findIndex((s) => s.id === currentStep);
	const reached = currentIdx >= 0 ? currentIdx : -1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "grid gap-2 sm:grid-cols-2 xl:grid-cols-3",
		children: PIPELINE_STEPS.map((step, i) => {
			const done = reached > i || status === "complete" && reached === i;
			const active = status === "running" && reached === i;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: cn("rounded-lg border px-3 py-3 transition-colors", active && "border-primary bg-primary text-primary-foreground", done && !active && "border-confirm/30 bg-confirm/8", !done && !active && "border-border bg-card"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: cn("text-[10px] tracking-[0.16em]", active ? "text-primary-foreground/70" : "text-muted-foreground"),
					children: [step.group === "skill" ? step.skill : step.group === "gate" ? "HUMAN GATE" : "AGENT", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 tabular-nums",
						children: step.id
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm font-medium",
					children: step.label
				})]
			}, step.id);
		})
	});
}
var Sheet = Dialog;
function SheetContent({ className, children, side = "right", title, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40 data-[state=open]:animate-in data-[state=closed]:animate-out" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: cn("fixed z-50 flex flex-col bg-card shadow-[var(--shadow-border-hover)]", side === "right" && "inset-y-0 right-0 h-full w-full max-w-md border-l border-border", side === "left" && "inset-y-0 left-0 h-full w-full max-w-md border-r border-border", side === "bottom" && "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl border-t border-border", className),
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 border-b border-border px-5 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "truncate font-serif text-base",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "truncate text-xs text-muted-foreground",
					children: "可回溯的原文或知識庫條文"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
				className: "inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "關閉"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-0 flex-1 overflow-y-auto",
			children
		})]
	})] });
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var analyzeCase = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("3d2fed9e7e1d7f545904939d5e793cbddac8b5c7245b840ef81e38082c1ecc67"));
var generateDraft = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("2c00ba9ac22270c18e18781201febbf4a0d1219a77ef6fc8bda8cdd48b26ab8b"));
var analyzeLegal = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("69018df79fc5b4e31af2bbea59d0d7c47389d0c350b9d2beeb0122738af98160"));
function CaseWorkspace() {
	const { caseId } = Route.useParams();
	const hydrated = useCases((s) => s.hydrated);
	const setHydrated = useCases((s) => s.setHydrated);
	const record = useCases((s) => s.cases.find((c) => c.id === caseId));
	const ensureDemo = useCases((s) => s.ensureDemo);
	const patch = useCases((s) => s.patch);
	const updateDocuments = useCases((s) => s.updateDocuments);
	const setRowHuman = useCases((s) => s.setRowHuman);
	const confirmClearRows = useCases((s) => s.confirmClearRows);
	const ackCaseAlert = useCases((s) => s.ackAlert);
	const signer = useCases((s) => s.signer);
	const setSigner = useCases((s) => s.setSigner);
	const [tab, setTab] = (0, import_react.useState)("table");
	const [cite, setCite] = (0, import_react.useState)(null);
	const rec = record;
	const openedId = rec?.id;
	(0, import_react.useEffect)(() => {
		if (record?.phase === "drafted" && record.draft) setTab("draft");
		else if (record) setTab("table");
	}, [openedId]);
	(0, import_react.useEffect)(() => {
		rehydrateCases().then(() => setHydrated());
	}, [setHydrated]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		if (caseId === "demo-chen-guang-218" && !record) ensureDemo();
	}, [
		hydrated,
		caseId,
		record,
		ensureDemo
	]);
	const review = (0, import_react.useMemo)(() => {
		if (!rec) return {
			total: 0,
			confirmed: 0,
			pending: 0,
			advised: 0
		};
		return {
			total: rec.rows.length,
			confirmed: rec.rows.filter((r) => r.human.status === "confirmed").length,
			pending: rec.rows.filter((r) => r.human.status !== "confirmed").length,
			advised: rec.rows.filter((r) => r.advice).length
		};
	}, [rec]);
	if (!hydrated || caseId === "demo-chen-guang-218" && !record) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh items-center justify-center text-sm text-muted-foreground",
		children: "載入卷宗…"
	});
	if (!rec) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-serif text-xl",
			children: "找不到這個案件"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				children: "回到首頁"
			})
		})]
	});
	const running = rec.pipelineStatus === "running";
	const blocks = openCaseBlocks(rec.alerts);
	const confirmable = bulkConfirmable(rec.rows, rec.alerts);
	const signerOk = isActorOk(signer);
	const next = nextAction(review, rec.phase, Boolean(rec.draft), blocks.length, signerOk);
	async function runSteps(steps, delay) {
		if (!rec) return;
		for (const step of steps) {
			patch(rec.id, {
				pipelineStatus: "running",
				pipelineStep: step.id
			});
			await wait(delay);
		}
	}
	async function runMapping() {
		if (!rec) return;
		const blocking = missingDocAlerts(rec.documents).filter((a) => a.severity === "block");
		if (blocking.length) {
			toast.error(blocking[0]?.message ?? "必要文件不足");
			setTab("docs");
			return;
		}
		patch(rec.id, {
			pipelineStatus: "running",
			pipelineStep: "2-1",
			pipelineError: void 0,
			draft: null
		});
		setTab("flow");
		if (rec.isDemo) {
			await runSteps(MAPPING_STEPS, 280);
			const fresh = createDemoCase();
			patch(rec.id, {
				meta: fresh.meta,
				rows: fresh.rows,
				alerts: fresh.alerts,
				documents: rec.documents.length ? rec.documents : fresh.documents,
				pipelineStatus: "complete",
				pipelineStep: "2-6",
				phase: "mapped",
				draft: null
			});
			setTab("table");
			toast.success("對照表已備妥。請逐列確認後，再做法源分析。");
			return;
		}
		await runSteps(MAPPING_STEPS.slice(0, 4), 160);
		const result = await analyzeCase({ data: { documents: rec.documents } });
		if (!result.ok) {
			patch(rec.id, {
				pipelineStatus: "error",
				pipelineError: result.error,
				pipelineStep: ""
			});
			toast.error(result.error);
			return;
		}
		await runSteps(MAPPING_STEPS.slice(4), 140);
		patch(rec.id, {
			meta: result.result.meta,
			rows: result.result.rows,
			alerts: result.result.alerts,
			pipelineStatus: "complete",
			pipelineStep: "2-6",
			phase: "mapped",
			draft: null
		});
		setTab("table");
		toast.success("對照表已產出。摘錄已核對原文，請人工審查。");
	}
	async function runLegal() {
		if (!rec) return;
		const gateFail = assertCanRunLegal(rec.rows, rec.alerts);
		if (gateFail) {
			toast.error(gateMessage(gateFail, "legal"));
			setTab("gate");
			return;
		}
		patch(rec.id, {
			pipelineStatus: "running",
			pipelineStep: "s5",
			pipelineError: void 0
		});
		setTab("flow");
		if (rec.isDemo) {
			await runSteps(LEGAL_STEPS, 360);
			const rows = applyDemoAdvice(rec.rows);
			patch(rec.id, {
				rows,
				alerts: mergeCoverageAlerts(rec.alerts, rows),
				pipelineStatus: "complete",
				pipelineStep: "2-7",
				phase: "analyzed"
			});
			setTab("table");
			toast.success("法源已掛上。涵蓋不足的列不會寫進初稿。");
			return;
		}
		await runSteps(LEGAL_STEPS.slice(0, 1), 200);
		const result = await analyzeLegal({ data: {
			rows: rec.rows.map((r) => ({
				id: r.id,
				title: r.title,
				appeal: r.appeal.text,
				original: r.original.text,
				claim: r.claim.text,
				gaps: r.gaps,
				confirmed: r.human.status === "confirmed",
				actor: r.human.actor,
				at: r.human.at
			})),
			alerts: rec.alerts
		} });
		if (!result.ok) {
			patch(rec.id, {
				pipelineStatus: "error",
				pipelineError: result.error,
				pipelineStep: "s5"
			});
			toast.error(result.error);
			return;
		}
		await runSteps(LEGAL_STEPS.slice(1), 180);
		const rows = rec.rows.map((r) => ({
			...r,
			advice: result.adviceById[r.id] ?? r.advice
		}));
		patch(rec.id, {
			rows,
			alerts: mergeCoverageAlerts(rec.alerts, rows),
			pipelineStatus: "complete",
			pipelineStep: "2-7",
			phase: "analyzed"
		});
		setTab("table");
		toast.success("法源均來自知識庫。涵蓋不足的列已標示，不會裝成已分析。");
	}
	async function runDraft() {
		if (!rec) return;
		const gateFail = assertCanRunDraft(rec.rows, rec.alerts);
		if (gateFail) {
			toast.error(gateMessage(gateFail, "draft"));
			setTab("gate");
			return;
		}
		patch(rec.id, {
			pipelineStatus: "running",
			pipelineStep: "s7",
			pipelineError: void 0
		});
		setTab("flow");
		if (rec.isDemo) {
			await runSteps(DRAFT_STEPS, 500);
			patch(rec.id, {
				draft: buildDemoDraft(rec.meta, rec.rows),
				pipelineStatus: "complete",
				pipelineStep: "s7",
				phase: "drafted"
			});
			setTab("draft");
			toast.success("初稿已產出。這不是送件版本。");
			return;
		}
		const result = await generateDraft({ data: {
			meta: rec.meta,
			rows: rec.rows,
			alerts: rec.alerts
		} });
		if (!result.ok) {
			patch(rec.id, {
				pipelineStatus: "error",
				pipelineError: result.error,
				pipelineStep: "s7"
			});
			toast.error(result.error);
			return;
		}
		patch(rec.id, {
			draft: result.draft,
			pipelineStatus: "complete",
			pipelineStep: "s7",
			phase: "drafted"
		});
		setTab("draft");
		toast.success("初稿已產出。請律師審閱。");
	}
	function onPrimary() {
		if (next.id === "map") runMapping();
		else if (next.id === "legal") runLegal();
		else if (next.id === "draft") runDraft();
	}
	function onHuman(rowId, status) {
		if (!rec) return;
		if (!isActorOk(signer)) {
			toast.error("請先填簽署人，確認才會留下紀錄。");
			return;
		}
		if (!setRowHuman(rec.id, rowId, status, signer)) toast.error("請先填簽署人。");
	}
	function confirmClear() {
		if (!rec) return;
		if (!isActorOk(signer)) {
			toast.error("請先填簽署人。");
			return;
		}
		const { confirmed, skipped } = confirmClearRows(rec.id, signer);
		if (confirmed === 0 && skipped === 0) {
			toast.error("沒有可一鍵確認的列。有阻擋提示的列必須先知悉或逐列處理。");
			return;
		}
		toast.success(skipped ? `已確認 ${confirmed} 列。另有 ${skipped} 列因阻擋提示未一鍵確認。` : `已確認 ${confirmed} 列。`);
	}
	function onAck(alertId, note) {
		if (!rec) return;
		if (!ackCaseAlert(rec.id, alertId, signer, note)) {
			toast.error("請先填簽署人，並寫至少四字說明。");
			return;
		}
		toast.success("阻擋項已知悉，留下簽署紀錄。");
	}
	function exportJson() {
		if (!rec) return;
		const blob = new Blob([JSON.stringify(rec, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${rec.title}-卷宗.json`;
		a.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HostNotice, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHeader, {
				compact: true,
				trailing: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: exportJson,
						disabled: !rec.rows.length,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "匯出"
						})]
					}),
					rec.rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => void runMapping(),
						disabled: running,
						className: "hidden sm:inline-flex",
						children: "重新對照"
					}) : null,
					confirmable.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: confirmClear,
						disabled: running || !signerOk,
						children: "確認無阻擋列"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: onPrimary,
						disabled: running || next.id === "wait",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-3.5" }), running ? "處理中" : next.label]
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border bg-card/70",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 md:flex-row md:items-end md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3" }), "全部案件"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 font-serif text-2xl leading-tight",
							children: rec.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground",
							children: [
								rec.meta.caseNo || "案號未辨識",
								rec.meta.cause ? ` · ${rec.meta.cause}` : "",
								rec.isDemo ? " · 虛構示範卷宗" : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhaseStrip, { phase: rec.phase })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "tracking-widest",
								children: "上訴人"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: rec.meta.appellant || "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "tracking-widest",
								children: "被上訴人"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-foreground",
								children: rec.meta.appellee || "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "tracking-widest",
								children: "審查"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "tabular-nums text-foreground",
								children: [
									review.confirmed,
									"/",
									review.total,
									" 已確認"
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "tracking-widest",
									children: "本機簽署人"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										className: "h-9 w-44",
										placeholder: "姓名或職章",
										value: signer,
										onChange: (e) => setSigner(e.target.value),
										"aria-label": "本機簽署人"
									})
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4",
					children: [
						{
							id: "table",
							label: "對照表"
						},
						{
							id: "docs",
							label: "文件"
						},
						{
							id: "flow",
							label: "流程"
						},
						{
							id: "draft",
							label: "初稿"
						},
						{
							id: "gate",
							label: "管控"
						}
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTab(t.id),
						className: cn("relative h-11 shrink-0 px-3 text-sm", tab === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"),
						children: [
							t.label,
							t.id === "gate" && rec.alerts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1.5 inline-flex min-w-5 justify-center rounded-full bg-pending/15 px-1.5 text-[10px] tabular-nums text-pending",
								children: rec.alerts.length
							}) : null,
							tab === t.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-2 -bottom-px h-px bg-primary" }) : null
						]
					}, t.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-6",
				children: [
					next.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 rounded-lg bg-card px-4 py-3 text-sm leading-relaxed shadow-[var(--shadow-border)]",
						children: next.hint
					}) : null,
					tab === "table" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							rec.alerts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-wrap gap-2",
								children: rec.alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: cn("max-w-full rounded-full px-3 py-1.5 text-xs leading-relaxed md:max-w-[34rem]", a.severity === "block" && "bg-gap-fg text-gap", a.severity === "warn" && "bg-pending-fg text-pending", a.severity === "info" && "bg-card text-muted-foreground shadow-[var(--shadow-border)]"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mr-1.5 font-medium",
										children: a.type === "missing_doc" ? "缺件" : a.type === "contradiction" ? "矛盾" : a.type === "coverage" ? "涵蓋" : "缺口"
									}), a.message]
								}, a.id))
							}) : null,
							review.advised > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaseSources, {
								record: rec,
								onCite: setCite
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MappingTable, {
								record: rec,
								onCite: setCite,
								onHuman,
								canSign: signerOk
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-1 text-[11px] leading-relaxed text-muted-foreground",
								children: "點出處回到原文或知識庫條文。涵蓋不足的列、未確認的列都不會寫進答辯初稿。"
							})
						]
					}) : null,
					tab === "docs" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentPanel, {
						documents: rec.documents,
						onChange: (docs) => updateDocuments(rec.id, docs)
					}) : null,
					tab === "flow" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PipelineBoard, {
								status: rec.pipelineStatus,
								currentStep: rec.pipelineStep
							}),
							rec.pipelineError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-lg bg-gap-fg px-4 py-3 text-sm text-gap",
								children: rec.pipelineError
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-2xl text-sm leading-relaxed text-muted-foreground",
								children: "Agent 依階段推進：對照（Skill 1–4）→ 人工審查 → 法源與策略（5–6）→ 再確認 → 初稿（7）。重大判斷不會自動跳過 Human Gate。"
							})
						]
					}) : null,
					tab === "draft" ? rec.draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraftView, { draft: rec.draft }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-card px-6 py-16 text-center shadow-[var(--shadow-border)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-lg",
								children: "還沒有答辯初稿"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground",
								children: "先確認對照表，再做法源分析，最後才生成初稿。未確認列不會寫進去。"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-6",
								onClick: onPrimary,
								disabled: running || next.id === "wait",
								children: next.label
							})
						]
					}) : null,
					tab === "gate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-xl bg-card p-5 shadow-[var(--shadow-border)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "flex items-center gap-2 font-serif text-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-4" }), "管控原則"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "mt-4 space-y-3 text-sm leading-relaxed",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1. 不得捏造資料；資料不足標示「待確認」。" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "2. 所有事實、證據、法源均須可追溯來源。法源只來自知識庫。" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "3. 知識庫沒有的條文必須標「涵蓋不足」，不得裝成已分析。" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4. 確認必須留下簽署人與時間。有阻擋提示的列不能一鍵帶過。" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "5. 未知悉的阻擋項不能做法源分析或撰稿。涵蓋不足只擋該列。" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "6. 教學要旨與已停止採用之內部意見不得寫進初稿。" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-xl bg-card p-5 shadow-[var(--shadow-border)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-serif text-lg",
										children: "人工審查進度"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 font-serif text-4xl tabular-nums",
										children: [review.confirmed, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-lg text-muted-foreground",
											children: [" / ", review.total]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: next.hint
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertsList, {
											alerts: rec.alerts,
											actor: signer,
											onAck
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-xl bg-card p-5 shadow-[var(--shadow-border)] md:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-serif text-lg",
										children: "簽署紀錄"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: "本機簽署人不是帳號。正式系統應接內網身分。"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 divide-y divide-border text-sm",
										children: rec.rows.filter((r) => r.human.at).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "py-3 text-muted-foreground",
											children: "還沒有確認紀錄。"
										}) : rec.rows.filter((r) => r.human.at).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex flex-wrap justify-between gap-2 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [r.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-2 text-xs text-muted-foreground",
												children: r.human.status === "confirmed" ? "確認" : r.human.status === "rejected" ? "退回" : "補件"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted-foreground",
												children: [
													r.human.actor,
													" · ",
													formatReviewTime(r.human.at)
												]
											})]
										}, r.id))
									})
								]
							})
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: Boolean(cite),
				onOpenChange: (o) => !o && setCite(null),
				children: cite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
					title: `${cite.column} · 原文`,
					side: "right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-5 p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitationBody, {
							citation: cite.citation,
							documents: rec.documents,
							caption: cite.caption
						})
					})
				}) : null
			})
		]
	});
}
function PhaseStrip({ phase }) {
	const current = phase === "drafted" ? 3 : phase === "analyzed" ? 2 : phase === "mapped" ? 1 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "mt-3 flex flex-wrap gap-2 text-[11px] tracking-widest",
		children: [
			"對照",
			"審查",
			"法源",
			"初稿"
		].map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: cn("rounded-full px-2.5 py-1", i === current && "bg-primary text-primary-foreground", i < current && "bg-confirm/10 text-confirm", i > current && "bg-muted text-muted-foreground"),
			children: label
		}, label))
	});
}
function CaseSources({ record, onCite }) {
	const seen = /* @__PURE__ */ new Set();
	const sources = record.rows.flatMap((r) => r.advice?.sources ?? []).filter((s) => {
		if (seen.has(s.entryId)) return false;
		seen.add(s.entryId);
		return true;
	});
	if (sources.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl bg-card p-4 shadow-[var(--shadow-border)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "本案已引用法源"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[11px] text-muted-foreground",
				children: "每則都帶效力。現行有效與內部仍採用可點核對。教學用不得引為實務。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-wrap gap-2",
				children: sources.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: cn("rounded-full px-3 py-1.5 text-xs", s.citeClass === "binding" && "bg-primary/8 text-primary", s.citeClass === "internal" && "bg-muted text-muted-foreground", s.citeClass === "teaching" && "bg-pending/10 text-pending", s.citeClass === "do_not_cite" && "bg-gap-fg text-gap"),
					onClick: () => onCite({
						rowId: "",
						column: "法源",
						citation: {
							docId: s.entryId,
							docName: s.title,
							page: 1,
							excerpt: s.excerpt
						},
						caption: `${s.title}（${FORCE_LABEL[s.force]}）`
					}),
					children: [s.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-1 opacity-70",
						children: FORCE_LABEL[s.force]
					})]
				}) }, s.entryId))
			})
		]
	});
}
function nextAction(review, phase, hasDraft, blockCount, signerOk) {
	if (review.total === 0) return {
		id: "map",
		label: "開始分析",
		hint: "請先備妥一審判決與上訴理由。"
	};
	if (blockCount > 0) return {
		id: "wait",
		label: "待知悉阻擋項",
		hint: `有 ${blockCount} 則阻擋提示尚未知悉。請到「管控」以簽署人留下說明後，才能做法源分析。`
	};
	if (!signerOk) return {
		id: "wait",
		label: "待填簽署人",
		hint: "確認、退回、補件都會留下簽署人與時間。請先在案件頁填寫本機簽署人。"
	};
	if (review.confirmed === 0) return {
		id: "wait",
		label: "待確認後繼續",
		hint: "對照表已產出。請逐列確認，或確認無阻擋列。有阻擋提示的列不能一鍵帶過。"
	};
	if (review.advised === 0) return {
		id: "legal",
		label: "法源與策略分析",
		hint: `已確認 ${review.confirmed} 列。下一步是 Skill 5 法源檢索與 Skill 6 策略建議（供參考）。`
	};
	if (!hasDraft) return {
		id: "draft",
		label: "生成答辯初稿",
		hint: "分析已掛上。涵蓋不足的列不會寫進初稿。教學要旨不得作為實務引用。"
	};
	return {
		id: "draft",
		label: "重新生成初稿",
		hint: phase === "drafted" ? "初稿已在「初稿」頁。可依最新確認列重新生成。" : ""
	};
}
function wait(ms) {
	return new Promise((r) => setTimeout(r, ms));
}
//#endregion
export { CaseWorkspace as component };
