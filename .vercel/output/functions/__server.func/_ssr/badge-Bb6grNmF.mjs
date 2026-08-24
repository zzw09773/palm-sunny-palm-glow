import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { i as cn } from "./button-Bw3-y1kF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/badge-Bb6grNmF.js
var import_jsx_runtime = require_jsx_runtime();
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
export { Badge as t };
