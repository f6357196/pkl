const fs = require("fs/promises");
const path = require("path");

// Mengarah ke ../data/assets.json relatif terhadap lokasi file src/file-practice.js
const dataFilePath = path.join(__dirname, "..", "data", "assets.json");

// 1. Membaca isi file JSON dan mengubahnya menjadi array/objek JavaScript
async function bacaDataAset() {
  const rawContent = await fs.readFile(dataFilePath, "utf-8");
  const assets = JSON.parse(rawContent);
  return assets;
}

// 2. Menulis ulang seluruh data array ke file JSON dengan format rapi (indentasi 2 spasi)
async function tulisDataAset(assets) {
  const formattedJson = JSON.stringify(assets, null, 2) + "\n";
  await fs.writeFile(dataFilePath, formattedJson, "utf-8");
}

// 3. Contoh operasi baca, tambah item baru, lalu baca kembali
async function jalankanLatihanFile() {
  try {
    console.log("=== 1. Baca Data Awal ===");
    const assets = await bacaDataAset();
    console.log(assets);

    console.log("\n=== 2. Tambah Aset Baru & Simpan ke File ===");
    const nextId =
      assets.length > 0 ? Math.max(...assets.map((item) => item.id)) + 1 : 1;

    const asetBaru = {
      id: nextId,
      name: "Kursi Lab",
      category: "Furniture",
      price: 450000,
      stock: 8,
      condition: "Baik",
    };

    const updatedAssets = [...assets, asetBaru];
    await tulisDataAset(updatedAssets);
    console.log("Aset baru berhasil disimpan:", asetBaru);

    console.log("\n=== 3. Verifikasi Isi File Terbaru ===");
    const latestAssets = await bacaDataAset();
    console.log(latestAssets);
  } catch (error) {
    console.error("Terjadi error saat mengelola file:", error.message);
  }
}

jalankanLatihanFile();

module.exports = {
  dataFilePath,
  bacaDataAset,
  tulisDataAset,
};