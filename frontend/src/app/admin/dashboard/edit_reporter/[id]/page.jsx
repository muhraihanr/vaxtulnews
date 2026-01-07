"use client";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Sidebar from "../../sidebar/page";
import Swal from "sweetalert2";

export default function EditReporter() {
    const router = useRouter();
    const params = useParams();
    const id = params.id;
    const [form, setForm] = useState({ username: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        fetch(`http://localhost:5000/users/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setForm({
                    username: data.username || "",
                    password: "", // password selalu kosong
                });
            });
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:5000/users/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                Swal.fire("Berhasil!", "Reporter berhasil diupdate.", "success").then(() => {
                    router.push("/admin/dashboard/manage_reporter");
                });
            } else {
                Swal.fire("Gagal!", "Gagal update reporter", "error");
            }
        } catch {
            Swal.fire("Error!", "Terjadi kesalahan koneksi", "error");
        }
    };

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 ml-64 p-6 flex flex-col items-center justify-center">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-md">
                    <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100 text-center">
                        Edit Reporter
                    </h1>
                    <form onSubmit={handleUpdate} className="flex flex-col gap-6">
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
                                Username
                            </label>
                            <input
                                type="text"
                                className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                                value={form.username}
                                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                                required
                                autoComplete="username"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full pr-10"
                                    value={form.password}
                                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-300 focus:outline-none"
                                    onClick={() => setShowPassword((v) => !v)}
                                    tabIndex={-1}
                                    aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                                >
                                    {showPassword ? (
                                        <span>👁️</span>
                                    ) : (
                                        <span>👁️‍🗨️</span>
                                    )}
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Password akan ditampilkan sebagai bintang. Klik ikon mata untuk melihat.
                            </p>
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
                            onClick={() => router.push("/admin/dashboard/manage_reporter")}
                        >
                            Batal
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}