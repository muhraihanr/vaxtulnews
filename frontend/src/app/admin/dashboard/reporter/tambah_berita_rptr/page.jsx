"use client";

import TambahBerita from "../../tambah_berita/page";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function TambahBeritaReporter() {
    const router = useRouter();

    // Fungsi ini akan dipanggil setelah berita berhasil ditambah
    const handleSuccess = () => {
        Swal.fire({
            title: "Berhasil!",
            text: "Berita berhasil ditambahkan.",
            icon: "success",
            confirmButtonText: "OK"
        }).then(() => {
            router.push("/admin/dashboard/reporter");
        });
    };

    // Pastikan komponen TambahBerita menerima prop onSuccess dan Swal jika dibutuhkan
    return <TambahBerita onSuccess={handleSuccess} role="reporter" Swal={Swal} />;
}