// Tahap 6: Array Methods dan Callback
const items = [
  { id: "AST-01", name: "Laptop Lab", category: "Elektronik", price: 6500000, stock: 5, condition: "baik" },
  { id: "AST-02", name: "Proyektor LCD", category: "Elektronik", price: 3500000, stock: 2, condition: "rusak" },
  { id: "AST-03", name: "Kursi Siswa", category: "Meubel", price: 250000, stock: 0, condition: "baik" },
  { id: "AST-04", name: "Printer", category: "Elektronik", price: 2000000, stock: 1, condition: "rusak" }
];

// 1. forEach() dengan function biasa
console.log("=== 1. SEMUA BARANG (forEach) ===");
items.forEach(function (item, idx) {
  console.log(`${idx + 1}. ${item.name} (${item.condition}) - Stok: ${item.stock}`);
});

// 2. map() dengan arrow function
const itemNames = items.map((item) => item.name);
console.log("\n=== 2. NAMA BARANG (map) ===", itemNames);

// 3. filter() untuk kondisi rusak
const brokenItems = items.filter((item) => item.condition === "rusak");
console.log("\n=== 3. BARANG RUSAK (filter) ===", brokenItems);

// 4. find() berdasarkan ID
const foundItem = items.find((item) => item.id === "AST-03");
console.log("\n=== 4. CARI ID AST-03 (find) ===", foundItem);

// 5. some() untuk stok 0
const hasZeroStock = items.some((item) => item.stock === 0);
console.log("\n=== 5. ADA STOK 0? (some) ===", hasZeroStock);

// 6. reduce() untuk total nilai inventaris (price * stock)
const totalValue = items.reduce((acc, item) => acc + item.price * item.stock, 0);
console.log("\n=== 6. TOTAL NILAI INVENTARIS (reduce) ===", `Rp${totalValue}`);