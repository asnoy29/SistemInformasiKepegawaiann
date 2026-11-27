
// =====================================
// DATA AWAL PEGAWAI
// SISTEM INFORMASI KEPEGAWAIAN
// =====================================

const namaPegawai = [
    "Andi Pratama", "Budi Santoso", "Citra Lestari",
    "Dewi Anggraini", "Eko Saputra", "Fitri Handayani",
    "Gilang Ramadhan", "Hendra Wijaya", "Indah Permata",
    "Joko Susanto", "Kartika Sari", "Lukman Hakim",
    "Maya Putri", "Nanda Saputra", "Olivia Natalia",
    "Putra Wijaya", "Qori Azzahra", "Rizky Firmansyah",
    "Siti Rahmawati", "Tono Setiawan", "Umar Faruq",
    "Vina Amelia", "Wahyu Hidayat", "Xavier Adrian",
    "Yuni Astuti", "Zainal Abidin", "Agus Kurniawan",
    "Bella Safitri", "Chandra Wijaya", "Dina Maharani",
    "Erwin Setiawan", "Farhan Akbar", "Gita Puspita",
    "Hasan Basri", "Intan Sari", "Jefri Kurnia",
    "Kezia Natalia", "Leo Saputra", "Mira Anggraini",
    "Niko Prasetyo", "Oktavia Putri", "Pandu Wijaya",
    "Rani Amelia", "Surya Darma", "Tika Lestari",
    "Viktor Manalu", "Wulan Sari", "Yusuf Maulana",
    "Zahra Aulia", "Arman Setiawan"
];

const daftarJabatan = [
    "Direktur",
    "Manager",
    "Supervisor",
    "Staff Administrasi",
    "Staff Keuangan",
    "Staff IT",
    "Staff HRD",
    "Staff Operasional"
];

const daftarDepartemen = [
    "Administrasi",
    "Keuangan",
    "Teknologi Informasi",
    "HRD",
    "Operasional"
];

const dataAwalPegawai = namaPegawai.map((nama, index) => {
    const nomor = index + 1;
    const jabatan = daftarJabatan[index % daftarJabatan.length];

    return {
        id: `PGW${String(nomor).padStart(3, "0")}`,
        nama: nama,
        gender: index % 2 === 0 ? "Laki-laki" : "Perempuan",
        jabatan: jabatan,
        departemen: daftarDepartemen[index % daftarDepartemen.length],
        email: `pegawai${nomor}@example.com`,
        telepon: `0812345678${String(nomor).padStart(2, "0")}`,
        tanggalMasuk: `202${2 + (index % 4)}-${String((index % 12) + 1).padStart(2, "0")}-10`,
        status: index % 10 === 0 ? "Nonaktif" : "Aktif"
    };
});
