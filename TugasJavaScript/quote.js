// 1. Kumpulan data dalam bentuk Array of Objects
const daftarQuote = [
  { teks: "Konsistensi kecil setiap hari jauh lebih kuat daripada semangat sesaat.", kategori: "Belajar" },
  { teks: "Bug bukan musuh, tapi petunjuk untuk memahami cara kerja kode.", kategori: "Coding" },
  { teks: "Mulai saja dulu dari versi paling sederhana, lalu perbaiki bertahap.", kategori: "Produktivitas" },
  { teks: "Istirahat sejenak bukan menyerah, tapi mengisi ulang fokus.", kategori: "Keseimbangan" }
];

// 2. Fungsi memilih item acak dari array
function ambilQuoteAcak(data) {
  const indexAcak = Math.floor(Math.random() * data.length);
  return data[indexAcak];
}

// 3. Simulasi pengambilan data asinkron (misalnya seperti fetch API)
function muatDataDenganJeda(ms = 600) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(ambilQuoteAcak(daftarQuote));
    }, ms);
  });
}

// 4. Fungsi utama menjalankan program
async function tampilkanQuote() {
  console.log("Mengambil quote...");
  const hasil = await muatDataDenganJeda(600);
  console.log(`[${hasil.kategori}] "${hasil.teks}"`);
}

tampilkanQuote();