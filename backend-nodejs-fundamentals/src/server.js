const http = require("http");
const { URL } = require("url");
const { bacaDataAset, tulisDataAset } = require("./file-practice");

const PORT = process.env.PORT || 3000;

function kirimJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

function bacaBodyJson(req) {
  return new Promise((resolve, reject) => {
    let rawBody = "";

    req.on("data", (chunk) => {
      rawBody += chunk.toString("utf-8");
    });

    req.on("end", () => {
      if (!rawBody.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(rawBody));
      } catch (err) {
        reject(new Error("Format JSON pada body tidak valid"));
      }
    });

    req.on("error", (err) => {
      reject(err);
    });
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // Endpoint info / kesehatan server
    if (method === "GET" && pathname === "/") {
      kirimJson(res, 200, {
        message: "Server inventaris aset berjalan",
        endpoints: [
          "GET /assets",
          "GET /assets/:id",
          "POST /assets",
          "PUT /assets/:id",
          "DELETE /assets/:id",
        ],
      });
      return;
    }

    // GET /assets (mendukung filter opsional ?category=... atau ?condition=...)
    if (method === "GET" && pathname === "/assets") {
      let assets = await bacaDataAset();
      const category = parsedUrl.searchParams.get("category");
      const condition = parsedUrl.searchParams.get("condition");

      if (category) {
        assets = assets.filter(
          (item) => String(item.category).toLowerCase() === category.toLowerCase()
        );
      }
      if (condition) {
        assets = assets.filter(
          (item) => String(item.condition).toLowerCase() === condition.toLowerCase()
        );
      }

      kirimJson(res, 200, { data: assets });
      return;
    }

    // Cek pola /assets/:id
    const matchId = pathname.match(/^\/assets\/(\d+)$/);

    // GET /assets/:id
    if (method === "GET" && matchId) {
      const id = Number(matchId[1]);
      const assets = await bacaDataAset();
      const asset = assets.find((item) => item.id === id);

      if (!asset) {
        kirimJson(res, 404, { error: `Aset dengan id ${id} tidak ditemukan` });
        return;
      }

      kirimJson(res, 200, { data: asset });
      return;
    }

    // POST /assets
    if (method === "POST" && pathname === "/assets") {
      const body = await bacaBodyJson(req);

      if (!body.name || !body.category) {
        kirimJson(res, 400, { error: "Field 'name' dan 'category' wajib diisi" });
        return;
      }

      const assets = await bacaDataAset();
      const nextId =
        assets.length > 0 ? Math.max(...assets.map((item) => Number(item.id) || 0)) + 1 : 1;

      const asetBaru = {
        id: nextId,
        name: String(body.name),
        category: String(body.category),
        price: Number(body.price) || 0,
        stock: Number(body.stock) || 0,
        condition: body.condition ? String(body.condition) : "Baik",
      };

      assets.push(asetBaru);
      await tulisDataAset(assets);
      kirimJson(res, 201, { message: "Aset berhasil ditambahkan", data: asetBaru });
      return;
    }

    // PUT /assets/:id
    if (method === "PUT" && matchId) {
      const id = Number(matchId[1]);
      const body = await bacaBodyJson(req);
      const assets = await bacaDataAset();
      const index = assets.findIndex((item) => item.id === id);

      if (index === -1) {
        kirimJson(res, 404, { error: `Aset dengan id ${id} tidak ditemukan` });
        return;
      }

      const updatedItem = {
        ...assets[index],
        ...(body.name !== undefined ? { name: String(body.name) } : {}),
        ...(body.category !== undefined ? { category: String(body.category) } : {}),
        ...(body.price !== undefined ? { price: Number(body.price) } : {}),
        ...(body.stock !== undefined ? { stock: Number(body.stock) } : {}),
        ...(body.condition !== undefined ? { condition: String(body.condition) } : {}),
        id: assets[index].id,
      };

      assets[index] = updatedItem;
      await tulisDataAset(assets);
      kirimJson(res, 200, { message: "Aset berhasil diperbarui", data: updatedItem });
      return;
    }

    // DELETE /assets/:id
    if (method === "DELETE" && matchId) {
      const id = Number(matchId[1]);
      const assets = await bacaDataAset();
      const index = assets.findIndex((item) => item.id === id);

      if (index === -1) {
        kirimJson(res, 404, { error: `Aset dengan id ${id} tidak ditemukan` });
        return;
      }

      const [deletedItem] = assets.splice(index, 1);
      await tulisDataAset(assets);
      kirimJson(res, 200, { message: "Aset berhasil dihapus", data: deletedItem });
      return;
    }

    // Route tidak ditemukan
    kirimJson(res, 404, { error: "Endpoint tidak ditemukan" });
  } catch (err) {
    const status = err.message && err.message.includes("JSON") ? 400 : 500;
    kirimJson(res, status, { error: err.message || "Terjadi kesalahan pada server" });
  }
});

server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});