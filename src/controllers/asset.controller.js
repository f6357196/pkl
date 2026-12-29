const assets = require("../data/assets");

function validateAssetInput(body, isCreate = true) {
  const errors = [];
  const { id, name, category, price, stock, condition } = body;

  if (!isCreate && id !== undefined) {
    errors.push("id tidak boleh diubah melalui PATCH.");
  }

  if (isCreate) {
    if (id === undefined || id === null || typeof id !== "number" || !Number.isInteger(id) || id <= 0) {
      errors.push("id wajib diisi berupa angka bulat positif.");
    } else if (assets.some((item) => item.id === id)) {
      errors.push(`id ${id} sudah digunakan (tidak boleh duplikat).`);
    }
  }

  if (isCreate || name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      errors.push("name wajib diisi dan berupa string.");
    }
  }

  if (isCreate || category !== undefined) {
    if (typeof category !== "string" || category.trim() === "") {
      errors.push("category wajib diisi dan berupa string.");
    }
  }

  if (isCreate || price !== undefined) {
    if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
      errors.push("price harus berupa angka >= 0.");
    }
  }

  if (isCreate || stock !== undefined) {
    if (typeof stock !== "number" || !Number.isInteger(stock) || stock < 0) {
      errors.push("stock harus berupa angka bulat >= 0.");
    }
  }

  if (isCreate || condition !== undefined) {
    if (typeof condition !== "string" || condition.trim() === "") {
      errors.push("condition wajib diisi.");
    }
  }

  return errors;
}

// GET /assets (mendukung ?category=... dan ?condition=...)
exports.getAllAssets = (req, res) => {
  const { category, condition } = req.query;
  let result = assets;

  if (category) {
    result = result.filter(
      (item) => item.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (condition) {
    result = result.filter(
      (item) => item.condition.toLowerCase() === String(condition).toLowerCase()
    );
  }

  res.status(200).json(result);
};

// GET /assets/:id
exports.getAssetById = (req, res) => {
  const id = Number(req.params.id);
  const asset = assets.find((item) => item.id === id);

  if (!asset) {
    return res.status(404).json({ message: `Asset dengan id ${req.params.id} tidak ditemukan.` });
  }

  res.status(200).json(asset);
};

// POST /assets
exports.createAsset = (req, res) => {
  const errors = validateAssetInput(req.body, true);
  if (errors.length > 0) {
    return res.status(400).json({ message: "Input tidak valid.", errors });
  }

  const newAsset = {
    id: req.body.id,
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    price: req.body.price,
    stock: req.body.stock,
    condition: req.body.condition.trim()
  };

  assets.push(newAsset);
  res.status(201).json({ message: "Data berhasil ditambahkan.", data: newAsset });
};

// PATCH /assets/:id
exports.updateAsset = (req, res) => {
  const id = Number(req.params.id);
  const index = assets.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Asset dengan id ${req.params.id} tidak ditemukan.` });
  }

  const errors = validateAssetInput(req.body, false);
  if (errors.length > 0) {
    return res.status(400).json({ message: "Input tidak valid.", errors });
  }

  const current = assets[index];
  const updatedAsset = {
    ...current,
    ...(req.body.name !== undefined && { name: req.body.name.trim() }),
    ...(req.body.category !== undefined && { category: req.body.category.trim() }),
    ...(req.body.price !== undefined && { price: req.body.price }),
    ...(req.body.stock !== undefined && { stock: req.body.stock }),
    ...(req.body.condition !== undefined && { condition: req.body.condition.trim() }),
    id: current.id
  };

  assets[index] = updatedAsset;
  res.status(200).json({ message: "Data berhasil diperbarui.", data: updatedAsset });
};

// DELETE /assets/:id
exports.deleteAsset = (req, res) => {
  const id = Number(req.params.id);
  const index = assets.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Asset dengan id ${req.params.id} tidak ditemukan.` });
  }

  const [deleted] = assets.splice(index, 1);
  res.status(200).json({ message: "Data berhasil dihapus.", data: deleted });
};