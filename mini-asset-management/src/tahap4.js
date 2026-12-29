// Tahap 4: Object & Array of Objects
const assets = [
  { id: "AST-01", name: "Laptop Lab", category: "Elektronik", price: 6500000, stock: 10, condition: "baik" },
  { id: "AST-02", name: "Proyektor LCD", category: "Elektronik", price: 3500000, stock: 3, condition: "baik" },
  { id: "AST-03", name: "Kursi Siswa", category: "Meubel", price: 250000, stock: 30, condition: "baik" },
  { id: "AST-04", name: "Meja Siswa", category: "Meubel", price: 400000, stock: 25, condition: "rusak" },
  { id: "AST-05", name: "Whiteboard", category: "Kelas", price: 500000, stock: 6, condition: "baik" },
  { id: "AST-06", name: "Printer Laser", category: "Elektronik", price: 2200000, stock: 2, condition: "rusak" },
  { id: "AST-07", name: "Router WiFi", category: "Jaringan", price: 850000, stock: 4, condition: "baik" },
  { id: "AST-08", name: "Speaker Aktif", category: "Audio", price: 1200000, stock: 2, condition: "baik" },
  { id: "AST-09", name: "Lemari Arsip", category: "Meubel", price: 1500000, stock: 5, condition: "baik" },
  { id: "AST-10", name: "Kamera CCTV", category: "Keamanan", price: 950000, stock: 0, condition: "rusak" }
];

// Ubah stock atau condition salah satu barang
assets[3].condition = "baik";
assets[9].stock = 2;

// Tambah property baru pada object
assets.forEach((item) => {
  item.location = "Gedung Utama";
});

console.log("=== DATA OBJECT BARANG ===");
for (const item of assets) {
  console.log(
    `ID: ${item.id} | Nama: ${item.name} | Kategori: ${item.category} | Harga: Rp${item.price} | Stok: ${item.stock} | Kondisi: ${item.condition} | Lokasi: ${item.location}`
  );
}