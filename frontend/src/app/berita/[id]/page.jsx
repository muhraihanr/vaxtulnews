"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/app/navbar/page";

export default function DetailBerita() {
    const { id } = useParams();
    const [berita, setBerita] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        fetch(`http://localhost:5000/article/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setBerita(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-gray-100 dark:bg-gray-900 pt-24 flex items-center justify-center">
                    <div className="text-gray-500">Memuat berita...</div>
                </main>
            </>
        );
    }

    if (!berita) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-gray-100 dark:bg-gray-900 pt-24 flex items-center justify-center">
                    <div className="text-gray-500">Berita tidak ditemukan.</div>
                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-100 dark:bg-gray-900 pt-24 pb-12 flex flex-col items-center">
                <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-10 mt-8">
                    {/* Gambar/Video */}
                    {berita.gambar ? (
                        berita.gambar.match(/\.(mp4|webm|ogg)$/i) ? (
                            <video
                                src={`http://localhost:5000/uploads/${berita.gambar}`}
                                controls
                                className="w-full max-h-[400px] rounded mb-6 bg-black"
                            />
                        ) : (
                            <img
                                src={`http://localhost:5000/uploads/${berita.gambar}`}
                                alt={berita.judul}
                                className="w-full max-h-[400px] object-cover rounded mb-6"
                            />
                        )
                    ) : null}
                    {/* Judul */}
                    <h1 className="text-2xl md:text-3xl font-extrabold text-blue-900 dark:text-blue-200 mb-2 font-sans">
                        {berita.judul}
                    </h1>
                    {/* Info */}
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-2">
                        <span>
                            {berita.tanggal
                                ? new Date(berita.tanggal).toLocaleDateString("id-ID", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "numeric",
                                })
                                : "-"}
                        </span>
                        <span>•</span>
                        <span className="capitalize">{berita.kategori || "Artikel"}</span>
                        <span>•</span>
                        <span>{berita.views} views</span>
                    </div>
                    {/* Isi Berita */}
                    <div
                        className="text-base text-gray-800 dark:text-gray-100 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: berita.isi }}
                    />
                </div>
            </main>
        </>
    );
}