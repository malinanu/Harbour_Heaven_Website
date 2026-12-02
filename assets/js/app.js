/**
 * HARBOUR HEAVEN — Shared UI Engine, SVG Icons, Cart Drawer & Interactive States
 */

(function () {
  "use strict";

  const DATA = window.HARBOUR_DATA;
  const CART_STORAGE_KEY = "harbour_heaven_b2b_cart_v1";

  /* --------------------------------------------------------------------------
     1. Crisp Phosphor-Style SVG Icons (Zero Emojis)
     -------------------------------------------------------------------------- */
  const ICONS = {
    sparkles: `<svg width="24" height="24" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M128 32l24 64 64 24-64 24-24 64-24-64-64-24 64-24z"/><path d="M208 168l10 24 24 10-24 10-10 24-10-24-24-10 24-10z"/></svg>`,
    warning: `<svg width="24" height="24" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M114.2 40l-88 152A16 16 0 0040 216h176a16 16 0 0013.8-24l-88-152a16 16 0 00-27.6 0z"/><line x1="128" y1="104" x2="128" y2="144"/><circle cx="128" cy="176" r="6" fill="currentColor"/></svg>`,
    coffee: `<svg width="24" height="24" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M40 88h144v64a56 56 0 01-56 56H96a56 56 0 01-56-56V88z"/><path d="M184 88h16a32 32 0 010 64h-16"/><line x1="88" y1="24" x2="88" y2="56"/><line x1="136" y1="24" x2="136" y2="56"/></svg>`,
    firstAid: `<svg width="24" height="24" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="32" y="64" width="192" height="152" rx="16"/><path d="M168 64V48a16 16 0 00-16-16h-48a16 16 0 00-16 16v16"/><line x1="128" y1="108" x2="128" y2="172"/><line x1="96" y1="140" x2="160" y2="140"/></svg>`,
    shield: `<svg width="24" height="24" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M40 56h176v60c0 64-88 104-88 104S40 180 40 116V56z"/><polyline points="92 128 118 154 166 106"/></svg>`,
    package: `<svg width="24" height="24" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M224 177.3V78.7a8 8 0 00-4.1-7l-88-49a8 8 0 00-7.8 0l-88 49a8 8 0 00-4.1 7v98.6a8 8 0 004.1 7l88 49a8 8 0 007.8 0l88-49a8 8 0 004.1-7z"/><polyline points="33.2 74.7 128 128 222.8 74.7"/><line x1="128" y1="128" x2="128" y2="234"/><polyline points="80 49.4 176 102.7 176 152"/></svg>`,
    cart: `<svg width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="88" cy="216" r="14"/><circle cx="192" cy="216" r="14"/><path d="M24 32h32l24 136h120l24-96H64"/></svg>`,
    arrowRight: `<svg width="18" height="18" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="40" y1="128" x2="216" y2="128"/><polyline points="144 56 216 128 144 200"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="200" y1="56" x2="56" y2="200"/><line x1="200" y1="200" x2="56" y2="56"/></svg>`,
    menu: `<svg width="22" height="22" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="40" y1="128" x2="216" y2="128"/><line x1="40" y1="64" x2="216" y2="64"/><line x1="40" y1="192" x2="216" y2="192"/></svg>`
  };

  window.getHarbourIcon = function (name) {
    return ICONS[name] || ICONS.package;
  };

  /**
   * Geometric HH vertical-capsule monogram matching the supplied brand banners
   */
  function renderLogoSVG(variant) {
    const fill = variant === "light" ? "#FFFFFF" : "#061A36";
    const subFill = variant === "light" ? "#CBD5E1" : "#475569";
    return `
      <span style="display:inline-flex;align-items:center;gap:0.75rem;">
        <svg width="36" height="38" viewBox="0 0 72 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Left vertical bar -->
          <rect x="4" y="4" width="11" height="68" rx="5.5" fill="${fill}"/>
          <!-- Center-left split bars -->
          <rect x="21" y="4" width="11" height="30" rx="5.5" fill="${fill}"/>
          <rect x="21" y="42" width="11" height="30" rx="5.5" fill="${fill}"/>
          <!-- Center-right split bars -->
          <rect x="40" y="4" width="11" height="44" rx="5.5" fill="${fill}"/>
          <rect x="40" y="54" width="11" height="18" rx="5.5" fill="${fill}"/>
          <!-- Right vertical bar -->
          <rect x="57" y="4" width="11" height="68" rx="5.5" fill="${fill}"/>
          <!-- Subtle maritime bridge bar -->
          <rect x="16" y="32" width="40" height="8" rx="4" fill="#0284C7" opacity="0.9"/>
        </svg>
        <span style="display:flex;flex-direction:column;line-height:1.05;">
          <span style="font-family:var(--font-display);font-weight:700;font-size:1.125rem;letter-spacing:-0.02em;color:${fill};">HARBOUR HEAVEN</span>
          <span style="font-family:var(--font-mono);font-size:0.625rem;letter-spacing:0.1em;text-transform:uppercase;color:${subFill};">SUPPLY &amp; INVENTORY</span>
        </span>
      </span>
    `;
  }

  /* --------------------------------------------------------------------------
     2. Cart State Management (localStorage)
     -------------------------------------------------------------------------- */
  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }

  let cart = loadCart();

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + item.priceAUD * item.qty, 0);
  }

  window.HarbourCart = {
    add(sku) {
      const product = DATA.products.find((p) => p.sku === sku);
      if (!product) return;
      const existing = cart.find((i) => i.sku === sku);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      saveCart(cart);
      updateCartUI();
      openCartDrawer();
    },
    updateQty(sku, delta) {
      const item = cart.find((i) => i.sku === sku);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter((i) => i.sku !== sku);
      }
      saveCart(cart);
      updateCartUI();
    },
    clear() {
      cart = [];
      saveCart(cart);
      updateCartUI();
    }
  };

  /* --------------------------------------------------------------------------
     3. Inject Shared PromoBar, Header, Footer & CartDrawer
     -------------------------------------------------------------------------- */
  function injectSharedChrome() {
    const currentPage = document.body.getAttribute("data-page") || "home";

    // Promo Bar (Section 6 conditional)
    if (DATA.promotions.active && !sessionStorage.getItem("hh_promo_dismissed")) {
      const promoHTML = `
        <div class="promo-bar" id="hh-promo-bar" role="region" aria-label="Current Promotions">
          <div class="container-xl promo-bar__inner">
            <div class="promo-bar__items">
              ${DATA.promotions.items
                .map(
                  (p) => `
                <span class="promo-pill">
                  <span class="promo-pill__dot" aria-hidden="true"></span>
                  <span>${p.label}</span>
                </span>
              `
                )
                .join("")}
            </div>
            <button type="button" class="promo-bar__close" id="hh-promo-close" aria-label="Dismiss promotional banner">
              ${ICONS.close}
            </button>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML("afterbegin", promoHTML);
      document.getElementById("hh-promo-close")?.addEventListener("click", () => {
        document.getElementById("hh-promo-bar")?.classList.add("is-hidden");
        sessionStorage.setItem("hh_promo_dismissed", "1");
      });
    }

    // Header
    const navItems = [
      { id: "home", label: "Home", href: "index.html" },
      { id: "about", label: "About Us", href: "about.html" },
      { id: "story", label: "Our Story", href: "our-story.html" },
      { id: "categories", label: "Product Categories", href: "categories.html" },
      { id: "contact", label: "Contact Us", href: "contact.html" }
    ];

    const headerMount = document.getElementById("site-header-mount");
    if (headerMount) {
      headerMount.innerHTML = `
        <header class="site-header">
          <div class="container-xl site-nav">
            <a href="index.html" aria-label="HARBOUR HEAVEN Home">${renderLogoSVG("dark")}</a>
            <nav class="nav-links" aria-label="Primary Navigation">
              ${navItems
                .map(
                  (n) =>
                    `<a href="${n.href}" class="nav-link ${currentPage === n.id ? "is-active" : ""}">${n.label}</a>`
                )
                .join("")}
            </nav>
            <div class="nav-actions">
              <button type="button" class="cart-trigger" id="open-cart-btn" aria-label="Open B2B Order Cart">
                ${ICONS.cart}
                <span>Order Cart</span>
                <span class="cart-badge" id="header-cart-count">0</span>
              </button>
              <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
                ${ICONS.menu}
              </button>
            </div>
          </div>
          <div class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
            ${navItems
              .map(
                (n) =>
                  `<a href="${n.href}" class="nav-link ${currentPage === n.id ? "is-active" : ""}">${n.label}</a>`
              )
              .join("")}
          </div>
        </header>
      `;

      const menuBtn = document.getElementById("mobile-menu-toggle");
      const drawer = document.getElementById("mobile-drawer");
      menuBtn?.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Footer
    const footerMount = document.getElementById("site-footer-mount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container-xl">
            <div class="footer-grid">
              <div>
                <a href="index.html" aria-label="HARBOUR HEAVEN Home">${renderLogoSVG("light")}</a>
                <p style="margin-top:1.25rem;max-width:36ch;color:#94A3B8;font-size:0.9375rem;">
                  ${DATA.business.tagline} Taking responsibility for purchasing, storing, and supplying essential business stock.
                </p>
              </div>
              <div>
                <h3 class="footer-heading">Navigation</h3>
                <ul class="footer-links">
                  ${navItems.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}
                </ul>
              </div>
              <div>
                <h3 class="footer-heading">Product Categories</h3>
                <ul class="footer-links">
                  ${DATA.categories
                    .map(
                      (c) =>
                        `<li><a href="categories.html?category=${encodeURIComponent(c.slug)}">${c.name}</a></li>`
                    )
                    .join("")}
                </ul>
              </div>
              <div>
                <h3 class="footer-heading">Contact &amp; Hub</h3>
                <ul class="footer-links" style="font-size:0.9rem;">
                  <li>${DATA.business.address}</li>
                  <li><a href="tel:+611800512360" class="font-mono-tech" style="color:#38BDF8;">${DATA.business.phone}</a></li>
                  <li><a href="mailto:${DATA.business.email}">${DATA.business.email}</a></li>
                  <li style="color:#64748B;font-size:0.8125rem;">Ref: ${DATA.business.referenceWebsite}</li>
                </ul>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;padding-top:2rem;font-size:0.8125rem;color:#64748B;">
              <span>&copy; ${new Date().getFullYear()} ${DATA.business.name}. All rights reserved.</span>
              <span>Derrimut VIC 3030 · Australia-Wide Business Supply &amp; Inventory</span>
            </div>
          </div>
        </footer>
      `;
    }

    // Cart Drawer
    const drawerHTML = `
      <div class="drawer-backdrop" id="cart-backdrop"></div>
      <aside class="cart-drawer" id="cart-drawer" aria-label="B2B Order Cart" aria-hidden="true">
        <div class="cart-drawer__header">
          <div>
            <h2 class="font-display" style="font-size:1.25rem;font-weight:700;color:var(--color-harbour-navy);">B2B Order &amp; Quote Cart</h2>
            <p style="font-size:0.8125rem;color:var(--color-fg-muted);">Derrimut VIC Warehouse Dispatch</p>
          </div>
          <button type="button" class="mobile-menu-btn" id="close-cart-btn" aria-label="Close Order Cart">
            ${ICONS.close}
          </button>
        </div>
        <div class="cart-drawer__body" id="cart-drawer-body"></div>
        <div class="cart-drawer__footer" id="cart-drawer-footer"></div>
      </aside>
    `;
    document.body.insertAdjacentHTML("beforeend", drawerHTML);

    document.getElementById("open-cart-btn")?.addEventListener("click", openCartDrawer);
    document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cart-backdrop")?.addEventListener("click", closeCartDrawer);

    updateCartUI();
  }

  function openCartDrawer() {
    document.getElementById("cart-backdrop")?.classList.add("is-open");
    const drawer = document.getElementById("cart-drawer");
    drawer?.classList.add("is-open");
    drawer?.setAttribute("aria-hidden", "false");
  }

  function closeCartDrawer() {
    document.getElementById("cart-backdrop")?.classList.remove("is-open");
    const drawer = document.getElementById("cart-drawer");
    drawer?.classList.remove("is-open");
    drawer?.setAttribute("aria-hidden", "true");
  }

  function updateCartUI() {
    const countEl = document.getElementById("header-cart-count");
    if (countEl) countEl.textContent = String(getCartCount());

    const bodyEl = document.getElementById("cart-drawer-body");
    const footerEl = document.getElementById("cart-drawer-footer");
    if (!bodyEl || !footerEl) return;

    if (cart.length === 0) {
      bodyEl.innerHTML = `
        <div class="empty-state" style="padding:3rem 1.5rem;">
          <div style="color:var(--color-maritime-blue);margin-bottom:0.75rem;display:inline-flex;">${ICONS.package}</div>
          <h3 class="font-display" style="font-size:1.125rem;font-weight:700;margin-bottom:0.5rem;">Your order cart is empty</h3>
          <p style="font-size:0.875rem;color:var(--color-fg-muted);margin-bottom:1.5rem;">
            Browse our six essential supply categories to add stock for delivery or request a managed inventory quote.
          </p>
          <a href="categories.html" class="btn btn-primary" style="width:100%;">Browse Product Categories</a>
        </div>
      `;
      footerEl.innerHTML = "";
      return;
    }

    const subtotal = getCartSubtotal();
    const threshold = DATA.promotions.freeShippingThresholdAUD;
    const remaining = Math.max(0, threshold - subtotal);
    const progressPct = Math.min(100, Math.round((subtotal / threshold) * 100));

    bodyEl.innerHTML = `
      <div style="background:#F1F5F9;border-radius:1rem;padding:1rem;margin-bottom:1.25rem;">
        <div style="display:flex;justify-content:space-between;font-size:0.8125rem;font-weight:600;margin-bottom:0.5rem;">
          <span>${
            remaining === 0
              ? "Free Shipping Unlocked (AUD $200+)"
              : `Add AUD $${remaining.toFixed(2)} more for Free Shipping`
          }</span>
          <span class="font-mono-tech">${progressPct}%</span>
        </div>
        <div style="height:6px;background:#CBD5E1;border-radius:9999px;overflow:hidden;">
          <div style="height:100%;width:${progressPct}%;background:var(--color-maritime-blue);transition:width 0.3s ease;"></div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.875rem;">
        ${cart
          .map(
            (item) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1rem;border:1px solid var(--color-border);border-radius:1rem;">
            <div style="min-width:0;">
              <div class="font-mono-tech" style="font-size:0.7rem;color:var(--color-fg-subtle);">${item.sku}</div>
              <div style="font-weight:600;font-size:0.9rem;color:var(--color-harbour-navy);">${item.name}</div>
              <div style="font-size:0.8rem;color:var(--color-fg-muted);">${item.unit} · AUD $${item.priceAUD.toFixed(2)}</div>
            </div>
            <div style="display:flex;align-items:center;gap:0.4rem;flex-shrink:0;">
              <button type="button" onclick="window.HarbourCart.updateQty('${item.sku}', -1)" style="width:32px;height:32px;border-radius:8px;border:1px solid var(--color-border);background:#fff;cursor:pointer;" aria-label="Decrease quantity">-</button>
              <span class="font-mono-tech" style="min-width:24px;text-align:center;font-weight:600;">${item.qty}</span>
              <button type="button" onclick="window.HarbourCart.updateQty('${item.sku}', 1)" style="width:32px;height:32px;border-radius:8px;border:1px solid var(--color-border);background:#fff;cursor:pointer;" aria-label="Increase quantity">+</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    footerEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
        <span style="font-weight:600;color:var(--color-fg-muted);">Estimated Subtotal</span>
        <span class="font-mono-tech" style="font-size:1.25rem;font-weight:700;color:var(--color-harbour-navy);">AUD $${subtotal.toFixed(2)}</span>
      </div>
      <button type="button" id="submit-b2b-order" class="btn btn-primary" style="width:100%;">Submit Order / Request B2B Quote</button>
      <p style="font-size:0.75rem;color:var(--color-fg-subtle);text-align:center;margin-top:0.75rem;">
        Dispatched from 5/22 Markland Drive, Derrimut VIC 3030
      </p>
    `;

    document.getElementById("submit-b2b-order")?.addEventListener("click", function () {
      this.textContent = "Processing Request...";
      this.disabled = true;
      setTimeout(() => {
        window.HarbourCart.clear();
        bodyEl.innerHTML = `
          <div class="empty-state" style="border-style:solid;border-color:rgba(5,150,105,0.3);">
            <h3 class="font-display" style="font-size:1.25rem;font-weight:700;color:#047857;margin-bottom:0.5rem;">Order Request Received</h3>
            <p style="font-size:0.9rem;color:var(--color-fg-muted);">
              Our Derrimut VIC supply team will confirm stock allocation and delivery scheduling shortly.
            </p>
          </div>
        `;
      }, 650);
    });
  }

  /* --------------------------------------------------------------------------
     4. Perpetual Bento 2.0 Stock Priority Queue (Home Page)
     -------------------------------------------------------------------------- */
  function initBentoStockQueue() {
    const container = document.getElementById("bento-stock-queue");
    if (!container) return;

    const queueItems = [
      { sku: "HH-PPE-7710", label: "Ultra Fresh Vinyl Gloves", status: "ALLOCATED", cls: "status-badge--ok" },
      { sku: "HH-DG-9001", label: "Stratex 120L Chemical Spill Kit", status: "DISPATCHING", cls: "status-badge--dispatch" },
      { sku: "HH-CH-148430", label: "Tork Xpress Multifold Towels", status: "IN VAULT", cls: "status-badge--ok" }
    ];

    function renderQueue() {
      container.innerHTML = queueItems
        .map(
          (q) => `
        <div class="stock-queue-item">
          <div>
            <div class="font-mono-tech" style="font-size:0.7rem;color:var(--color-fg-subtle);">${q.sku}</div>
            <div style="font-size:0.875rem;font-weight:600;color:var(--color-harbour-navy);">${q.label}</div>
          </div>
          <span class="status-badge ${q.cls}">${q.status}</span>
        </div>
      `
        )
        .join("");
    }

    renderQueue();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(() => {
        const first = queueItems.shift();
        queueItems.push(first);
        renderQueue();
      }, 3400);
    }
  }

  /* --------------------------------------------------------------------------
     5. Categories Store Page Controller
     -------------------------------------------------------------------------- */
  function initCategoriesStore() {
    const grid = document.getElementById("catalog-products-grid");
    const pillsWrap = document.getElementById("catalog-filter-pills");
    const searchInput = document.getElementById("catalog-search-input");
    if (!grid || !pillsWrap || !searchInput) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("category") || "all";
    let searchTerm = "";

    function renderPills() {
      const allBtn = `<button type="button" class="filter-pill ${activeCategory === "all" ? "is-active" : ""}" data-cat="all">All Categories</button>`;
      const catBtns = DATA.categories
        .map(
          (c) =>
            `<button type="button" class="filter-pill ${activeCategory === c.slug ? "is-active" : ""}" data-cat="${c.slug}">${c.name}</button>`
        )
        .join("");
      pillsWrap.innerHTML = allBtn + catBtns;

      pillsWrap.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-cat") || "all";
          renderPills();
          renderProducts();
        });
      });
    }

    function renderProducts() {
      const q = searchTerm.trim().toLowerCase();
      const filtered = DATA.products.filter((p) => {
        const matchCat = activeCategory === "all" || p.category === activeCategory;
        const matchSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h3 class="font-display" style="font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;">No matching supplies found</h3>
            <p style="color:var(--color-fg-muted);margin-bottom:1.25rem;">Try clearing your search filter or switching to All Categories.</p>
            <button type="button" id="reset-catalog-filters" class="btn btn-outline">Reset Filters</button>
          </div>
        `;
        document.getElementById("reset-catalog-filters")?.addEventListener("click", () => {
          activeCategory = "all";
          searchTerm = "";
          searchInput.value = "";
          renderPills();
          renderProducts();
        });
        return;
      }

      grid.innerHTML = filtered
        .map(
          (p) => `
        <article class="product-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
              <span class="font-mono-tech" style="font-size:0.75rem;color:var(--color-fg-subtle);">${p.sku}</span>
              ${
                p.promoTag
                  ? `<span class="status-badge status-badge--dispatch">${p.promoTag}</span>`
                  : `<span class="status-badge status-badge--ok">${p.stockStatus}</span>`
              }
            </div>
            <div style="font-size:0.8125rem;font-weight:600;color:var(--color-maritime-blue);margin-bottom:0.35rem;">${p.categoryLabel}</div>
            <h3 class="font-display" style="font-size:1.25rem;font-weight:700;color:var(--color-harbour-navy);margin-bottom:0.5rem;">${p.name}</h3>
            <p style="font-size:0.875rem;color:var(--color-fg-muted);">${p.unit}</p>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-top:1rem;border-top:1px solid var(--color-border);">
            <div>
              <div style="font-size:0.75rem;color:var(--color-fg-subtle);">Ex-Warehouse</div>
              <div class="font-mono-tech" style="font-size:1.25rem;font-weight:700;color:var(--color-harbour-navy);">AUD $${p.priceAUD.toFixed(2)}</div>
            </div>
            <button type="button" class="btn btn-navy" onclick="window.HarbourCart.add('${p.sku}')" style="min-height:44px;padding:0.5rem 1.25rem;">
              Add to Cart
            </button>
          </div>
        </article>
      `
        )
        .join("");
    }

    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      renderProducts();
    });

    renderPills();
    renderProducts();
  }

  /* --------------------------------------------------------------------------
     6. Contact Form Validation & Submission State
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("hh-contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const requiredFields = form.querySelectorAll("[data-required='true']");
      requiredFields.forEach((field) => {
        const input = field.querySelector("input, textarea, select");
        const val = input ? input.value.trim() : "";
        if (!val || (input.type === "email" && !val.includes("@"))) {
          field.classList.add("has-error");
          valid = false;
        } else {
          field.classList.remove("has-error");
        }
      });

      if (!valid) return;

      const submitBtn = document.getElementById("contact-submit-btn");
      const statusEl = document.getElementById("contact-form-status");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Enquiry...";
      }

      setTimeout(() => {
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Business Enquiry";
        }
        if (statusEl) {
          statusEl.style.display = "block";
        }
      }, 600);
    });
  }

  /* --------------------------------------------------------------------------
     Initialize on DOMContentLoaded
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    injectSharedChrome();
    initBentoStockQueue();
    initCategoriesStore();
    initContactForm();
  });
})();
