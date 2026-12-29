export function getAllAssets(assets) {
  if (!Array.isArray(assets)) return [];
  return assets;
}

export function addAsset(assets, newAsset) {
  if (!Array.isArray(assets) || !newAsset || typeof newAsset !== "object") {
    return { error: "Input data aset tidak valid.", data: assets || [] };
  }

  const { id, name, category, price, stock, condition } = newAsset;
  if (
    !id ||
    !name ||
    !category ||
    typeof price !== "number" ||
    price < 0 ||
    typeof stock !== "number" ||
    stock < 0 ||
    !condition
  ) {
    return {
      error: "Pastikan id, name, category, price, stock, dan condition terisi valid.",
      data: assets,
    };
  }

  const isDuplicate = assets.some(
    (item) => item.id.toLowerCase() === String(id).toLowerCase()
  );
  if (isDuplicate) {
    return { error: `ID "${id}" sudah digunakan.`, data: assets };
  }

  return {
    error: null,
    data: [...assets, { id, name, category, price, stock, condition }],
  };
}

export function findAssetById(assets, id) {
  if (!Array.isArray(assets) || !id) return null;
  return (
    assets.find((item) => item.id.toLowerCase() === String(id).toLowerCase()) ||
    null
  );
}

export function updateAsset(assets, id, updates) {
  if (!Array.isArray(assets) || !id || !updates || typeof updates !== "object") {
    return { error: "Input ubah aset tidak valid.", data: assets || [] };
  }

  const exists = assets.some(
    (item) => item.id.toLowerCase() === String(id).toLowerCase()
  );
  if (!exists) {
    return { error: `Aset dengan ID "${id}" tidak ditemukan.`, data: assets };
  }

  const updated = assets.map((item) =>
    item.id.toLowerCase() === String(id).toLowerCase()
      ? { ...item, ...updates, id: item.id }
      : item
  );

  return { error: null, data: updated };
}

export function deleteAssetById(assets, id) {
  if (!Array.isArray(assets) || !id) {
    return { error: "ID aset tidak valid.", data: assets || [] };
  }

  const exists = assets.some(
    (item) => item.id.toLowerCase() === String(id).toLowerCase()
  );
  if (!exists) {
    return { error: `Aset dengan ID "${id}" tidak ditemukan.`, data: assets };
  }

  const filtered = assets.filter(
    (item) => item.id.toLowerCase() !== String(id).toLowerCase()
  );
  return { error: null, data: filtered };
}

export function filterAssetsByCategory(assets, category) {
  if (!Array.isArray(assets) || !category) return [];
  return assets.filter(
    (item) => item.category.toLowerCase() === String(category).toLowerCase()
  );
}

export function filterAssetsByCondition(assets, condition) {
  if (!Array.isArray(assets) || !condition) return [];
  return assets.filter(
    (item) => item.condition.toLowerCase() === String(condition).toLowerCase()
  );
}

export function getTotalStock(assets) {
  if (!Array.isArray(assets)) return 0;
  return assets.reduce((total, item) => total + (item.stock || 0), 0);
}

export function getTotalInventoryValue(assets) {
  if (!Array.isArray(assets)) return 0;
  return assets.reduce(
    (total, item) => total + (item.price || 0) * (item.stock || 0),
    0
  );
}

export function getConditionStats(assets) {
  if (!Array.isArray(assets)) return {};
  return assets.reduce((stats, item) => {
    const key = item.condition || "Tidak Diketahui";
    stats[key] = (stats[key] || 0) + 1;
    return stats;
  }, {});
}