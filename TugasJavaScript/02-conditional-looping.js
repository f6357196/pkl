// Tahap 2: Conditional dan Looping
const barang = [
  { nama: "Proyektor LCD", harga: 3500000, kondisi: "baik" },
  { nama: "Meja Guru", harga: 750000, kondisi: "baik" },
  { nama: "Papan Tulis", harga: 450000, kondisi: "rusak" },
  { nama: "Spidol Boardmarker", harga: 15000, kondisi: "baik" }
];

function getKategoriHarga(harga) {
  if (harga < 100000) {
    return "murah";
  } else if (harga <= 1000000) {
    return "sedang";
  } else {
    return "mahal";
  }
}

console.log("=== DAFTAR BARANG & STATUS ===");
for (let i = 0; i < barang.length; i++) {
  const item = barang[i];
  const status = item.kondisi === "baik" ? "Siap dipakai" : "Perlu perbaikan";
  const kategoriHarga = getKategoriHarga(item.harga);
  console.log(`${i + 1}. ${item.nama} | Rp${item.harga} (${kategoriHarga}) | Kondisi: ${item.kondisi} -> ${status}`);
}

console.log("\n=== CONTOH LOOP WHILE ===");
let idx = 0;
while (idx < barang.length) {
  console.log(`Cek ke-${idx + 1}: ${barang[idx].nama}`);
  idx++;
}

console.log("\n=== CONTOH MENU SWITCH ===");
const pilihanMenu = 1;
switch (pilihanMenu) {
  case 1:
    console.log("Menu 1 dipilih: Tampilkan semua barang.");
    break;
  case 2:
    console.log("Menu 2 dipilih: Filter barang rusak.");
    break;
  case 3:
    console.log("Menu 3 dipilih: Hitung total nilai.");
    break;
  default:
    console.log("Pilihan menu tidak valid.");
}