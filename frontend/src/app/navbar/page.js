"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    const [dashboardRole, setDashboardRole] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Dropdown menu data
    const profilMenu = [
        { label: "Profil Sekolah", href: "/profile/profil" },
        { label: "Visi & Misi", href: "/profile/visi-misi" },
        { label: "Sejarah", href: "/profile/sejarah" },
    ];
    const beritaMenu = [
        { label: "Semua Berita", href: "/berita/semua_berita" },
        { label: "Desain Komunikasi Visual (DKV)", href: "/berita/dkv" },
        { label: "Teknik Kendaraan Ringan (TKR)", href: "/berita/tkr" },
        { label: "Teknik Sepeda Motor (TSM)", href: "/berita/tsm" },
        { label: "Agribisnis Tanaman Pangan dan Holtikultura (ATPH)", href: "/berita/atph" },
        { label: "Agribisnis Perbenihan Tanaman (APT)", href: "/berita/apt" },
        { label: "Rekayasa Perangkat Lunak (RPL)", href: "/berita/rpl" },
        { label: "Teknik Komputer & Jaringan (TKJ)", href: "/berita/tkj" },
    ];

    useEffect(() => {
        if (typeof window !== "undefined") {
            const tokenAdmin = localStorage.getItem("token_admin");
            const tokenReporter = localStorage.getItem("token_reporter");
            if (tokenAdmin) setDashboardRole("admin");
            else if (tokenReporter) setDashboardRole("reporter");
            else setDashboardRole(null);
        }
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 80) setScrolled(true);
            else setScrolled(false);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Dropdown refs
    const profilRef = useRef(null);
    const beritaRef = useRef(null);

    // Dropdown open state
    const [openProfil, setOpenProfil] = useState(false);
    const [openBerita, setOpenBerita] = useState(false);

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                profilRef.current && !profilRef.current.contains(event.target) &&
                beritaRef.current && !beritaRef.current.contains(event.target)
            ) {
                setOpenProfil(false);
                setOpenBerita(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!mounted) return null;

    return (
        <nav className="bg-gray-800 text-gray-200 p-0 shadow-md fixed top-0 left-0 w-full z-50 border-b border-gray-700 transition-all duration-300">
            <div className={`max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between px-4 py-2 transition-all duration-300`}>
                {/* Logo dan nama sekolah */}
                {!scrolled && (
                    <div className="flex items-center gap-3 py-2">
                        <Image
                            src="/Logo-SMK-Vektor-300x285.png"
                            alt="Logo SMK Dharma Jaya"
                            width={48}
                            height={48}
                            priority
                        />
                        <div>
                            <span className="text-lg md:text-xl font-bold text-white block leading-tight">
                                SMK Negeri 8 Jember
                            </span>
                            <span className="text-xs md:text-sm text-indigo-300 block -mt-1">
                                SMK Negeri 8 Jember WES TOP!
                            </span>
                        </div>
                    </div>
                )}
                {/* Menu Navigasi */}
                {mounted && (
                    <div className={`flex items-center gap-2 md:gap-4 mt-2 md:mt-0 md:ml-2 ${scrolled ? "w-full justify-center" : ""}`}>
                        <ul className={`flex items-center gap-2 md:gap-4 text-sm md:text-base font-medium relative ${scrolled ? "text-xs" : ""}`}>
                            <li>
                                <Link href="/" className="px-2 py-1 hover:bg-gray-700 rounded transition">
                                    Beranda
                                </Link>
                            </li>
                            {/* Dropdown Profil */}
                            <li className="relative" ref={profilRef}>
                                <button
                                    type="button"
                                    className={`flex items-center gap-1 px-2 py-1 hover:bg-gray-700 rounded transition ${scrolled ? "text-xs" : ""}`}
                                    onClick={() => {
                                        setOpenProfil(!openProfil);
                                        setOpenBerita(false);
                                    }}
                                >
                                    Profil
                                    <span className="ml-1 text-xs align-middle">
                                        ▼
                                    </span>
                                </button>
                                {openProfil && (
                                    <ul
                                        className="absolute left-0 mt-2 w-48 bg-white text-gray-800 rounded shadow-lg py-2 z-50"
                                    >
                                        {profilMenu.map(item => (
                                            <li key={item.href}>
                                                <Link
                                                    href={item.href}
                                                    className="block px-4 py-2 hover:bg-indigo-100 transition"
                                                >
                                                    {item.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                            {/* Dropdown Berita */}
                            <li className="relative" ref={beritaRef}>
                                <button
                                    type="button"
                                    className={`flex items-center gap-1 px-2 py-1 hover:bg-gray-700 rounded transition ${scrolled ? "text-xs" : ""}`}
                                    onClick={() => {
                                        setOpenBerita(!openBerita);
                                        setOpenProfil(false);
                                    }}
                                >
                                    Berita
                                    <span className="ml-1 text-xs align-middle">
                                        ▼
                                    </span>
                                </button>
                                {openBerita && (
                                    <ul
                                        className="absolute left-0 mt-2 w-56 bg-white text-gray-800 rounded shadow-lg py-2 z-50"
                                    >
                                        {beritaMenu.map(item => (
                                            <li key={item.href}>
                                                <Link
                                                    href={item.href}
                                                    className="block px-4 py-2 hover:bg-indigo-100 transition"
                                                >
                                                    {item.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        </ul>
                        {/* Dashboard button */}
                        {dashboardRole && (
                            <a
                                href={
                                    dashboardRole === "admin"
                                        ? "/admin/dashboard"
                                        : "/admin/dashboard/reporter"
                                }
                                className="ml-2 px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold transition"
                            >
                                Dashboard {dashboardRole.charAt(0).toUpperCase() + dashboardRole.slice(1)}
                            </a>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}