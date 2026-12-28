/* ==========================================================================
   TSL Global — Page Rendering & Interactive Logic
   Handles shared header/footer, Home, Catalog, Product Details, About.
   ========================================================================== */

(function () {
  const cfg = window.TSL_CONFIG;
  const store = window.TSL_STORE;

  const ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.93 9.93 0 0 0-8.49 15.1L2 22l5.05-1.48A9.93 9.93 0 1 0 12.04 2zm5.8 14.02c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.01.9 2.16.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13l2.2-5.2A2 2 0 0 1 7.05 6.5h9.9a2 2 0 0 1 1.85 1.3L21 13v5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1h-11v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z"/><path d="M3 13h18"/><circle cx="7.5" cy="15" r="1"/><circle cx="16.5" cy="15" r="1"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    frame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>'
  };

  function getCategoryIcon(categoryName) {
    const lower = categoryName.toLowerCase();
    if (lower.includes("car") || lower.includes("auto") || lower.includes("bike")) return ICONS.car;
    if (lower.includes("anime") || lower.includes("manga")) return ICONS.spark;
    if (lower.includes("celeb") || lower.includes("portrait") || lower.includes("sport")) return ICONS.star;
    return ICONS.frame;
  }

  /* ------------------------------------------------------------------------
     Shared Header & Footer
     ------------------------------------------------------------------------ */
  function renderChrome() {
    const page = document.body.dataset.page || "home";
    const headerHost = document.getElementById("site-header");
    const footerHost = document.getElementById("site-footer");
    const waGeneral = store.buildWhatsAppUrl("Hi " + cfg.businessName + "! I would like to enquire about your wall art frames.");

    if (headerHost) {
      headerHost.innerHTML =
        '<div class="container header-inner">' +
          '<a href="index.html" class="brand" aria-label="' + store.escapeHtml(cfg.businessName) + ' home">' +
            '<span class="brand-logo-wrap">' +
              '<img src="' + cfg.logoPath + '" alt="' + store.escapeHtml(cfg.businessName) + ' logo" class="brand-logo" width="44" height="44">' +
            '</span>' +
            '<span class="brand-text">' +
              '<span class="brand-name">' + store.escapeHtml(cfg.businessName) + '</span>' +
              '<span class="brand-sub">' + store.escapeHtml(cfg.subLabel) + '</span>' +
            '</span>' +
          '</a>' +
          '<button type="button" class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="site-nav">' +
            ICONS.menu +
          '</button>' +
          '<nav class="site-nav" id="site-nav" aria-label="Primary navigation">' +
            '<a href="index.html" class="nav-link' + (page === "home" ? " is-active" : "") + '">Home</a>' +
            '<a href="catalog.html" class="nav-link' + (page === "catalog" || page === "product" ? " is-active" : "") + '">Catalog</a>' +
            '<a href="about.html" class="nav-link' + (page === "about" ? " is-active" : "") + '">About &amp; Contact</a>' +
            '<a href="' + waGeneral + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary nav-cta" id="header-wa-btn">' +
              ICONS.whatsapp + '<span>WhatsApp</span>' +
            '</a>' +
          '</nav>' +
        '</div>';

      const toggle = document.getElementById("nav-toggle");
      const nav = document.getElementById("site-nav");
      if (toggle && nav) {
        toggle.addEventListener("click", () => {
          const isOpen = nav.classList.toggle("is-open");
          toggle.setAttribute("aria-expanded", String(isOpen));
          toggle.innerHTML = isOpen ? ICONS.close : ICONS.menu;
        });

        nav.querySelectorAll("a").forEach((link) => {
          link.addEventListener("click", () => {
            nav.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.innerHTML = ICONS.menu;
          });
        });

        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && nav.classList.contains("is-open")) {
            nav.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.innerHTML = ICONS.menu;
          }
        });
      }
    }

    if (footerHost) {
      footerHost.innerHTML =
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a href="index.html" class="brand">' +
                '<span class="brand-logo-wrap">' +
                  '<img src="' + cfg.logoPath + '" alt="' + store.escapeHtml(cfg.businessName) + ' logo" class="brand-logo" width="44" height="44">' +
                '</span>' +
                '<span class="brand-text">' +
                  '<span class="brand-name">' + store.escapeHtml(cfg.businessName) + '</span>' +
                  '<span class="brand-sub">' + store.escapeHtml(cfg.subLabel) + '</span>' +
                '</span>' +
              '</a>' +
              '<p class="footer-brand-desc">' + store.escapeHtml(cfg.tagline) + '</p>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">Explore</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="index.html">Home</a></li>' +
                '<li><a href="catalog.html">Full Catalog</a></li>' +
                '<li><a href="catalog.html?category=Cars">Cars</a></li>' +
                '<li><a href="catalog.html?category=Anime">Anime</a></li>' +
                '<li><a href="catalog.html?category=Celebrities">Celebrities</a></li>' +
                '<li><a href="about.html">About &amp; Contact</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">Contact</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="' + waGeneral + '" target="_blank" rel="noopener noreferrer">' + store.escapeHtml(cfg.whatsappDisplay) + '<span class="footer-tag">WhatsApp Only</span></a></li>' +
                '<li><a href="tel:' + cfg.callNumberRaw + '">' + store.escapeHtml(cfg.callDisplay) + '<span class="footer-tag">Calls</span></a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; ' + new Date().getFullYear() + ' ' + store.escapeHtml(cfg.businessName) + '. All rights reserved.</span>' +
            '<span>Prices shown in INR (&#8377;). Order via WhatsApp enquiry.</span>' +
          '</div>' +
        '</div>';
    }
  }

  /* ------------------------------------------------------------------------
     Shared Product Card HTML
     ------------------------------------------------------------------------ */
  function buildProductCardHtml(product) {
    const startPrice = store.formatPrice(store.getStartingPrice(product));
    const href = "product.html?code=" + encodeURIComponent(product.code);
    return (
      '<a href="' + href + '" class="product-card" data-code="' + store.escapeHtml(product.code) + '">' +
        '<div class="product-media">' +
          '<div class="frame-mat">' +
            '<div class="frame-img-wrap">' +
              '<img src="' + store.escapeHtml(product.image) + '" alt="' + store.escapeHtml(product.name) + ' wall art frame" loading="lazy">' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="product-body">' +
          '<div class="product-meta-row">' +
            '<span class="product-cat">' + store.escapeHtml(product.category) + '</span>' +
            '<span class="product-code">' + store.escapeHtml(product.code) + '</span>' +
          '</div>' +
          '<h3 class="product-title">' + store.escapeHtml(product.name) + '</h3>' +
          '<div class="product-footer">' +
            '<div>' +
              '<span class="product-price-label">Starting at</span>' +
              '<span class="product-price">' + startPrice + '</span>' +
            '</div>' +
            '<span class="product-view-hint">View &rarr;</span>' +
          '</div>' +
        '</div>' +
      '</a>'
    );
  }

  function showLoadError(container, err) {
    if (!container) return;
    container.innerHTML =
      '<div class="state-box">' +
        '<h3>Unable to load frames</h3>' +
        '<p>If you opened this file directly from disk, browsers block loading <code>products.json</code>. Please view it via a local web server or after publishing online.</p>' +
        '<p style="font-size:0.82rem;opacity:0.7;">' + store.escapeHtml(err && err.message ? err.message : "") + '</p>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     Page: Home
     ------------------------------------------------------------------------ */
  async function initHomePage() {
    const heroWaBtn = document.getElementById("hero-wa-btn");
    if (heroWaBtn) {
      heroWaBtn.href = store.buildWhatsAppUrl("Hi " + cfg.businessName + "! I would like to browse and order wall art frames.");
    }

    const showcaseEl = document.getElementById("hero-showcase");
    const catGridEl = document.getElementById("home-category-grid");
    const featuredEl = document.getElementById("featured-grid");
    const statCountEl = document.getElementById("stat-frame-count");
    const statCatEl = document.getElementById("stat-cat-count");
    const statPriceEl = document.getElementById("stat-start-price");

    try {
      const { categories, products } = await store.loadCatalog();
      const featured = products.filter((p) => p.featured);
      const featuredDisplay = featured.length > 0 ? featured : products.slice(0, 4);

      if (statCountEl) statCountEl.textContent = products.length + "+";
      if (statCatEl) statCatEl.textContent = String(categories.length);
      if (statPriceEl && products.length > 0) {
        const minPrice = Math.min(...products.map((p) => store.getStartingPrice(p)));
        statPriceEl.textContent = store.formatPrice(minPrice);
      }

      if (showcaseEl) {
        const trio = featuredDisplay.slice(0, 3);
        showcaseEl.innerHTML = trio.map((p) =>
          '<a href="product.html?code=' + encodeURIComponent(p.code) + '" class="hero-frame" aria-label="View ' + store.escapeHtml(p.name) + '">' +
            '<div class="hero-frame-inner">' +
              '<img src="' + store.escapeHtml(p.image) + '" alt="' + store.escapeHtml(p.name) + '">' +
            '</div>' +
          '</a>'
        ).join("");
      }

      if (catGridEl) {
        catGridEl.innerHTML = categories.map((cat) => {
          const count = store.countByCategory(products, cat);
          const countLabel = count === 1 ? "1 frame" : count + " frames";
          return (
            '<a href="catalog.html?category=' + encodeURIComponent(cat) + '" class="category-tile">' +
              '<div class="category-tile-top">' +
                '<span class="category-icon">' + getCategoryIcon(cat) + '</span>' +
                '<span class="category-arrow">' + ICONS.arrowRight + '</span>' +
              '</div>' +
              '<div>' +
                '<h3 class="category-name">' + store.escapeHtml(cat) + '</h3>' +
                '<span class="category-count">' + countLabel + '</span>' +
              '</div>' +
            '</a>'
          );
        }).join("");
      }

      if (featuredEl) {
        featuredEl.innerHTML = featuredDisplay.map(buildProductCardHtml).join("");
      }
    } catch (err) {
      showLoadError(featuredEl, err);
    }
  }

  /* ------------------------------------------------------------------------
     Page: Catalog
     ------------------------------------------------------------------------ */
  async function initCatalogPage() {
    const searchInput = document.getElementById("catalog-search");
    const clearBtn = document.getElementById("search-clear");
    const filterRow = document.getElementById("filter-row");
    const statusText = document.getElementById("catalog-count");
    const resetLink = document.getElementById("catalog-reset");
    const gridEl = document.getElementById("catalog-grid");

    try {
      const { categories, products } = await store.loadCatalog();
      const params = new URLSearchParams(window.location.search);
      const initialCatParam = params.get("category") || "All";
      const matchedCat = categories.find((c) => c.toLowerCase() === initialCatParam.toLowerCase());

      let activeCategory = matchedCat || "All";
      let query = params.get("q") || "";
      if (searchInput) searchInput.value = query;

      function syncUrl() {
        const url = new URL(window.location.href);
        if (activeCategory && activeCategory !== "All") {
          url.searchParams.set("category", activeCategory);
        } else {
          url.searchParams.delete("category");
        }
        if (query.trim()) {
          url.searchParams.set("q", query.trim());
        } else {
          url.searchParams.delete("q");
        }
        window.history.replaceState({}, "", url.pathname + (url.search || ""));
      }

      function renderFilters() {
        if (!filterRow) return;
        const allItems = ["All", ...categories];
        filterRow.innerHTML = allItems.map((cat) => {
          const isActive = cat.toLowerCase() === activeCategory.toLowerCase();
          return (
            '<button type="button" class="filter-chip' + (isActive ? " is-active" : "") + '" ' +
              'data-category="' + store.escapeHtml(cat) + '" ' +
              'aria-pressed="' + String(isActive) + '">' +
              store.escapeHtml(cat) +
            '</button>'
          );
        }).join("");

        filterRow.querySelectorAll(".filter-chip").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeCategory = btn.dataset.category || "All";
            renderFilters();
            renderProducts();
            syncUrl();
          });
        });
      }

      function renderProducts() {
        const q = query.trim().toLowerCase();
        if (clearBtn) clearBtn.classList.toggle("is-visible", q.length > 0);

        const filtered = products.filter((p) => {
          const catMatch = activeCategory === "All" || p.category.toLowerCase() === activeCategory.toLowerCase();
          if (!catMatch) return false;
          if (!q) return true;
          const haystack = [
            p.name,
            p.code,
            p.category,
            p.material,
            p.colour,
            p.description,
            ...p.tags
          ].join(" ").toLowerCase();
          return haystack.includes(q);
        });

        if (statusText) {
          const label = filtered.length === 1 ? "frame" : "frames";
          const catSuffix = activeCategory === "All" ? "" : " in " + activeCategory;
          statusText.textContent = "Showing " + filtered.length + " " + label + catSuffix;
        }

        if (resetLink) {
          const hasFilter = activeCategory !== "All" || q.length > 0;
          resetLink.style.display = hasFilter ? "inline-flex" : "none";
        }

        if (!gridEl) return;
        if (filtered.length === 0) {
          gridEl.className = "";
          gridEl.innerHTML =
            '<div class="state-box">' +
              '<h3>No matching frames found</h3>' +
              '<p>Try another keyword, product code, or switch back to all categories.</p>' +
              '<button type="button" class="btn btn-primary" id="empty-reset-btn">Clear filters</button>' +
            '</div>';
          const emptyBtn = document.getElementById("empty-reset-btn");
          if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
        } else {
          gridEl.className = "product-grid";
          gridEl.innerHTML = filtered.map(buildProductCardHtml).join("");
        }
      }

      function resetFilters() {
        activeCategory = "All";
        query = "";
        if (searchInput) searchInput.value = "";
        renderFilters();
        renderProducts();
        syncUrl();
      }

      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          query = e.target.value;
          renderProducts();
          syncUrl();
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          query = "";
          if (searchInput) {
            searchInput.value = "";
            searchInput.focus();
          }
          renderProducts();
          syncUrl();
        });
      }

      if (resetLink) {
        resetLink.addEventListener("click", resetFilters);
      }

      renderFilters();
      renderProducts();
    } catch (err) {
      showLoadError(gridEl, err);
    }
  }

  /* ------------------------------------------------------------------------
     Page: Product Details
     ------------------------------------------------------------------------ */
  async function initProductPage() {
    const container = document.getElementById("product-detail-root");
    const relatedSection = document.getElementById("related-section");
    const relatedGrid = document.getElementById("related-grid");
    const breadcrumbCat = document.getElementById("bc-category");
    const breadcrumbName = document.getElementById("bc-name");

    try {
      const { products } = await store.loadCatalog();
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code") || "";
      const product = products.find((p) => p.code.toLowerCase() === code.toLowerCase());

      if (!product) {
        if (container) {
          container.innerHTML =
            '<div class="state-box">' +
              '<h3>Frame not found</h3>' +
              '<p>This product code does not exist in our catalog or may have been moved.</p>' +
              '<a href="catalog.html" class="btn btn-primary">Browse Catalog</a>' +
            '</div>';
        }
        return;
      }

      document.title = product.name + " (" + product.code + ") — " + cfg.businessName;
      if (breadcrumbCat) {
        breadcrumbCat.textContent = product.category;
        breadcrumbCat.href = "catalog.html?category=" + encodeURIComponent(product.category);
      }
      if (breadcrumbName) breadcrumbName.textContent = product.name;

      let selectedIndex = 0;

      function updateSelection() {
        const size = product.sizes[selectedIndex];
        const priceEl = document.getElementById("detail-live-price");
        const sizeLabelEl = document.getElementById("detail-selected-size");
        const waBtn = document.getElementById("whatsapp-enquiry-btn");

        if (priceEl) priceEl.textContent = store.formatPrice(size.price);
        if (sizeLabelEl) sizeLabelEl.textContent = size.label;
        if (waBtn) waBtn.href = store.buildProductWhatsAppUrl(product, size);

        document.querySelectorAll(".size-btn").forEach((btn, idx) => {
          const active = idx === selectedIndex;
          btn.classList.toggle("is-selected", active);
          btn.setAttribute("aria-pressed", String(active));
        });
      }

      if (container) {
        const initialSize = product.sizes[0];
        container.innerHTML =
          '<div class="detail-grid">' +
            '<div class="detail-gallery">' +
              '<div class="detail-frame">' +
                '<div class="detail-frame-inner">' +
                  '<img src="' + store.escapeHtml(product.image) + '" alt="' + store.escapeHtml(product.name) + ' wall art frame">' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="detail-info">' +
              '<div class="detail-meta-top">' +
                '<a href="catalog.html?category=' + encodeURIComponent(product.category) + '" class="detail-cat-badge">' + store.escapeHtml(product.category) + '</a>' +
                '<span class="detail-code">Code: ' + store.escapeHtml(product.code) + '</span>' +
              '</div>' +
              '<h1 class="detail-title">' + store.escapeHtml(product.name) + '</h1>' +
              '<div class="detail-price-box">' +
                '<span class="detail-price" id="detail-live-price">' + store.formatPrice(initialSize.price) + '</span>' +
                '<span class="detail-price-note">for <span id="detail-selected-size">' + store.escapeHtml(initialSize.label) + '</span></span>' +
              '</div>' +
              (product.description ? '<p class="detail-desc">' + store.escapeHtml(product.description) + '</p>' : '') +
              '<span class="option-label">Select Size</span>' +
              '<div class="size-grid" role="group" aria-label="Frame size options">' +
                product.sizes.map((s, idx) =>
                  '<button type="button" class="size-btn' + (idx === 0 ? " is-selected" : "") + '" data-size-idx="' + idx + '" aria-pressed="' + (idx === 0 ? "true" : "false") + '">' +
                    '<span class="size-name">' + store.escapeHtml(s.label) + '</span>' +
                    '<span class="size-price">' + store.formatPrice(s.price) + '</span>' +
                  '</button>'
                ).join("") +
              '</div>' +
              '<div class="detail-actions">' +
                '<a href="' + store.buildProductWhatsAppUrl(product, initialSize) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg" id="whatsapp-enquiry-btn">' +
                  ICONS.whatsapp +
                  '<span>Enquire on WhatsApp</span>' +
                '</a>' +
                '<a href="catalog.html?category=' + encodeURIComponent(product.category) + '" class="btn btn-secondary btn-lg">' +
                  'More ' + store.escapeHtml(product.category) +
                '</a>' +
              '</div>' +
              '<p class="enquiry-note" style="margin-bottom:1.5rem;">WhatsApp only: ' + store.escapeHtml(cfg.whatsappDisplay) + ' — opens with this frame&rsquo;s name, code, and selected size pre-filled.</p>' +
              '<div class="specs-list">' +
                '<div class="spec-row"><span class="spec-key">Product Code</span><span class="spec-val">' + store.escapeHtml(product.code) + '</span></div>' +
                '<div class="spec-row"><span class="spec-key">Category</span><span class="spec-val">' + store.escapeHtml(product.category) + '</span></div>' +
                '<div class="spec-row"><span class="spec-key">Frame Material</span><span class="spec-val">' + store.escapeHtml(product.material) + '</span></div>' +
                '<div class="spec-row"><span class="spec-key">Frame Colour</span><span class="spec-val">' + store.escapeHtml(product.colour) + '</span></div>' +
                '<div class="spec-row"><span class="spec-key">Mounting</span><span class="spec-val">Ready-to-hang backing hooks</span></div>' +
              '</div>' +
            '</div>' +
          '</div>';

        container.querySelectorAll(".size-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedIndex = Number(btn.dataset.sizeIdx) || 0;
            updateSelection();
          });
        });
      }

      const related = products
        .filter((p) => p.category.toLowerCase() === product.category.toLowerCase() && p.code !== product.code)
        .slice(0, 4);

      if (related.length > 0 && relatedSection && relatedGrid) {
        relatedSection.hidden = false;
        relatedGrid.innerHTML = related.map(buildProductCardHtml).join("");
      }
    } catch (err) {
      showLoadError(container, err);
    }
  }

  /* ------------------------------------------------------------------------
     Page: About & Contact
     ------------------------------------------------------------------------ */
  function initAboutPage() {
    const waBtn = document.getElementById("about-wa-btn");
    if (waBtn) {
      waBtn.href = store.buildWhatsAppUrl("Hi " + cfg.businessName + "! I have a question about your wall art frames.");
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderChrome();
    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "catalog") initCatalogPage();
    if (page === "product") initProductPage();
    if (page === "about") initAboutPage();
  });
})();
