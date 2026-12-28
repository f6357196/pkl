function langkahSatu() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Langkah 1 selesai (500ms)");
    }, 500);
  });
}

function langkahDua() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Langkah 2 selesai (800ms)");
    }, 800);
  });
}

function langkahTiga(harusGagal = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (harusGagal) {
        reject(new Error("Langkah 3 gagal dijalankan"));
      } else {
        resolve("Langkah 3 selesai (600ms)");
      }
    }, 600);
  });
}

// 1. Menjalankan dengan .then() dan .catch()
console.log("--- Versi .then() / .catch() ---");
langkahSatu()
  .then((res1) => {
    console.log(res1);
    return langkahDua();
  })
  .then((res2) => {
    console.log(res2);
    return langkahTiga(false);
  })
  .then((res3) => {
    console.log(res3);
  })
  .catch((err) => {
    console.error("Error:", err.message);
  });

// 2. Perbandingan tanpa await vs dengan await + try/catch
async function jalankanAsyncAwait() {
  setTimeout(() => {
    console.log("\n--- Perbandingan Tanpa await vs Dengan await ---");

    console.log("Tanpa await - sebelum panggil:");
    langkahSatu().then((hasil) => console.log("Tanpa await - hasil Promise:", hasil));
    console.log("Tanpa await - baris setelah panggil");
  }, 2200);

  setTimeout(async () => {
    console.log("\nDengan await - mulai:");
    try {
      const r1 = await langkahSatu();
      console.log(r1);
      const r2 = await langkahDua();
      console.log(r2);
      const r3 = await langkahTiga(false);
      console.log(r3);
    } catch (error) {
      console.error("Tertangkap try/catch:", error.message);
    }
  }, 3500);
}

// 3. Simulasi mengambil data inventaris (jeda 2 detik)
function ambilDataInventaris() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Laptop", stock: 5 },
        { id: 2, name: "Proyektor", stock: 2 },
        { id: 3, name: "Meja", stock: 10 },
      ]);
    }, 2000);
  });
}

async function simulasiInventaris() {
  console.log("\nMengambil data inventaris (tunggu 2 detik)...");
  try {
    const data = await ambilDataInventaris();
    console.log("Data inventaris diterima:", data);
    jalankanAsyncAwait();
  } catch (err) {
    console.error("Gagal ambil inventaris:", err.message);
  }
}

simulasiInventaris();
