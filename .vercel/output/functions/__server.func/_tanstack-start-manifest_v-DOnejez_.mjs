//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-DOnejez_.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/workspace/src/routes/__root.tsx",
		children: [
			"/",
			"/knowledge",
			"/case/$caseId"
		],
		preloads: ["/assets/index-BFWLwNJy.js", "/assets/dist-Dlxn0aAC.js"],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-BFWLwNJy.js"
		} }]
	},
	"/": {
		filePath: "/workspace/src/routes/index.tsx",
		children: void 0,
		preloads: [
			"/assets/routes-Drg8UD9a.js",
			"/assets/store-3j9W_xW9.js",
			"/assets/knowledge-Rt2XtWIj.js"
		]
	},
	"/knowledge": {
		filePath: "/workspace/src/routes/knowledge.tsx",
		children: void 0,
		preloads: [
			"/assets/knowledge-DtylT73d.js",
			"/assets/knowledge-Rt2XtWIj.js",
			"/assets/badge-CZ1vU7ov.js"
		]
	},
	"/case/$caseId": {
		filePath: "/workspace/src/routes/case.$caseId.tsx",
		children: void 0,
		preloads: [
			"/assets/case._caseId-D5IDp5fc.js",
			"/assets/store-3j9W_xW9.js",
			"/assets/knowledge-Rt2XtWIj.js",
			"/assets/badge-CZ1vU7ov.js"
		]
	}
} });
//#endregion
export { tsrStartManifest };
