module.exports = [
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/lib/shared.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "appName",
    ()=>appName,
    "docsContentRoute",
    ()=>docsContentRoute,
    "docsImageRoute",
    ()=>docsImageRoute,
    "docsRoute",
    ()=>docsRoute,
    "gitConfig",
    ()=>gitConfig
]);
const appName = 'My App';
const docsRoute = '/docs';
const docsImageRoute = '/og/docs';
const docsContentRoute = '/llms.mdx/docs';
const gitConfig = {
    user: 'fuma-nama',
    repo: 'fumadocs',
    branch: 'main'
};
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/lib/i18n.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "i18n",
    ()=>i18n
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$core$2f$dist$2f$i18n$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-core/dist/i18n/index.js [app-rsc] (ecmascript)");
;
const i18n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$core$2f$dist$2f$i18n$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["defineI18n"])({
    defaultLanguage: 'es',
    languages: [
        'es',
        'en'
    ]
});
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/lib/layout.shared.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "baseOptions",
    ()=>baseOptions,
    "i18nUI",
    ()=>i18nUI
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/lib/shared.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$i18n$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/i18n.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/lib/i18n.ts [app-rsc] (ecmascript)");
;
;
;
const i18nUI = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$i18n$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["defineI18nUI"])(__TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["i18n"], {
    en: {
        displayName: 'English'
    },
    es: {
        displayName: 'Español'
    }
});
function baseOptions(locale = 'es') {
    void locale;
    return {
        nav: {
            // JSX supported
            title: __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["appName"]
        },
        githubUrl: `https://github.com/${__TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gitConfig"].user}/${__TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$shared$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gitConfig"].repo}`
    };
}
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/app/[lang]/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$provider$2f$next$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$layout$2e$shared$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/lib/layout.shared.tsx [app-rsc] (ecmascript)");
;
;
;
async function RootLayout({ params, children }) {
    const lang = (await params).lang;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$provider$2f$next$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RootProvider"], {
        i18n: __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$src$2f$lib$2f$layout$2e$shared$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["i18nUI"].provider(lang),
        theme: {
            defaultTheme: 'system',
            enableSystem: true
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/app/[lang]/layout.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/app/[lang]/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/src/app/[lang]/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RootProvider",
    ()=>RootProvider
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const RootProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call RootProvider() from the server but RootProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js <module evaluation>", "RootProvider");
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RootProvider",
    ()=>RootProvider
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const RootProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call RootProvider() from the server but RootProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js", "RootProvider");
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$provider$2f$next$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$provider$2f$next$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/provider/next.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$provider$2f$next$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "I18nLabel",
    ()=>I18nLabel,
    "I18nProvider",
    ()=>I18nProvider,
    "defaultTranslations",
    ()=>defaultTranslations,
    "useI18n",
    ()=>useI18n
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const I18nLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call I18nLabel() from the server but I18nLabel is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js <module evaluation>", "I18nLabel");
const I18nProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call I18nProvider() from the server but I18nProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js <module evaluation>", "I18nProvider");
const defaultTranslations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call defaultTranslations() from the server but defaultTranslations is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js <module evaluation>", "defaultTranslations");
const useI18n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useI18n() from the server but useI18n is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js <module evaluation>", "useI18n");
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "I18nLabel",
    ()=>I18nLabel,
    "I18nProvider",
    ()=>I18nProvider,
    "defaultTranslations",
    ()=>defaultTranslations,
    "useI18n",
    ()=>useI18n
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const I18nLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call I18nLabel() from the server but I18nLabel is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js", "I18nLabel");
const I18nProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call I18nProvider() from the server but I18nProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js", "I18nProvider");
const defaultTranslations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call defaultTranslations() from the server but defaultTranslations is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js", "defaultTranslations");
const useI18n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useI18n() from the server but useI18n is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js", "useI18n");
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$contexts$2f$i18n$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$contexts$2f$i18n$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$contexts$2f$i18n$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/i18n.js [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "defineI18nUI",
    ()=>defineI18nUI
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Library$2f$Mobile__Documents$2f$com$7e$apple$7e$CloudDocs$2f$fumadocs$2d$test$2f$node_modules$2f$fumadocs$2d$ui$2f$dist$2f$contexts$2f$i18n$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-ui/dist/contexts/i18n.js [app-rsc] (ecmascript)");
;
//#region src/i18n.tsx
function defineI18nUI(config, options = {}) {
    const translations = "translations" in options ? options.translations : options;
    return {
        ...config,
        provider (locale = config.defaultLanguage) {
            return {
                locale,
                translations: translations[locale],
                locales: config.languages.map((locale)=>({
                        locale,
                        name: translations[locale]?.displayName ?? locale
                    }))
            };
        }
    };
}
;
}),
"[project]/Library/Mobile Documents/com~apple~CloudDocs/fumadocs-test/node_modules/fumadocs-core/dist/i18n/index.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "defineI18n",
    ()=>defineI18n
]);
//#region src/i18n/index.ts
function defineI18n(config) {
    return config;
}
;
}),
];

//# sourceMappingURL=Library_Mobile%20Documents_com~apple~CloudDocs_fumadocs-test_0s35twj._.js.map