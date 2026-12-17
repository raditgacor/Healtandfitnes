
// Daftar tips kesehatan
let daftarTips = [
    "Minumlah air putih yang cukup setiap hari.",
    "Lakukan olahraga secara rutin.",
    "Jangan lupa melakukan pemanasan sebelum olahraga.",
    "Konsumsi buah dan sayuran setiap hari.",
    "Tidurlah dengan cukup agar tubuh tetap sehat.",
    "Jangan terlalu sering mengonsumsi makanan cepat saji.",
    "Berikan waktu istirahat untuk tubuh setelah latihan."
];

// Nomor tips
let nomor = 0;

// Fungsi mengganti tips
function gantiTips() {

    document.getElementById("isiTips").innerHTML =
        daftarTips[nomor];

    nomor++;

    if (nomor >= daftarTips.length) {
        nomor = 0;
    }

}
