"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Sidebar from "../sidebar/page";

export default function ManageNews({ role = "admin" }) {
    const router = useRouter();
    const [berita, setBerita] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const userId = typeof window !== "undefined" && localStorage.getItem("user_id");
        if (!userId) return setBerita([]);
        fetch(`http://localhost:5000/article/all?userId=${userId}&limit=5&page=${page}`)
            .then((res) => res.json())
            .then((data) => {
                setBerita(Array.isArray(data.articles) ? data.articles : []);
                setTotalPages(data.totalPages || 1);
            })
            .catch(() => setBerita([]));
    }, [role, page]);

    const handleEdit = (id) => {
        router.push(`/admin/dashboard/edit_berita/${id}`);
    };

    const handleHapus = async (id) => {
        const result = await Swal.fire({
            title: "Yakin ingin menghapus berita ini?",
            text: "Data yang dihapus tidak bisa dikembalikan!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`http://localhost:5000/article/delete/${id}`, {
                    method: "DELETE",
                });
                const data = await res.json();
                if (res.ok) {
                    setBerita((prev) => prev.filter((b) => b.id !== id));
                    Swal.fire("Berhasil!", "Berita telah dihapus.", "success");
                } else {
                    Swal.fire("Gagal!", data.message || "Gagal menghapus berita", "error");
                }
            } catch (err) {
                Swal.fire("Error!", "Terjadi kesalahan koneksi", "error");
            }
        }
    };

    const handleTambah = () => {
        if (role === "reporter") {
            router.push("/admin/dashboard/reporter/tambah_berita_rptr");
        } else {
            router.push("/admin/dashboard/tambah_berita");
        }
    };

    // Fungsi waktu relatif
    const waktuRelatif = (createdAt) => {
        if (!createdAt) return "-";
        const now = new Date();
        const created = new Date(createdAt);
        const diffMs = now - created;
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHour = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHour / 24);

        if (diffDay > 0) return `${diffDay} hari lalu`;
        if (diffHour > 0) return `${diffHour} jam lalu`;
        if (diffMin > 0) return `${diffMin} menit lalu`;
        return "Baru saja";
    };

    return (
        <div className="flex">
            <Sidebar role={role} />
            <div className="flex-1 ml-64">
                <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 transition-colors duration-300">
                    <h2 className="text-2xl font-extrabold mb-6 text-white dark:text-white font-sans">
                        Manajemen Berita
                    </h2>
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={handleTambah}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition-colors"
                        >
                            + Tambah Berita
                        </button>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-extrabold text-white dark:text-white uppercase font-sans">
                                        Judul
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-extrabold text-white dark:text-white uppercase font-sans">
                                        Kategori
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-extrabold text-white dark:text-white uppercase font-sans">
                                        Penulis
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-extrabold text-white dark:text-white uppercase font-sans">
                                        Tanggal Upload
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-extrabold text-white dark:text-white uppercase font-sans">
                                        Aksi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-extrabold text-white dark:text-white uppercase font-sans">
                                        Media
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {berita.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                                        >
                                            Belum ada berita.
                                        </td>
                                    </tr>
                                ) : (
                                    berita.map((b) => (
                                        <tr key={b.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-white dark:text-white font-sans font-bold">
                                                {b.judul}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-white dark:text-white font-sans">
                                                {b.kategori}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-white dark:text-white font-sans">
                                                {b.penulis}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-white dark:text-white font-sans">
                                                {b.tanggal
                                                    ? new Date(b.tanggal).toLocaleDateString("id-ID", {
                                                        day: "2-digit",
                                                        month: "2-digit",
                                                        year: "numeric",
                                                    })
                                                    : "-"}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(b.id)}
                                                    className="px-3 py-1 rounded bg-yellow-500 hover:bg-yellow-600 text-white text-xs"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleHapus(b.id)}
                                                    className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-xs"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {b.gambar ? (
                                                    b.gambar.match(/\.(mp4|webm|ogg)$/i) ? (
                                                        <video src={`http://localhost:5000/uploads/${b.gambar}`} controls width={80} />
                                                    ) : (
                                                        <img src={`http://localhost:5000/uploads/${b.gambar}`} alt="media" className="h-12 rounded" />
                                                    )
                                                ) : (
                                                    "-"
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                        {/* Pagination di pojok kanan dalam card */}
                        <nav aria-label="Page navigation example" className="mt-6 mb-2 flex justify-end pr-6">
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
                </div>
            </div>
        </div>
    );
}