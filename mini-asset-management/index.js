// Data awal inventaris sekolah (sudah dirapikan sintaksnya)
const assets = [
  { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
  { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
  { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
  { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
  { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" }
];

// 1. Tampilkan seluruh data inventaris
console.log("=== 1. Seluruh Data Inventaris ===");
console.log(assets);

// 2. Tampilkan nama barang pertama (index ke-0)
console.log("\n=== 2. Nama Barang Pertama ===");
console.log(assets[0].name);

// 3. Tampilkan harga barang kedua (index ke-1)
console.log("\n=== 3. Harga Barang Kedua ===");
console.log(assets[1].price);

// 4. Tampilkan kondisi barang ketiga (index ke-2)
console.log("\n=== 4. Kondisi Barang Ketiga ===");
console.log(assets[2].condition);

// 5. Tampilkan seluruh nama barang menggunakan perulangan
console.log("\n=== 5. Seluruh Nama Barang ===");
for (const item of assets) {
  console.log(item.name);
}

// 6. Tampilkan seluruh barang beserta kategori dan stoknya
console.log("\n=== 6. Barang, Kategori, dan Stok ===");
for (const item of assets) {
  console.log(`${item.name} | Kategori: ${item.category} | Stok: ${item.stock}`);
}

// 7. Tampilkan jumlah seluruh data inventaris
console.log("\n=== 7. Jumlah Data Inventaris ===");
console.log(assets.length);