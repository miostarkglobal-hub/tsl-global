/* ==========================================================================
   TSL Global — Data Loader & Formatting Helpers
   Loads products.json and automatically detects any new categories added.
   ========================================================================== */

window.TSL_STORE = (function () {
  const cfg = window.TSL_CONFIG;
  let cachedData = null;

  async function loadCatalog() {
    if (cachedData) return cachedData;

    const response = await fetch(cfg.dataPath, { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Could not load products.json (HTTP " + response.status + ")");
    }

    const raw = await response.json();
    const products = Array.isArray(raw) ? raw : (Array.isArray(raw.products) ? raw.products : []);
    const declaredCategories = Array.isArray(raw.categories) ? raw.categories : [];

    // Preserve declared order and automatically append any new category found on a product
    const seen = new Set();
    const categories = [];
    const addCategory = (name) => {
      const clean = String(name || "").trim();
      if (!clean) return;
      const key = clean.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        categories.push(clean);
      }
    };

    declaredCategories.forEach(addCategory);
    products.forEach((p) => addCategory(p.category));

    // Normalize products safely
    const normalized = products.map((p) => ({
      code: String(p.code || "").trim(),
      name: String(p.name || "Untitled Frame").trim(),
      category: String(p.category || "Others").trim(),
      image: String(p.image || "").trim(),
      featured: Boolean(p.featured),
      material: String(p.material || "Engineered Wood & Clear Acrylic").trim(),
      colour: String(p.colour || p.color || "Matte Black").trim(),
      description: String(p.description || "").trim(),
      tags: Array.isArray(p.tags) ? p.tags.map(String) : [],
      sizes: Array.isArray(p.sizes) && p.sizes.length > 0
        ? p.sizes.map((s) => ({
            label: String(s.label || "A4 (8×12″)").trim(),
            price: Number(s.price) || 0
          }))
        : [{ label: "A4 (8×12″)", price: 250 }]
    }));

    cachedData = { categories, products: normalized };
    return cachedData;
  }

  function formatPrice(amount) {
    const num = Number(amount) || 0;
    return cfg.currencySymbol + num.toLocaleString("en-IN");
  }

  function getStartingPrice(product) {
    if (!product || !product.sizes || !product.sizes.length) return 0;
    return Math.min(...product.sizes.map((s) => s.price));
  }

  function buildWhatsAppUrl(message) {
    const text = message ? "?text=" + encodeURIComponent(message) : "";
    return "https://wa.me/" + cfg.whatsappNumberRaw + text;
  }

  function buildProductWhatsAppUrl(product, selectedSize) {
    const sizeLabel = selectedSize ? selectedSize.label : "";
    const priceText = selectedSize ? " (" + formatPrice(selectedSize.price) + ")" : "";
    const lines = [
      "Hi " + cfg.businessName + "! I would like to enquire about this wall art frame:",
      "",
      "Product: " + product.name,
      "Product Code: " + product.code,
      "Size: " + sizeLabel + priceText
    ];
    return buildWhatsAppUrl(lines.join("\n"));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function countByCategory(products, categoryName) {
    const key = categoryName.toLowerCase();
    return products.filter((p) => p.category.toLowerCase() === key).length;
  }

  return {
    loadCatalog,
    formatPrice,
    getStartingPrice,
    buildWhatsAppUrl,
    buildProductWhatsAppUrl,
    escapeHtml,
    countByCategory
  };
})();
