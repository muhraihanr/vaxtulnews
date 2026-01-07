"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Sidebar from "../sidebar/page";

export default function TambahBerita({ onSuccess, role = "admin" }) {
    const [form, setForm] = useState({
        judul: "",
        isi: "",
        kategori: "",
        tanggal: "",
        gambar: null,
        penulis: "",
        jurusan: "", // tambahkan field jurusan
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("judul", form.judul);
            formData.append("isi", form.isi);
            formData.append("kategori", form.kategori);
            formData.append("jurusan", form.jurusan); // tambahkan jurusan ke formData
            formData.append("tanggal", form.tanggal);
            formData.append("penulis", form.penulis);
            if (form.gambar) formData.append("gambar", form.gambar);
            formData.append("userId", localStorage.getItem("user_id"));

            const res = await fetch("http://localhost:5000/article/create", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.message || "Gagal menambah berita");
            } else {
                setSuccess("Berita berhasil ditambahkan!");
                setForm({
                    judul: "",
                    isi: "",
                    kategori: "",
                    tanggal: "",
                    gambar: null,
                    penulis: "",
                });
                await Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Berita berhasil ditambahkan.",
                    timer: 1500,
                    showConfirmButton: false,
                });
                if (onSuccess) {
                    onSuccess();
                } else {
                    if (role === "reporter") {
                        router.push("/admin/dashboard/reporter");
                    } else {
                        router.push("/admin/dashboard");
                    }
                }
            }
        } catch (err) {
            setError("Terjadi kesalahan koneksi");
        }
        setLoading(false);
    };

    return (
        <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
            <Sidebar role={role} />
            <div className="flex-1 flex ml-67 px-2 md:px-20 py-10">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-6xl p-12">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">
                        Tambah Berita
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">
                                Judul
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={form.judul}
                                onChange={(e) =>
                                    setForm((f) => ({ ...f, judul: e.target.value }))
                                }
                                required
                                placeholder="Masukkan judul berita"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">
                                Isi Berita
                            </label>
                            <textarea
                                className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={form.isi}
                                onChange={(e) =>
                                    setForm((f) => ({ ...f, isi: e.target.value }))
                                }
                                required
                                rows={8}
                                placeholder="Tulis isi berita di sini..."
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">
                                    Kategori
                                </label>
                                <select
                                    className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={form.kategori}
                                    onChange={(e) =>
                                        setForm((f) => ({ ...f, kategori: e.target.value }))
                                    }
                                    required
                                >
                                    <option value="" disabled>
                                        Pilih Kategori
                                    </option>
                                    <option value="Pengumuman">Pengumuman</option>
                                    <option value="Artikel">Artikel</option>
                                    <option value="Prestasi">Prestasi</option>
                                    <option value="Kegiatan">Kegiatan</option>
                                    <option value="Lainnya">Lainnya</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">
                                    Jurusan
                                </label>
                                <select
                                    className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={form.jurusan}
                                    onChange={(e) =>
                                        setForm((f) => ({ ...f, jurusan: e.target.value }))
                                    }
                                    required
                                >
                                    <option value="" disabled>
                                        Pilih Jurusan
                                    </option>
                                    <option value="RPL">RPL</option>
                                    <option value="DKV">DKV</option>
                                    <option value="TKJ">TKJ</option>
                                    <option value="TSM">TSM</option>
                                    <option value="TKR">TKR</option>
                                    <option value="APT">APT</option>
                                    <option value="ATPH">ATPH</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">
                                    Tanggal
                                </label>
                                <input
                                    type="date"
                                    className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={form.tanggal}
                                    onChange={(e) =>
                                        setForm((f) => ({ ...f, tanggal: e.target.value }))
                                    }
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">
                                    Penulis
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={form.penulis}
                                    onChange={(e) =>
                                        setForm((f) => ({ ...f, penulis: e.target.value }))
                                    }
                                    required
                                    placeholder="Nama penulis"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">
                                    Gambar/Video
                                </label>
                                <div className="border-2 border-dashed border-blue-400 rounded-lg p-4 flex flex-col items-center justify-center bg-blue-50 dark:bg-blue-900 w-full"
                                    style={{ minWidth: "100%", maxWidth: "100%" }}>
                                    <input
                                        type="file"
                                        accept="image/*,video/*"
                                        className="w-full text-sm"
                                        onChange={(e) =>
                                            setForm((f) => ({
                                                ...f,
                                                gambar: e.target.files[0],
                                            }))
                                        }
                                    />
                                    <span className="mt-2 text-xs text-blue-600 dark:text-blue-300">
                                        Pilih file gambar atau video (maksimal 5MB)
                                    </span>
                                </div>
                            </div>
                        </div>
                        {error && (
                            <div className="text-red-600 dark:text-red-400 text-sm">{error}</div>
                        )}
                        {success && (
                            <div className="text-green-600 dark:text-green-400 text-sm">
                                {success}
                            </div>
                        )}
                        <div className="flex gap-4 mt-8">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded transition-colors disabled:opacity-60"
                            >
                                {loading ? "Menambah..." : "Tambah Berita"}
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    role === "reporter"
                                        ? router.push("/admin/dashboard/reporter/manage_news_rptr")
                                        : router.push("/admin/dashboard/manage_news")
                                }
                                className="flex-1 bg-gray-200 dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 font-semibold py-3 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            >
                                Kembali
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}