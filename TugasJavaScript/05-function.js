// Tahap 5: Function
let inventory = [
  { id: "AST-01", name: "Laptop Lab", category: "Elektronik", price: 6500000, stock: 10, condition: "baik" },
  { id: "AST-02", name: "Proyektor LCD", category: "Elektronik", price: 3500000, stock: 3, condition: "rusak" }
];

function showAllItems(list) {
  if (list.length === 0) {
    console.log("Inventaris kosong.");
    return;
  }
  list.forEach((item, index) => {
    console.log(`${index + 1}. [${item.id}] ${item.name} - ${item.category} - Rp${item.price} - Stok: ${item.stock} (${item.condition})`);
  });
}

function addItem(list, newItem) {
  if (!newItem || !newItem.id || !newItem.name) {
    return { ok: false, message: "Data barang tidak valid (id dan name wajib diisi)." };
  }
  const exists = list.some((item) => item.id === newItem.id);
  if (exists) {
    return { ok: false, message: `ID ${newItem.id} sudah digunakan.` };
  }
  list.push(newItem);
  return { ok: true, message: `Barang ${newItem.name} berhasil ditambahkan.` };
}

const findItemById = (list, id) => list.find((item) => item.id === id) || null;

function updateItem(list, id, updatedFields) {
  const target = findItemById(list, id);
  if (!target) {
    return { ok: false, message: `Barang dengan ID ${id} tidak ditemukan.` };
  }
  Object.assign(target, updatedFields);
  return { ok: true, message: `Barang ${id} berhasil diperbarui.`, data: target };
}

function deleteItemById(list, id) {
  const index = list.findIndex((item) => item.id === id);
  if (index === -1) {
    return { ok: false, message: `Barang dengan ID ${id} tidak ditemukan.` };
  }
  const [removed] = list.splice(index, 1);
  return { ok: true, message: `Barang ${removed.name} (${id}) berhasil dihapus.` };
}

console.log("--- Awal ---");
showAllItems(inventory);

console.log("\n--- Tambah ---");
console.log(addItem(inventory, { id: "AST-03", name: "Kursi Guru", category: "Meubel", price: 450000, stock: 5, condition: "baik" }));

console.log("\n--- Cari ---");
console.log(findItemById(inventory, "AST-02"));
console.log(findItemById(inventory, "AST-99"));

console.log("\n--- Ubah ---");
console.log(updateItem(inventory, "AST-02", { condition: "baik", stock: 4 }));

console.log("\n--- Hapus ---");
console.log(deleteItemById(inventory, "AST-01"));

console.log("\n--- Akhir ---");
showAllItems(inventory);