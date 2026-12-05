module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/menu/[id]/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/menuStore.js [app-route] (ecmascript)");
;
;
async function GET(_request, { params }) {
    const { id } = await params;
    const menu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaMenu"])().find((item)=>item.id === Number(id));
    if (!menu) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: `Menu dengan ID ${id} tidak ditemukan.`
        }, {
            status: 404
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        data: menu
    }, {
        status: 200
    });
}
async function PATCH(request, { params }) {
    const { id } = await params;
    const menu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaMenu"])().find((item)=>item.id === Number(id));
    if (!menu) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: `Menu dengan ID ${id} tidak ditemukan.`
        }, {
            status: 404
        });
    }
    try {
        const body = await request.json();
        if (typeof body.tersedia === "boolean") menu.tersedia = body.tersedia;
        if (typeof body.harga === "number" && body.harga > 0) menu.harga = body.harga;
        if (body.nama !== undefined) {
            const nama = String(body.nama).trim();
            if (!nama) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    pesan: "Nama menu tidak boleh kosong."
                }, {
                    status: 400
                });
            }
            menu.nama = nama;
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: "Data menu berhasil diperbarui.",
            data: menu
        }, {
            status: 200
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: "Format JSON tidak valid."
        }, {
            status: 400
        });
    }
}
async function DELETE(_request, { params }) {
    const { id } = await params;
    const daftarMenu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaMenu"])();
    if (!daftarMenu.some((item)=>item.id === Number(id))) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: `Menu dengan ID ${id} tidak ditemukan.`
        }, {
            status: 404
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setSemuaMenu"])(daftarMenu.filter((item)=>item.id !== Number(id)));
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        pesan: `Menu dengan ID ${id} berhasil dihapus.`
    }, {
        status: 200
    });
}
}),
"[project]/lib/menuStore.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSemuaMenu",
    ()=>getSemuaMenu,
    "setSemuaMenu",
    ()=>setSemuaMenu
]);
const dataAwal = [
    {
        id: 1,
        nama: "Es Kopi Susu Latte",
        kategori: "Kopi",
        harga: 22000,
        tersedia: true
    },
    {
        id: 2,
        nama: "Americano Dingin",
        kategori: "Kopi",
        harga: 18000,
        tersedia: true
    },
    {
        id: 3,
        nama: "Croissant Mentega",
        kategori: "Camilan",
        harga: 20000,
        tersedia: false
    }
];
if (!globalThis.daftarMenuStore) {
    globalThis.daftarMenuStore = [
        ...dataAwal
    ];
}
function getSemuaMenu() {
    return globalThis.daftarMenuStore;
}
function setSemuaMenu(daftarBaru) {
    globalThis.daftarMenuStore = daftarBaru;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1o769r_btreab._.js.map