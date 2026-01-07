"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../sidebar/page";
import Swal from "sweetalert2";

export default function ManageReporter() {
    const router = useRouter();
    const [reporters, setReporters] = useState([]);
    const [editId, setEditId] = useState(null);
    const [form, setForm] = useState({ username: "", password: "" });

    useEffect(() => {
        fetch("http://localhost:5000/users?role=reporter")
            .then((res) => res.json())
            .then((data) => setReporters(Array.isArray(data) ? data : []))
            .catch(() => setReporters([]));
    }, []);

    const handleEdit = (reporter) => {
        router.push(`/admin/dashboard/edit_reporter/${reporter.id}`);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!form.username) return;
        try {
            const res = await fetch(`http://localhost:5000/users/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username: form.username, password: form.password }),
            });
            const data = await res.json();
            if (res.ok) {
                fetch("http://localhost:5000/users?role=reporter")
                    .then((res) => res.json())
                    .then((data) => setReporters(Array.isArray(data) ? data : []));
                setEditId(null);
                setForm({ username: "", password: "" });
                Swal.fire("Berhasil!", "Reporter berhasil diupdate.", "success");
            } else {
                Swal.fire("Gagal!", data.message || "Gagal update reporter", "error");
            }
        } catch {
            Swal.fire("Error!", "Terjadi kesalahan koneksi", "error");
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Yakin ingin menghapus reporter ini?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`http://localhost:5000/users/${id}`, {
                    method: "DELETE",
                });
                if (res.ok) {
                    fetch("http://localhost:5000/users?role=reporter")
                        .then((res) => res.json())
                        .then((data) => setReporters(Array.isArray(data) ? data : []));
                    Swal.fire("Berhasil!", "Reporter telah dihapus.", "success");
                } else {
                    Swal.fire("Gagal!", "Gagal menghapus reporter", "error");
                }
            } catch {
                Swal.fire("Error!", "Terjadi kesalahan koneksi", "error");
            }
        }
    };

    const handleTambahReporter = () => {
        router.push("/admin/dashboard/tambah_reporter");
    };

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 ml-64 p-6">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Manajemen Reporter</h1>
                    <button
                        onClick={handleTambahReporter}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold shadow transition-colors"
                    >
                        + Tambah Reporter
                    </button>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Daftar Reporter</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                                        Username
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {reporters.length === 0 ? (
                                    <tr key="empty">
                                        <td colSpan={2} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                                            Belum ada reporter.
                                        </td>
                                    </tr>
                                ) : (
                                    reporters.map((r) => (
                                        <tr key={r.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-200 font-medium">
                                                {r.username}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(r)}
                                                    className="px-3 py-1 rounded bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-semibold shadow transition"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(r.id)}
                                                    className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow transition"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Form edit hanya muncul saat edit */}
                    {editId && (
                        <form onSubmit={handleUpdate} className="flex gap-4 items-end mt-8 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg shadow">
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-1">Username</label>
                                <input
                                    type="text"
                                    className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={form.username}
                                    onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 mb-1">Password</label>
                                <input
                                    type="password"
                                    className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={form.password}
                                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                                    required={false}
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold shadow transition"
                            >
                                Update
                            </button>
                            <button
                                type="button"
                                className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold shadow transition"
                                onClick={() => {
                                    setEditId(null);
                                    setForm({ username: "", password: "" });
                                }}
                            >
                                Batal
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}