"use client";

import React, { useEffect, useState, useRef } from "react";
import Navbar from "@/app/navbar/page";

// Daftar gambar untuk slider (letakkan gambar di public/slider/)
const sliderImages = [
  "/slider/kepala-sekola.png",
  "/slider/guru.jpeg",
  "/slider/prestasi.png",
  "/slider/prestasi2.jpeg",
];

export default function Home() {
  const [berita, setBerita] = useState([]);
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);

  // Ambil data berita
  useEffect(() => {
    fetch("http://localhost:5000/article/all")
      .then((res) => res.json())
      .then((data) => {
        setBerita(Array.isArray(data.articles) ? data.articles : []);
      })
      .catch(() => setBerita([]));
  }, []);

  // Otomatis geser gambar setiap 3 detik
  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 3000);
    return () => clearTimeout(timeoutRef.current);
  }, [current]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center pt-24">
        {/* Slider */}
        <div className="w-screen relative rounded-xl overflow-hidden shadow-lg">
          {sliderImages.map((img, idx) => (
            <img
              key={img}
              src={img}
              alt={`Slider ${idx + 1}`}
              className={`w-full h-[60rem] object-cover transition-opacity duration-700 ${idx === current ? "opacity-100" : "opacity-0 absolute inset-0"
                }`}
              style={{ zIndex: idx === current ? 10 : 0 }}
            />
          ))}
          {/* Navigasi manual (bullets) */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {sliderImages.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full border-2 ${idx === current
                  ? "bg-blue-600 border-blue-600"
                  : "bg-white border-gray-400"
                  } transition`}
                onClick={() => setCurrent(idx)}
                aria-label={`Pilih gambar ${idx + 1}`}
              />
            ))}
          </div>
        </div>
        {/* Sambutan atau deskripsi singkat */}
        <div className="mt-16 w-full flex flex-col md:flex-row items-center justify-between px-2 md:px-8 mb-15" style={{ maxWidth: "100vw" }}>
          {/* Slogan kiri */}
          <h1 className="text-2xl md:text-3xl font-bold text-white-700 dark:text-white-300 mb-4 md:mb-0 text-left w-full md:w-auto md:mr-auto md:pl-0 pl-4">
            Website Portal Berita SMKN 8 Jember
          </h1>
          {/* Sosial media kanan */}
          <div className="flex gap-4 md:ml-8 pr-6 md:pr-0">
            <a
              href="https://www.instagram.com/smkn8_official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white-700 dark:text-white-300 hover:text-pink-500 text-2xl transition"
            >
              {/* IG icon */}
              <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.13.88a1.13 1.13 0 1 1-2.25 0 1.13 1.13 0 0 1 2.25 0z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/OFFICIALSMKN8JEMBER/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white-700 dark:text-white-300 hover:text-blue-600 text-2xl transition"
            >
              {/* FB icon */}
              <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.525 8.998h-2.02V7.498c0-.48.32-.592.545-.592h1.45V4.5h-2.01c-2.22 0-2.73 1.66-2.73 2.73v1.768H9.5v2.5h1.26V19.5h2.75v-8.002h1.86l.155-2.5z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/channel/UCOiaOwoFk5farZPwhgrsr6A"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-white-700 dark:text-white-300 hover:text-red-600 text-2xl transition"
            >
              {/* YouTube icon */}
              <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.8 8.001a2.75 2.75 0 0 0-1.93-1.94C18.14 6 12 6 12 6s-6.14 0-7.87.06A2.75 2.75 0 0 0 2.2 8.001C2 9.14 2 12 2 12s0 2.86.2 3.999a2.75 2.75 0 0 0 1.93 1.94C5.86 18 12 18 12 18s6.14 0 7.87-.06a2.75 2.75 0 0 0 1.93-1.94C22 14.86 22 12 22 12s0-2.86-.2-3.999zM10 15.5v-7l6 3.5-6 3.5z" />
              </svg>
            </a>
          </div>
        </div>
        {/* Daftar Berita Terbaru */}
        <div className="w-full flex flex-col items-start px-4 md:px-12">
          <h1 className="text-2xl md:text-3xl font-bold mb-8 mt-20 md:mt-24 text-white-800 border-l-4 border-orange-500 pl-4">
            Berita terbaru
          </h1>
          {berita.length === 0 ? (
            <div className="text-gray-500 text-center w-full">Belum ada berita publish.</div>
          ) : (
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
                          className="w-full h-64 object-cover bg-black"
                        />
                      ) : (
                        <img
                          src={`http://localhost:5000/uploads/${b.gambar}`}
                          alt={b.judul}
                          className="w-full h-64 object-cover"
                        />
                      )
                    ) : (
                      <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-400 text-4xl">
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
                        className="text-lg font-bold mb-2 text-blue-900 dark:text-blue-200 leading-tight line-clamp-2 relative cursor-pointer transition"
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
          )}
        </div>
      </main>
    </>
  );
}
