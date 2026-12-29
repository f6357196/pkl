const express = require("express");
const assetRoutes = require("./routes/asset.routes");

const app = express();
const PORT = 3000;

app.use(express.json());

// Middleware logger untuk setiap request
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/", (req, res) => {
  res.status(200).send("Server REST API Inventaris Sekolah aktif.");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server sehat" });
});

app.use("/assets", assetRoutes);

// Penanganan endpoint yang tidak ditemukan (404)
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint tidak ditemukan." });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});