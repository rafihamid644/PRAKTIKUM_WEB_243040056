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
"[project]/app/api/watchlist/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watchlistStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/watchlistStore.js [app-route] (ecmascript)");
;
;
async function GET() {
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watchlistStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWatchlist"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        total: data.length,
        data
    });
}
async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: "Format JSON tidak valid."
        }, {
            status: 400
        });
    }
    const pesanValidasi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watchlistStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validasiFilm"])(body);
    if (pesanValidasi) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            pesan: pesanValidasi
        }, {
            status: 400
        });
    }
    const daftar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watchlistStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWatchlist"])();
    const filmBaru = {
        id: daftar.reduce((idTerbesar, film)=>Math.max(idTerbesar, film.id), 0) + 1,
        judul: body.judul.trim(),
        genre: body.genre.trim(),
        tahun: body.tahun,
        status: body.status || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watchlistStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["statusWatchlist"][0]
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$watchlistStore$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setWatchlist"])([
        ...daftar,
        filmBaru
    ]);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        pesan: "Film berhasil ditambahkan.",
        data: filmBaru
    }, {
        status: 201
    });
}
}),
"[project]/lib/watchlistStore.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getWatchlist",
    ()=>getWatchlist,
    "setWatchlist",
    ()=>setWatchlist,
    "statusWatchlist",
    ()=>statusWatchlist,
    "validasiFilm",
    ()=>validasiFilm
]);
const dataAwal = [
    {
        id: 1,
        judul: "Interstellar",
        genre: "Sci-Fi",
        tahun: 2014,
        status: "Selesai"
    },
    {
        id: 2,
        judul: "Spirited Away",
        genre: "Animasi",
        tahun: 2001,
        status: "Akan ditonton"
    },
    {
        id: 3,
        judul: "The Grand Budapest Hotel",
        genre: "Komedi",
        tahun: 2014,
        status: "Sedang ditonton"
    }
];
if (!globalThis.watchlistStore) {
    globalThis.watchlistStore = [
        ...dataAwal
    ];
}
function getWatchlist() {
    return globalThis.watchlistStore;
}
function setWatchlist(watchlist) {
    globalThis.watchlistStore = watchlist;
}
const statusWatchlist = [
    "Akan ditonton",
    "Sedang ditonton",
    "Selesai"
];
function validasiFilm(film, partial = false) {
    if (!film || typeof film !== "object" || Array.isArray(film)) {
        return "Body harus berupa objek JSON.";
    }
    const fieldDiizinkan = [
        "judul",
        "genre",
        "tahun",
        "status"
    ];
    const fieldTidakDiizinkan = Object.keys(film).find((field)=>!fieldDiizinkan.includes(field));
    if (fieldTidakDiizinkan) return `Field "${fieldTidakDiizinkan}" tidak dikenali.`;
    if (Object.keys(film).length === 0) return "Body tidak boleh kosong.";
    if (!partial && (!("judul" in film) || !("genre" in film) || !("tahun" in film))) {
        return "Judul, genre, dan tahun wajib diisi.";
    }
    if ("judul" in film && (typeof film.judul !== "string" || !film.judul.trim())) {
        return "Judul wajib berupa teks dan tidak boleh kosong.";
    }
    if ("genre" in film && (typeof film.genre !== "string" || !film.genre.trim())) {
        return "Genre wajib berupa teks dan tidak boleh kosong.";
    }
    if ("tahun" in film && (!Number.isInteger(film.tahun) || film.tahun < 1888 || film.tahun > new Date().getFullYear() + 5)) {
        return "Tahun harus berupa bilangan bulat yang valid.";
    }
    if ("status" in film && !statusWatchlist.includes(film.status)) {
        return `Status harus salah satu dari: ${statusWatchlist.join(", ")}.`;
    }
    return "";
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0m6q6obyt2r8a._.js.map