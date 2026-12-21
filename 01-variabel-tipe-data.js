// Tahap 1: Variabel dan Tipe Data
const item1Name = "Proyektor LCD";
const item1Code = "ELK-001";
const item1Category = "Elektronik";
let item1Price = 3500000;
let item1IsGoodCondition = true;

const item2Name = "Meja Guru";
const item2Code = "MBL-002";
const item2Category = "Meubel";
let item2Price = 750000;
let item2IsGoodCondition = true;

const item3Name = "Papan Tulis Whiteboard";
const item3Code = "ATK-003";
const item3Category = "Perlengkapan Kelas";
let item3Price = 450000;
let item3IsGoodCondition = false;

console.log("=== DAFTAR BARANG AWAL ===");
console.log(`Barang 1: ${item1Name} [${item1Code}] | Kategori: ${item1Category} | Harga: Rp${item1Price} | Kondisi Baik: ${item1IsGoodCondition}`);
console.log(`Barang 2: ${item2Name} [${item2Code}] | Kategori: ${item2Category} | Harga: Rp${item2Price} | Kondisi Baik: ${item2IsGoodCondition}`);
console.log(`Barang 3: ${item3Name} [${item3Code}] | Kategori: ${item3Category} | Harga: Rp${item3Price} | Kondisi Baik: ${item3IsGoodCondition}`);

const totalHarga = item1Price + item2Price + item3Price;
console.log(`Total harga 3 barang: Rp${totalHarga}`);