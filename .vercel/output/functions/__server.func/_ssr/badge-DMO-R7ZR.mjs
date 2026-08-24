import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { i as cn } from "./app-header-BHhNK3Ut.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/badge-DMO-R7ZR.js
var import_jsx_runtime = require_jsx_runtime();
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("flex h-11 w-full rounded-md border border-input bg-paper px-3 text-sm text-foreground shadow-[var(--shadow-border)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-50", className),
		...props
	});
}
var badgeVariants = cva("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium tracking-wide", {
	variants: { variant: {
		default: "bg-primary text-primary-foreground",
		muted: "bg-muted text-muted-foreground",
		outline: "border border-border text-muted-foreground",
		mapped: "bg-confirm/12 text-confirm",
		pending: "bg-pending/12 text-pending",
		missing: "bg-gap/12 text-gap",
		warn: "bg-pending/12 text-pending",
		block: "bg-gap/12 text-gap",
		info: "bg-primary/8 text-primary"
	} },
	defaultVariants: { variant: "muted" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn(badgeVariants({
			variant,
			className
		})),
		...props
	});
}
//#endregion
export { Input as n, Badge as t };
