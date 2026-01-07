"use client";

import { useRouter, usePathname } from "next/navigation";
import Swal from "sweetalert2";

export default function Sidebar({ role = "admin", onLogout }) {
    const router = useRouter();
    const pathname = usePathname();

    const handleLogout = async () => {
        const result = await Swal.fire({
            title: "Yakin ingin logout?",
            text: "Anda akan keluar dari dashboard.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Logout",
            cancelButtonText: "Batal",
        });

        if (result.isConfirmed) {
            if (role === "admin") localStorage.removeItem("token_admin");
            if (role === "reporter") localStorage.removeItem("token_reporter");
            if (onLogout) onLogout();
            router.push("/login");
        }
    };

    // Helper untuk menentukan tombol aktif
    const isActive = (hrefs) => hrefs.includes(pathname);

    return (
        <aside className="h-screen w-64 bg-white dark:bg-gray-800 shadow-lg flex flex-col justify-between fixed left-0 top-0 z-20">
            <div>
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400">
                        {role === "admin" ? "Dashboard Admin" : "Dashboard Reporter"}
                    </h2>
                </div>
                <nav className="mt-6 flex flex-col gap-2 px-4">
                    <button
                        className={`text-left px-4 py-2 rounded font-medium ${isActive([
                            "/admin/dashboard",
                            "/admin/dashboard/reporter",
                        ])
                            ? "bg-blue-600 text-white dark:bg-blue-700"
                            : "hover:bg-blue-100 dark:hover:bg-blue-900 text-gray-700 dark:text-gray-200"
                            }`}
                        onClick={() =>
                            router.push(role === "admin" ? "/admin/dashboard" : "/admin/dashboard/reporter")
                        }
                    >
                        Overview
                    </button>
                    <button
                        className={`text-left px-4 py-2 rounded font-medium ${isActive([
                            "/admin/dashboard/manage_news",
                            "/admin/dashboard/reporter/manage_news_rptr",
                        ])
                            ? "bg-blue-600 text-white dark:bg-blue-700"
                            : "hover:bg-blue-100 dark:hover:bg-blue-900 text-gray-700 dark:text-gray-200"
                            }`}
                        onClick={() =>
                            router.push(
                                role === "admin"
                                    ? "/admin/dashboard/manage_news"
                                    : "/admin/dashboard/reporter/manage_news_rptr"
                            )
                        }
                    >
                        Manage News
                    </button>
                    {role === "admin" && (
                        <button
                            className={`text-left px-4 py-2 rounded font-medium ${pathname === "/admin/dashboard/manage_reporter"
                                ? "bg-blue-600 text-white dark:bg-blue-700"
                                : "hover:bg-blue-100 dark:hover:bg-blue-900 text-gray-700 dark:text-gray-200"
                                }`}
                            onClick={() => router.push("/admin/dashboard/manage_reporter")}
                        >
                            Manage Reporter
                        </button>
                    )}
                    <button
                        className={`text-left px-4 py-2 rounded font-medium ${pathname === "/"
                            ? "bg-blue-600 text-white dark:bg-blue-700"
                            : "hover:bg-blue-100 dark:hover:bg-blue-900 text-gray-700 dark:text-gray-200"
                            }`}
                        onClick={() => router.push("/")}
                    >
                        Back to Home
                    </button>
                </nav>
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <button
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition-colors"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </aside>
    );
}