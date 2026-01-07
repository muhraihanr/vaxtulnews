"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/app/navbar/page";

export default function SemuaBerita({ jurusan }) {
    const [berita, setBerita] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [keyword, setKeyword] = useState("");

    useEffect(() => {
        fetch(`http://localhost:5000/article/all?limit=12&page=${page}${keyword ? `&search=${encodeURIComponent(keyword)}` : ""}${jurusan ? `&jurusan=${encodeURIComponent(jurusan)}` : ""}`)
            .then((res) => res.json())
            .then((data) => {
                setBerita(Array.isArray(data.articles) ? data.articles : []);
                setTotalPages(data.totalPages || 1);
            })
            .catch(() => setBerita([]));
    }, [page, keyword, jurusan]);

    useEffect(() => {
        if (keyword === "") setPage(1);
    }, [keyword]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        setKeyword(search.trim());
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-100 dark:bg-gray-900 pt-24 pb-12">
                <div className="w-full flex flex-col items-start px-4 md:px-12">
                    <h1 className="text-2xl md:text-3xl font-extrabold mb-8 mt-20 md:mt-24 text-white border-l-4 border-orange-500 pl-4 font-sans">
                        Semua Berita
                    </h1>
                    {/* Search Bar di tengah */}
                    <form
                        onSubmit={handleSearch}
                        className="max-w-md mx-auto mb-20 w-full"
                    >
                        <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">
                            Search
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                                </svg>
                            </div>
                            <input
                                type="search"
                                id="default-search"
                                value={search}
                                onChange={e => {
                                    setSearch(e.target.value);
                                    if (e.target.value.trim() === "") {
                                        setKeyword("");
                                        setPage(1);
                                    }
                                }}
                                className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="Cari berita..."
                                required
                            />
                            <button
                                type="submit"
                                className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            >
                                Search
                            </button>
                        </div>
                    </form>
                    {berita.length === 0 ? (
                        <div className="text-gray-500 text-center w-full">Belum ada berita publish.</div>
                    ) : (
                        <>
                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 w-full pb-16">
                                {berita.map((b) => (
                                    <div
                                        key={b.id}
                                        className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden flex flex-col border border-gray-200 dark:border-gray-700 hover:shadow-xl transition"
                                    >
                                        <a
                                            href={`/berita/${b.id}`}
                                            className="relative group block"
                                        >
                                            {b.gambar ? (
                                                b.gambar.match(/\.(mp4|webm|ogg)$/i) ? (
                                                    <video
                                                        src={`http://localhost:5000/uploads/${b.gambar}`}
                                                        controls
                                                        className="w-full h-36 object-cover bg-black"
                                                    />
                                                ) : (
                                                    <img
                                                        src={`http://localhost:5000/uploads/${b.gambar}`}
                                                        alt={b.judul}
                                                        className="w-full h-36 object-cover"
                                                    />
                                                )
                                            ) : (
                                                <div className="w-full h-36 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-400 text-4xl">
                                                    <span>📰</span>
                                                </div>
                                            )}
                                            {/* Shadow "Learn more" */}
                                            <span className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
                                                <span className="text-blue-700 dark:text-blue-200 font-semibold text-base bg-white/80 px-4 py-2 rounded shadow">
                                                    Learn more
                                                </span>
                                            </span>
                                        </a>
                                        <div className="flex-1 flex flex-col p-5">
                                            <a
                                                href={`/berita/${b.id}`}
                                                className="group"
                                            >
                                                <h2
                                                    className="text-lg font-extrabold mb-2 text-blue-900 dark:text-blue-200 leading-tight line-clamp-2 relative cursor-pointer transition font-sans"
                                                >
                                                    {b.judul}
                                                </h2>
                                            </a>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-2">
                                                <span>
                                                    {b.tanggal
                                                        ? new Date(b.tanggal).toLocaleDateString("id-ID", {
                                                            day: "2-digit",
                                                            month: "2-digit",
                                                            year: "numeric",
                                                        })
                                                        : "-"}
                                                </span>
                                                <span>•</span>
                                                <span className="capitalize">{b.kategori || "Artikel"}</span>
                                            </div>
                                            <div className="text-sm text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                                                {b.isi?.replace(/<[^>]+>/g, "")?.slice(0, 150) || ""}
                                                {b.isi && b.isi.length > 150 ? "..." : ""}
                                            </div>
                                            <div className="mt-auto pt-2 flex justify-between items-center">
                                                <span className="text-xs text-gray-400">{b.views} views</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* Pagination */}
                            <div className="w-full flex justify-end">
                                <nav aria-label="Page navigation example" className="mb-6 pr-6">
                                    <ul className="flex items-center -space-x-px h-8 text-sm">
                                        <li>
                                            <button
                                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                                disabled={page === 1}
                                                className={`flex items-center justify-center px-2 h-8 ms-0 leading-tight border border-e-0 rounded-s-lg
                                                    ${page === 1
                                                        ? "bg-gray-300 text-gray-400 cursor-not-allowed"
                                                        : "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                                                    }`}
                                            >
                                                <span className="sr-only">Previous</span>
                                                <svg className="w-2.5 h-2.5 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4" />
                                                </svg>
                                            </button>
                                        </li>
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                                            <li key={num}>
                                                <button
                                                    onClick={() => setPage(num)}
                                                    aria-current={page === num ? "page" : undefined}
                                                    className={`flex items-center justify-center px-2 h-8 leading-tight border
                                                        ${page === num
                                                            ? "z-10 text-blue-600 border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white"
                                                            : "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                                                        }`}
                                                >
                                                    {num}
                                                </button>
                                            </li>
                                        ))}
                                        <li>
                                            <button
                                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                                disabled={page === totalPages}
                                                className={`flex items-center justify-center px-2 h-8 leading-tight border rounded-e-lg
                                                    ${page === totalPages
                                                        ? "bg-gray-300 text-gray-400 cursor-not-allowed"
                                                        : "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                                                    }`}
                                            >
                                                <span className="sr-only">Next</span>
                                                <svg className="w-2.5 h-2.5 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                                                </svg>
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </>
    );
}