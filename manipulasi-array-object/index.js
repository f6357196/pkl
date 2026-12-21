const assets = [
  { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
  { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
  { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
  { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
  { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" }
];

// === TAHAP 1: MEMAHAMI ARRAY OF OBJECTS ===
console.log("=== 1. Seluruh Data Inventaris ===");
console.log(assets);

console.log("=== 2. Nama Barang Pertama ===");
console.log(assets[0].name);

console.log("=== 3. Harga Barang Kedua ===");
console.log(assets[1].price);

console.log("=== 4. Kondisi Barang Ketiga ===");
console.log(assets[2].condition);

console.log("=== 5. Seluruh Nama Barang ===");
assets.forEach((item) => {
  console.log(item.name);
});

console.log("=== 6. Barang, Kategori, dan Stok ===");
assets.forEach((item) => {
  console.log(`${item.name} | Kategori: ${item.category} | Stok: ${item.stock}`);
});

console.log("=== 7. Jumlah Seluruh Data Inventaris ===");
console.log(assets.length);

// === TAHAP 2: MENAMBAHKAN DATA ===
console.log("=== Tahap 2: Tambah Data Baru ===");

function tambahBarang(barangBaru) {
  const sudahAda = assets.some((item) => item.id === barangBaru.id);
  if (sudahAda) {
    console.log(`Gagal menambah: ID ${barangBaru.id} sudah digunakan.`);
    return;
  }
  assets.push(barangBaru);
  console.log(`Berhasil menambah: ${barangBaru.name} (ID: ${barangBaru.id})`);
}

tambahBarang({ id: 6, name: "Papan Tulis", category: "Furniture", price: 650000, stock: 6, condition: "Baik" });
tambahBarang({ id: 7, name: "Speaker Aktif", category: "Elektronik", price: 1200000, stock: 4, condition: "Baik" });
tambahBarang({ id: 8, name: "Lemari Arsip", category: "Furniture", price: 1800000, stock: 2, condition: "Perlu Perbaikan" });

// Uji coba ID duplikat
tambahBarang({ id: 1, name: "Laptop Cadangan", category: "Elektronik", price: 7000000, stock: 3, condition: "Baik" });

console.log("=== Seluruh Data Setelah Penambahan ===");
console.log(assets);

// === TAHAP 3: MENGUBAH DATA OBJECT ===
console.log("=== Tahap 3: Mengubah Data Object ===");

function ubahBarangById(id, perubahan) {
  const barang = assets.find((item) => item.id === id);
  if (!barang) {
    console.log(`Barang dengan ID ${id} tidak ditemukan.`);
    return;
  }

  console.log("Sebelum diubah:", { ...barang });

  if (perubahan.name !== undefined) barang.name = perubahan.name;
  if (perubahan.price !== undefined) barang.price = perubahan.price;
  if (perubahan.stock !== undefined) barang.stock = perubahan.stock;
  if (perubahan.condition !== undefined) barang.condition = perubahan.condition;

  console.log("Sesudah diubah:", { ...barang });
}

ubahBarangById(1, { name: "Laptop Lenovo", stock: 8 });
ubahBarangById(2, { condition: "Perlu Perbaikan", price: 4200000 });
ubahBarangById(99, { name: "Barang Tidak Ada" });

console.log("=== Seluruh Data Setelah Perubahan ===");
console.log(assets);