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
"[project]/app/api/menu/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/menuStore.js [app-route] (ecmascript)");
;
;
async function GET(request) {
    const { searchParams } = new URL(request.url);
    const kataKunci = (searchParams.get("cari") || "").trim().toLowerCase();
    const kategori = (searchParams.get("kategori") || "").trim();
    let hasil = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaMenu"])();
    if (kataKunci) {
        hasil = hasil.filter((menu)=>menu.nama.toLowerCase().includes(kataKunci));
    }
    if (kategori && kategori !== "Semua") {
        hasil = hasil.filter((menu)=>menu.kategori.toLowerCase() === kategori.toLowerCase());
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        total: hasil.length,
        data: hasil
    }, {
        status: 200
    });
}
async function POST(request) {
    try {
        const body = await request.json();
        const nama = (body.nama || "").trim();
        const kategori = (body.kategori || "Kopi").trim();
        const harga = Number(body.harga);
        if (!nama || !harga || harga <= 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                pesan: "Nama menu dan harga lebih dari 0 wajib diisi."
            }, {
                status: 400
            });
        }
        const daftarMenu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$menuStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSemuaMenu"])();
        const idBaru = daftarMenu.length > 0 ? Math.max(...daftarMenu.map((menu)=>menu.id)) + 1 : 1;
        const menuBaru = {
            id: idBaru,
            nama,
            kategori,
            harga,
            tersedia: true
        };
        daftarMenu.push(menuBaru);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: "Menu berhasil ditambahkan.",
            data: menuBaru
        }, {
            status: 201
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: "Format JSON tidak valid."
        }, {
            status: 400
        });
    }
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1ou1rx6jfiqf0._.js.map