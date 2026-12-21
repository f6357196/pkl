const assets = [
  { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
  { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
  { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
  { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
  { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" }
];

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