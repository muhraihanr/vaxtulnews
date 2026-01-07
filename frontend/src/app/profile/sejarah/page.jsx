"use client";

import Navbar from "../../navbar/page";

export default function SejarahSingkat() {
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center px-4 pt-24 md:pt-28">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-3xl w-full p-8 flex flex-col items-center">
                    <div className="w-full mb-8 flex flex-col items-start">
                        <h1 className="text-lg font-semibold text-left text-blue-700 dark:text-blue-300 mb-4">
                            Sejarah Singkat SMKN 8 Jember
                        </h1>
                        <img
                            src="/img/sekolah.jpg"
                            alt="SMKN 8 Jember"
                            className="w-full h-96 object-cover rounded-lg"
                        />
                    </div>
                    <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed text-justify w-full">
                        SMKN 8 Jember awalnya bernama SMKN 1 Semboro. Berdirinya sekolah
                        ini mengacu pada surat permohonan Kepala Dinas Pendidikan Kabupaten
                        Jember tanggal 25 Agustus 2008 nomor : 421.3/3342/ 436.316/2008
                        tentang permohonan rekomendasi pendirian lembaga sekolah baru tingkat
                        SMK di Kecamatan Semboro. Pada tahun pertama dimulainya proses
                        kegiatan belajar dan mengajar yaitu tahun pelajaran 2008/2009,
                        kegiatan belajar mengajar awalnya bertempat di gedung barat SMP Negeri
                        4 Tanggul, Kecamatan Semboro. Sebagian besar guru yang mengajar pada
                        waktu itu adalah guru SMP Negeri 4 Tanggul. Kepala Sekolah pertama
                        yang memimpin SMKN 1 Semboro adalah Drs. Suprayitno, menjelang
                        dilaksanakannya penerimaan peserta didik baru (ppdb) tahun pelajaran
                        2009/2010 diputuskan untuk pindah ke gedung smk negeri 1 semboro yang
                        baru selesai dibangun. Lokasi gedung unit sekolah baru ini terletak di
                        Jl. Pelita No. 27, desa Sidomekar. Pada saat itu SMKN 1 Semboro telah
                        memiliki : 5 ruang kelas, 1 ruang bengkel praktek program keahlian
                        Teknik Otomotif, 1 ruang praktek program keahlian Teknik Komputer Dan
                        Informatika dan 1 ruang praktek Agribisnis Produksi Tanaman, akan
                        tetapi belum memiliki peralatan praktek.
                    </p>
                </div>
            </div>
        </>
    );
}