"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../sidebar/page";
import Swal from "sweetalert2";

export default function TambahReporter() {
    const router = useRouter();
    const [form, setForm] = useState({ username: "", password: "" });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("http://localhost:5000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, role: "reporter" }),
            });
            const data = await res.json();
            if (res.ok) {
                Swal.fire("Berhasil!", "Reporter berhasil ditambahkan.", "success");
                router.push("/admin/dashboard/manage_reporter");
            } else {
                Swal.fire("Gagal!", data.message || "Gagal menambah reporter", "error");
            }
        } catch {
            Swal.fire("Error!", "Terjadi kesalahan koneksi", "error");
        }
        setLoading(false);
    };

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar />
            <div className="flex-1 ml-64 flex items-center justify-center">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-md transition-all">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="inline-flex items-center justify-center bg-blue-100 dark:bg-blue-900 rounded-full p-2 text-xl">
                            {/* Ganti ikon dengan emoji */}
                            <span role="img" aria-label="reporter">🧑‍💼</span>
                        </span>
                        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Tambah Reporter</h1>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">Isi data reporter baru di bawah ini.</p>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">Username</label>
                            <input
                                type="text"
                                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full transition"
                                value={form.username}
                                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                                required
                                placeholder="Masukkan username"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">Password</label>
                            <input
                                type="password"
                                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full transition"
                                value={form.password}
                                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                                required
                                placeholder="Masukkan password"
                            />
                        </div>
                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors w-full shadow"
                            disabled={loading}
                        >
                            <span role="img" aria-label="add">➕</span>
                            {loading ? "Menambah..." : "Tambah Reporter"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
