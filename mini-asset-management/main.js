import { initialAssets } from "./data.js";
import {
  getAllAssets,
  addAsset,
  findAssetById,
  updateAsset,
  deleteAssetById,
  filterAssetsByCategory,
  filterAssetsByCondition,
  getTotalStock,
  getTotalInventoryValue,
  getConditionStats,
} from "./assets.js";

console.log("=== Daftar Semua Aset ===");
getAllAssets(initialAssets).forEach((item, index) => {
  console.log(
    `${index + 1}. [${item.id}] ${item.name} (${item.category}) - Rp${item.price} | Stok: ${item.stock} | Kondisi: ${item.condition}`
  );
});

const addResult = addAsset(initialAssets, {
  id: "AST-004",
  name: "Kamera DSLR",
  category: "Elektronik",
  price: 4500000,
  stock: 2,
  condition: "Baik",
});
console.log("=== Tambah Aset Baru ===");
console.log(addResult.error || "Berhasil ditambahkan.");
console.log(addResult.data);

console.log("=== Uji Tambah ID Duplikat (AST-004) ===");
const duplicateResult = addAsset(addResult.data, {
  id: "AST-004",
  name: "Kamera Cadangan",
  category: "Elektronik",
  price: 3000000,
  stock: 1,
  condition: "Baik",
});
console.log(duplicateResult.error || "Berhasil ditambahkan.");

console.log("=== Cari Aset AST-002 ===");
console.log(findAssetById(addResult.data, "AST-002"));

console.log("=== Uji Cari ID Tidak Ditemukan (AST-999) ===");
console.log(findAssetById(addResult.data, "AST-999") || "Aset tidak ditemukan.");

const updateResult = updateAsset(addResult.data, "AST-002", {
  stock: 6,
  condition: "Rusak",
});
console.log("=== Ubah Informasi Aset AST-002 ===");
console.log(updateResult.error || "Berhasil diubah.");
console.log(findAssetById(updateResult.data, "AST-002"));

console.log("=== Filter Kategori Elektronik ===");
console.log(filterAssetsByCategory(updateResult.data, "Elektronik"));

console.log("=== Filter Kondisi Rusak ===");
console.log(filterAssetsByCondition(updateResult.data, "Rusak"));

console.log("=== Total Seluruh Stok Barang ===");
console.log(getTotalStock(updateResult.data));

console.log("=== Total Nilai Inventaris (Harga x Stok) ===");
console.log(getTotalInventoryValue(updateResult.data));

console.log("=== Statistik Jumlah Barang Berdasarkan Kondisi ===");
console.log(getConditionStats(updateResult.data));

const deleteResult = deleteAssetById(updateResult.data, "AST-003");
console.log("=== Hapus Aset AST-003 ===");
console.log(deleteResult.error || "Berhasil dihapus.");
console.log(deleteResult.data);