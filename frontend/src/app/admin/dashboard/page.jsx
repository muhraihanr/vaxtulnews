"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "./sidebar/page"; // gunakan sidebar dari folder ini

export default function AdminDashboard() {
  const router = useRouter();
  const [theme, setTheme] = useState(
    () =>
      typeof window !== "undefined" &&
      (localStorage.getItem("theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"))
  );
  const [berita, setBerita] = useState([]);
  const [reporter, setReporter] = useState([]);
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [noAccess, setNoAccess] = useState(false);

  useEffect(() => {
    if (!theme) return;
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const userId = typeof window !== "undefined" && localStorage.getItem("user_id");
    if (!userId) return;
    // ambil beberapa berita terbaru milik user (limit kecil cukup untuk overview)
    fetch(`http://localhost:5000/article/all?userId=${userId}&limit=10&page=1`)
      .then((res) => res.json())
      .then((data) => {
        // backend mengembalikan { articles, totalPages } — dukung kedua format
        const articles = Array.isArray(data)
          ? data
          : Array.isArray(data.articles)
            ? data.articles
            : [];
        setBerita(articles);
      })
      .catch(() => setBerita([]));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/users?role=reporter")
      .then((res) => res.json())
      .then((data) => setReporter(Array.isArray(data) ? data : []))
      .catch(() => setReporter([]));
  }, []);

  useEffect(() => {
    const isLoggedIn = typeof window !== "undefined" && localStorage.getItem("token_admin");
    if (!isLoggedIn) {
      setNoAccess(true);
      setTimeout(() => {
        router.replace("/login");
      }, 1800);
    } else {
      setNoAccess(false);
      setIsAuthChecked(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token_admin");
    router.push("/login");
  };

  const laporanTerbaru = Array.isArray(berita)
    ? berita
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3)
    : [];

  if (noAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 p-8 rounded shadow text-center">
          <span className="text-red-600 dark:text-red-400 text-lg font-bold block mb-2">
            Anda harus memiliki akses terlebih dahulu!
          </span>
          <span className="text-gray-600 dark:text-gray-300 text-sm">
            Anda akan diarahkan ke halaman login...
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <span className="text-gray-600 dark:text-gray-300 text-lg">Memeriksa autentikasi...</span>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar role="admin" onLogout={handleLogout} />
      <div className="flex-1 ml-64">
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 transition-colors duration-300">
          {/* Statistik */}
          <header className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-white dark:text-white font-sans">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Selamat datang di dashboard admin portal berita.
              </p>
            </div>
          </header>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {berita.length}
              </span>
              <span className="text-gray-600 dark:text-gray-300">Total Berita</span>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
              <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                {Array.isArray(berita) ? berita.reduce((a, b) => a + (b.views || 0), 0) : 0}
              </span>
              <span className="text-gray-600 dark:text-gray-300">Total Views</span>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {reporter.length}
              </span>
              <span className="text-gray-600 dark:text-gray-300">Total Reporter</span>
            </div>
          </section>
          {/* Laporan Terbaru */}
          <section className="mt-10">
            <h2 className="text-xl font-extrabold mb-4 text-white dark:text-white font-sans">
              Berita Terbaru
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              {laporanTerbaru.length === 0 ? (
                <div className="text-gray-500">Belum ada laporan terbaru.</div>
              ) : (
                <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                  {laporanTerbaru.map((laporan) => (
                    <li key={laporan.id} className="py-3 flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-4">
                        {laporan.gambar ? (
                          laporan.gambar.match(/\.(mp4|webm|ogg)$/i) ? (
                            <video
                              src={`http://localhost:5000/uploads/${laporan.gambar}`}
                              controls
                              className="w-20 h-14 object-cover rounded bg-black"
                            />
                          ) : (
                            <img
                              src={`http://localhost:5000/uploads/${laporan.gambar}`}
                              alt={laporan.judul}
                              className="w-20 h-14 object-cover rounded"
                            />
                          )
                        ) : (
                          <div className="w-20 h-14 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-400 text-2xl rounded">
                            📰
                          </div>
                        )}
                        <div>
                          <span className="font-extrabold text-white dark:text-white font-sans">{laporan.judul}</span>
                          <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                            {laporan.tanggal
                              ? new Date(laporan.tanggal).toLocaleDateString("id-ID", {
                                day: "2-digit",
                                month: "2-digit",
                                year: "numeric",
                              })
                              : "-"}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 md:mt-0 text-xs text-gray-400">
                        {laporan.createdAt
                          ? (() => {
                            const now = new Date();
                            const created = new Date(laporan.createdAt);
                            const diffMs = now - created;
                            const diffSec = Math.floor(diffMs / 1000);
                            const diffMin = Math.floor(diffSec / 60);
                            const diffHour = Math.floor(diffMin / 60);
                            const diffDay = Math.floor(diffHour / 24);

                            if (diffDay > 0) return `${diffDay} hari lalu`;
                            if (diffHour > 0) return `${diffHour} jam lalu`;
                            if (diffMin > 0) return `${diffMin} menit lalu`;
                            return "Baru saja";
                          })()
                          : "-"}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
// filepath: c:\portal_berita\frontend\src\app\admin\dashboard\page.jsx