// Tahap 3: Array
const daftarNamaBarang = [
  "Laptop Lab",
  "Proyektor",
  "Kursi Siswa",
  "Meja Siswa",
  "Whiteboard",
  "Printer",
  "Router WiFi",
  "Speaker",
  "Lemari Arsip",
  "Kamera CCTV"
];

const tampilkanBarang = (arr) => {
  console.log("=== DAFTAR NAMA BARANG ===");
  for (let i = 0; i < arr.length; i++) {
    console.log(`${i + 1}. ${arr[i]}`);
  }
  console.log(`Jumlah barang: ${arr.length}\n`);
};

tampilkanBarang(daftarNamaBarang);

// Tambah barang baru dengan push()
daftarNamaBarang.push("Kipas Angin");
console.log("Setelah push('Kipas Angin'):");
tampilkanBarang(daftarNamaBarang);

// Hapus barang berdasarkan index dengan splice()
const dihapus = daftarNamaBarang.splice(2, 1);
console.log(`Menghapus index ke-2 (${dihapus[0]}) dengan splice():`);
tampilkanBarang(daftarNamaBarang);

// Cari barang berdasarkan nama
const targetCari = "Printer";
const ditemukan = daftarNamaBarang.find((nama) => nama.toLowerCase() === targetCari.toLowerCase());
console.log(`Hasil cari "${targetCari}": ${ditemukan ? ditemukan : "Tidak ditemukan"}`);