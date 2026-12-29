# Mini Asset Management

Program CLI berbasis JavaScript dan Node.js untuk mengelola data inventaris barang sekolah menggunakan array of objects, function, dan array methods.

## Struktur Folder
- `README.md` — dokumentasi proyek
- `src/data.js` — data awal inventaris aset
- `src/assets.js` — fungsi operasi data, filter, pencarian, dan perhitungan
- `src/main.js` — skrip utama untuk menjalankan program

## Fitur
- Menampilkan seluruh data inventaris
- Menambahkan barang baru dengan ID unik
- Mencari barang berdasarkan ID
- Mengubah informasi barang
- Menghapus barang berdasarkan ID
- Memfilter barang berdasarkan kategori dan kondisi
- Menghitung total seluruh stok barang
- Menghitung total nilai inventaris (`harga x stok`)
- Menampilkan statistik jumlah barang berdasarkan kondisi

## Cara Menjalankan
Pastikan Node.js sudah terpasang, lalu dari folder `zahra` jalankan:

```bash
node .\mini-asset-management\src\main.js