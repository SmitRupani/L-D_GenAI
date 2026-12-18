export const products = [
  { id: 1, name: "Lenovo IdeaPad", category: "laptop", price: 45000, stock: 8, ram: "8GB" },
  { id: 2, name: "ASUS Vivobook", category: "laptop", price: 55000, stock: 5, ram: "16GB" },
  { id: 3, name: "MacBook Air", category: "laptop", price: 90000, stock: 3, ram: "16GB" },
  { id: 4, name: "Dell Inspiron", category: "laptop", price: 60000, stock: 0, ram: "16GB" },
  { id: 5, name: "Logitech Mouse", category: "accessories", price: 1500, stock: 20 },
  { id: 6, name: "Mechanical Keyboard", category: "accessories", price: 3500, stock: 12 },
];

function parseRamGB(ramStr) {
  if (typeof ramStr !== "string") return null;
  const match = ramStr.match(/(\d+)\s*GB/i);
  return match ? Number(match[1]) : null;
}

function formatProduct(product) {
  return {
    ...product,
    currency: "INR",
    inStock: product.stock > 0,
  };
}

export function searchProductByName(productName) {
  const query = String(productName || "").trim().toLowerCase();
  if (!query) {
    return { found: false, message: "productName is required." };
  }

  const exact = products.find((p) => p.name.toLowerCase() === query);
  if (exact) {
    return { found: true, product: formatProduct(exact) };
  }

  const partial = products.filter((p) => p.name.toLowerCase().includes(query));
  if (partial.length > 0) {
    return { found: true, matches: partial.map(formatProduct) };
  }

  return {
    found: false,
    message: `No product matching "${productName.trim()}" was found in the store catalog.`,
  };
}

export function filterProducts({ category, maxPrice, minRamGB }) {
  const normalizedCategory = String(category || "").trim().toLowerCase();
  if (!normalizedCategory) {
    return { count: 0, products: [], message: "category is required." };
  }

  const filtered = products.filter((product) => {
    if (product.category.toLowerCase() !== normalizedCategory) {
      return false;
    }
    if (typeof maxPrice === "number" && Number.isFinite(maxPrice) && product.price > maxPrice) {
      return false;
    }
    if (typeof minRamGB === "number" && Number.isFinite(minRamGB)) {
      const ramGB = parseRamGB(product.ram);
      if (ramGB === null || ramGB < minRamGB) {
        return false;
      }
    }
    return true;
  });

  return {
    currency: "INR",
    count: filtered.length,
    products: filtered.map(formatProduct),
  };
}

export function checkProductStock(productName) {
  const result = searchProductByName(productName);
  if (!result.found) {
    return result;
  }

  if (result.product) {
    const p = result.product;
    return {
      found: true,
      name: p.name,
      inStock: p.inStock,
      stock: p.stock,
      status: p.inStock ? `In stock (${p.stock} units)` : "Out of stock",
    };
  }

  return {
    found: true,
    matches: result.matches.map((p) => ({
      name: p.name,
      inStock: p.inStock,
      stock: p.stock,
      status: p.inStock ? `In stock (${p.stock} units)` : "Out of stock",
    })),
  };
}
