"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Swal from "sweetalert2";

export default function EditBerita() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;
    const [form, setForm] = useState({
        judul: "",
        isi: "",
        kategori: "",
        tanggal: "",
        gambar: null,
        penulis: "",
    });
    const [loading, setLoading] = useState(false);

    // Ambil data berita berdasarkan id
    useEffect(() => {
        if (!id) return;
        fetch(`http://localhost:5000/article/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setForm({
                    judul: data.judul || "",
                    isi: data.isi || "",
                    kategori: data.kategori || "",
                    tanggal: data.tanggal ? data.tanggal.slice(0, 10) : "",
                    gambar: null,
                    penulis: data.penulis || "",
                });
            })
            .catch(() => {
                Swal.fire({
                    icon: "error",
                    title: "Gagal",
                    text: "Gagal mengambil data berita",
                });
            });
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("judul", form.judul);
            formData.append("isi", form.isi);
            formData.append("kategori", form.kategori);
            formData.append("tanggal", form.tanggal);
            formData.append("penulis", form.penulis);
            if (form.gambar) formData.append("gambar", form.gambar);

            const res = await fetch(`http://localhost:5000/article/update/${id}`, {
                method: "PUT",
                body: formData,
            });
            const data = await res.json();
            if (!res.ok) {
                await Swal.fire({
                    icon: "error",
                    title: "Gagal",
                    text: data.message || "Gagal update berita",
                });
            } else {
                await Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Berita berhasil diupdate.",
                    timer: 1500,
                    showConfirmButton: false,
                });
                router.push("/admin/dashboard");
            }
        } catch {
            await Swal.fire({
                icon: "error",
                title: "Gagal",
                text: "Terjadi kesalahan koneksi",
            });
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-md p-8">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
                    Edit Berita
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-1">
                            Judul
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={form.judul}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, judul: e.target.value }))
                            }
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-1">
                            Isi Berita
                        </label>
                        <textarea
                            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={form.isi}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, isi: e.target.value }))
                            }
                            required
                            rows={6}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-1">
                            Kategori
                        </label>
                        <select
                            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                        <label className="block text-gray-700 dark:text-gray-300 mb-1">
                            Tanggal
                        </label>
                        <input
                            type="date"
                            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={form.tanggal}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, tanggal: e.target.value }))
                            }
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-1">
                            Penulis
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={form.penulis}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, penulis: e.target.value }))
                            }
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-1">
                            Gambar/Video (kosongkan jika tidak ingin mengubah)
                        </label>
                        <input
                            type="file"
                            accept="image/*,video/*"
                            className="w-full"
                            onChange={(e) =>
                                setForm((f) => ({ ...f, gambar: e.target.files[0] }))
                            }
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors disabled:opacity-60"
                    >
                        {loading ? "Menyimpan..." : "Simpan Perubahan"}
                    </button>
                </form>
                <div className="mt-6 text-center">
                    <button
                        onClick={() => router.push("/admin/dashboard")}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
                    >
                        Kembali
                    </button>
                </div>
            </div>
        </div>
    );
}