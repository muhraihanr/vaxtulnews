"use client";

import Navbar from "../../navbar/page";

export default function VisiMisi() {
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center px-4 pt-24 md:pt-28">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-3xl w-full p-8">
                    <h1 className="text-2xl font-bold mb-6 text-white text-center">
                        Visi & Misi SMKN 8 Jember
                    </h1>
                    <div className="mb-8">
                        <h2 className="text-lg font-semibold mb-2 text-white">
                            Visi
                        </h2>
                        <p className="text-white text-lg italic">
                            “Terwujudnya lulusan yang berprofil Pelajar Pancasila sehingga mampu bersaing di dunia kerja dan perguruan tinggi, serta tumbuh jiwa wirausaha.”
                        </p>
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold mb-2 text-white">
                            Misi
                        </h2>
                        <ul className="list-disc pl-6 text-white space-y-2 text-base">
                            <li>
                                Meningkatkan softskill peserta didik sesuai profil Pelajar Pancasila dan kebutuhan dunia kerja.
                            </li>
                            <li>
                                Mensinkronkan kurikulum dengan tuntutan serta perkembangan dunia industri.
                            </li>
                            <li>
                                Menerapkan pembelajaran berbasis proyek nyata yang berpusat pada peserta didik.
                            </li>
                            <li>
                                Meningkatkan kompetensi pendidik dan tenaga kependidikan sesuai perkembangan teknologi.
                            </li>
                            <li>
                                Membentuk kelas wirausaha untuk menumbuhkan jiwa entrepreneur siswa.
                            </li>
                            <li>
                                Menerapkan pengelolaan keuangan berbasis Badan Layanan Umum Daerah (BLUD).
                            </li>
                            <li>
                                Mengembangkan sarana prasarana serta lingkungan belajar sesuai standar pendidikan dan industri.
                            </li>
                            <li>
                                Menanamkan budaya kerja industri bagi seluruh warga sekolah.
                            </li>
                            <li>
                                Menjalin kemitraan dengan stakeholder melalui program Teaching Factory, pelatihan, magang, dan perekrutan lulusan.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}