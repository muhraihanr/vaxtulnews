"use client";

import Navbar from "../../navbar/page";

export default function ProfilSekolah() {
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center px-4 pt-24 md:pt-28">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-3xl w-full p-8">
                    <h1 className="text-2xl font-bold mb-6 text-white-700 dark:text-white-300 text-center">
                        Profil SMK Negeri 8 Jember
                    </h1>
                    <p className="text-white text-lg mb-6">
                        SMK Negeri 8 Jember adalah Sekolah Menengah Kejuruan Negeri yang berdiri sejak tahun 2008 dan telah meraih akreditasi A. Sekolah ini berlokasi di Jl. Pelita No. 27, Sidomekar, Semboro, Jember, Jawa Timur.
                        <br /><br />
                        Dengan dukungan tenaga pendidik yang profesional dan fasilitas memadai, SMK Negeri 8 Jember berkomitmen mencetak lulusan yang unggul, berkarakter, serta siap bersaing di dunia kerja maupun melanjutkan pendidikan ke jenjang yang lebih tinggi.
                    </p>
                    <h2 className="text-xl font-semibold mb-3 text-white">Program Keahlian</h2>
                    <p className="text-white mb-4">
                        SMKN 8 Jember memiliki 7 kompetensi keahlian yang terbagi ke dalam 4 bidang utama:
                    </p>
                    <ul className="list-decimal pl-6 text-white space-y-2 mb-6">
                        <li>
                            <span className="font-semibold">Teknik Otomotif</span>
                            <ul className="list-disc pl-6">
                                <li>Teknik dan Bisnis Sepeda Motor</li>
                                <li>Teknik Kendaraan Ringan</li>
                            </ul>
                        </li>
                        <li>
                            <span className="font-semibold">Teknik Komputer dan Informatika</span>
                            <ul className="list-disc pl-6">
                                <li>Teknik Komputer dan Jaringan</li>
                                <li>Rekayasa Perangkat Lunak (RPL)</li>
                            </ul>
                        </li>
                        <li>
                            <span className="font-semibold">Teknologi Pertanian</span>
                            <ul className="list-disc pl-6">
                                <li>Agribisnis Tanaman Pangan dan Hortikultura</li>
                                <li>Agribisnis Perbenihan Tanaman</li>
                            </ul>
                        </li>
                        <li>
                            <span className="font-semibold">Seni dan Industri Kreatif</span>
                            <ul className="list-disc pl-6">
                                <li>Desain Komunikasi Visual (DKV)</li>
                            </ul>
                        </li>
                    </ul>
                    <h2 className="text-xl font-semibold mb-2 text-white">Motto</h2>
                    <p className="text-white text-lg italic">
                        “SMK Negeri 8 Jember! Bisa dan Hebat”
                    </p>
                </div>
            </div>
        </>
    );
}