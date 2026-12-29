const assets = [
  { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
  { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
  { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
  { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
  { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" }
];

console.log("=== TAHAP 1.1: Seluruh Data Inventaris ===");
console.log(assets);

console.log("\n=== TAHAP 1.2: Nama Barang Pertama ===");
console.log(assets[0].name);

console.log("\n=== TAHAP 1.3: Harga Barang Kedua ===");
console.log(assets[1].price);

console.log("\n=== TAHAP 1.4: Kondisi Barang Ketiga ===");
console.log(assets[2].condition);

console.log("\n=== TAHAP 1.5: Seluruh Nama Barang ===");
for (const item of assets) {
  console.log(item.name);
}

console.log("\n=== TAHAP 1.6: Barang, Kategori, dan Stok ===");
for (const item of assets) {
  console.log(`${item.name} | Kategori: ${item.category} | Stok: ${item.stock}`);
}

console.log("\n=== TAHAP 1.7: Jumlah Data Inventaris ===");
console.log(assets.length);

// ==========================================
// TAHAP 2: MENAMBAHKAN DATA
// ==========================================
function addAsset(newItem) {
  const isDuplicate = assets.some((item) => item.id === newItem.id);
  if (isDuplicate) {
    console.log(`Gagal menambahkan "${newItem.name}": ID ${newItem.id} sudah digunakan.`);
    return false;
  }

  assets.push(newItem);
  console.log(`Berhasil menambahkan "${newItem.name}" (ID: ${newItem.id}).`);
  return true;
}

console.log("\n=== TAHAP 2: Menambahkan Barang Baru ===");
addAsset({ id: 6, name: "Papan Tulis", category: "Furniture", price: 1200000, stock: 4, condition: "Baik" });
addAsset({ id: 7, name: "Router", category: "Elektronik", price: 950000, stock: 6, condition: "Baik" });
addAsset({ id: 8, name: "Lampu Belajar", category: "Elektronik", price: 250000, stock: 8, condition: "Baik" });


addAsset({ id: 1, name: "Laptop Cadangan", category: "Elektronik", price: 7000000, stock: 2, condition: "Baik" });

console.log("\n=== Seluruh Data Setelah Penambahan ===");
console.log(assets);

// ==========================================
// TAHAP 3: MENCARI DAN MEMFILTER DATA
// ==========================================
function findAssetById(id) {
  return assets.find((item) => item.id === id) || null;
}

function filterAssetsByCategory(category) {
  return assets.filter((item) => item.category.toLowerCase() === category.toLowerCase());
}

function filterAssetsByCondition(condition) {
  return assets.filter((item) => item.condition.toLowerCase() === condition.toLowerCase());
}

console.log("\n=== TAHAP 3.1: Cari Barang Berdasarkan ID (ID: 2) ===");
console.log(findAssetById(2));

console.log("\n=== TAHAP 3.2: Filter Kategori 'Elektronik' ===");
console.log(filterAssetsByCategory("Elektronik"));

console.log("\n=== TAHAP 3.3: Filter Kondisi 'Baik' ===");
console.log(filterAssetsByCondition("Baik"));

// ==========================================
// TAHAP 4: MEMPERBARUI DATA (UPDATE)
// ==========================================
function updateAsset(id, updates) {
  const target = assets.find((item) => item.id === id);
  if (!target) {
    console.log(`Gagal memperbarui: Barang dengan ID ${id} tidak ditemukan.`);
    return false;
  }

  Object.assign(target, updates);
  console.log(`Berhasil memperbarui barang ID ${id} ("${target.name}").`);
  return true;
}

console.log("\n=== TAHAP 4: Memperbarui Stok dan Kondisi ===");
updateAsset(2, { condition: "Perlu Perbaikan", stock: 3 });
updateAsset(4, { stock: 20 });
updateAsset(99, { stock: 1 }); 

console.log("\n=== Seluruh Data Setelah Update ===");
console.log(assets);

// ==========================================
// TAHAP 5: MENGHAPUS DATA (DELETE)
// ==========================================
function deleteAsset(id) {
  const index = assets.findIndex((item) => item.id === id);
  if (index === -1) {
    console.log(`Gagal menghapus: Barang dengan ID ${id} tidak ditemukan.`);
    return false;
  }

  const [removed] = assets.splice(index, 1);
  console.log(`Berhasil menghapus barang ID ${id} ("${removed.name}").`);
  return true;
}

console.log("\n=== TAHAP 5: Menghapus Barang ID 3 ===");
deleteAsset(3);
deleteAsset(99); 
console.log("\n=== Seluruh Data Setelah Hapus ===");
console.log(assets);

// ==========================================
// TAHAP 6: RINGKASAN / LAPORAN INVENTARIS
// ==========================================
function getInventorySummary(items) {
  const totalJenisBarang = items.length;
  const totalUnitStok = items.reduce((sum, item) => sum + item.stock, 0);
  const totalNilaiAset = items.reduce(
    (sum, item) => sum + item.price * item.stock,
    0
  );

  const ringkasanKategori = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.stock;
    return acc;
  }, {});

  const ringkasanKondisi = items.reduce((acc, item) => {
    acc[item.condition] = (acc[item.condition] || 0) + 1;
    return acc;
  }, {});

  return {
    totalJenisBarang,
    totalUnitStok,
    totalNilaiAset,
    ringkasanKategori,
    ringkasanKondisi,
  };
}

console.log("\n=== TAHAP 6: Ringkasan Inventaris Akhir ===");
console.log(getInventorySummary(assets));