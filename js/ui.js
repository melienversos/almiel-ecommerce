/* ==========================================================================
   ALMIEL — Componentes globales de UI (Header, Footer, Cart Drawer, Toasts,
   WhatsApp flotante y renderizadores de tarjetas)
   ========================================================================== */

(function () {
  const NAV_ITEMS = [
    { href: "index.html", label: "Inicio", key: "inicio" },
    { href: "catalogo.html", label: "Catálogo", key: "catalogo" },
    { href: "nosotras.html", label: "Nosotras · FLORECER", key: "nosotras" },
    { href: "blog.html", label: "Blog", key: "blog" },
    { href: "politicas.html", label: "FAQ y Políticas", key: "politicas" }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    let region = document.getElementById("almiel-toast-region");
    if (!region) {
      region = document.createElement("div");
      region.id = "almiel-toast-region";
      region.className = "toast-region";
      region.setAttribute("aria-live", "polite");
      document.body.appendChild(region);
    }
    region.innerHTML = "";
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);
    clearTimeout(region._timer);
    region._timer = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function renderHeader(activeKey) {
    const slot = document.getElementById("site-header-slot");
    if (!slot) return;
    const count = window.ALMIEL_STORE.getTotalCount();

    slot.innerHTML = `
      <a class="skip-link" href="#main-content">Ir al contenido principal</a>
      <div class="promo-bar" role="region" aria-label="Promoción vigente">
        <div class="container promo-bar__inner">
          <span>✨ Envío gratis +$180k · Cupón</span>
          <span class="promo-bar__code">FLORECER10</span>
          <span class="promo-bar__extra">para 10% OFF en tu primera agenda</span>
        </div>
      </div>
      <header class="site-header">
        <div class="container header__inner">
          <a class="brand-logo" href="index.html" aria-label="ALMIEL — Inicio">
            <img src="assets/brand/logo-frambuesa.png" alt="ALMIEL · Florecer en cada hoja" width="134" height="37">
          </a>

          <nav class="nav-desktop" aria-label="Navegación principal">
            ${NAV_ITEMS.map(
              (item) =>
                `<a class="nav-link ${item.key === activeKey ? "is-active" : ""}" href="${item.href}" ${
                  item.key === activeKey ? 'aria-current="page"' : ""
                }>${item.label}</a>`
            ).join("")}
          </nav>

          <div class="header__actions">
            <button type="button" class="icon-btn cart-btn" id="open-cart-drawer" aria-label="Abrir carrito de compras">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span class="sr-only">Carrito</span>
              <span class="cart-badge" data-cart-count>${count}</span>
            </button>
            <button type="button" class="icon-btn menu-toggle" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Abrir menú">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        <nav class="mobile-nav" id="mobile-nav" aria-label="Navegación móvil">
          <ul class="mobile-nav__list">
            ${NAV_ITEMS.map(
              (item) =>
                `<li><a class="mobile-nav__link ${item.key === activeKey ? "is-active" : ""}" href="${item.href}">${item.label}</a></li>`
            ).join("")}
            <li><a class="mobile-nav__link" href="carrito.html">Ver carrito (${count})</a></li>
            <li><a class="mobile-nav__link" href="checkout.html">Finalizar compra</a></li>
          </ul>
        </nav>
      </header>
    `;

    const toggle = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const openDrawerBtn = document.getElementById("open-cart-drawer");
    if (openDrawerBtn) {
      openDrawerBtn.addEventListener("click", openCartDrawer);
    }
  }

  function renderFooter() {
    const slot = document.getElementById("site-footer-slot");
    if (!slot) return;
    const brand = window.ALMIEL_DATA.brand;

    slot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer__grid">
            <div>
              <img class="footer__logo" src="assets/brand/logo-crema.png" alt="ALMIEL" width="132" height="36">
              <p class="footer__tagline">Florecer en cada hoja</p>
              <p style="font-size: 0.9rem; max-width: 34ch;">
                Papelería creativa de autor diseñada en Colombia para acompañarte a organizar tu vida, cultivar propósitos y dedicarte tiempo con el Método FLORECER.
              </p>
              <div class="social-row" aria-label="Redes sociales de ALMIEL">
                <a class="social-link" href="${brand.instagramUrl}" target="_blank" rel="noopener noreferrer" aria-label="Instagram de ALMIEL">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                </a>
                <a class="social-link" href="${brand.tiktokUrl}" target="_blank" rel="noopener noreferrer" aria-label="TikTok de ALMIEL">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                </a>
                <a class="social-link" href="${brand.pinterestUrl}" target="_blank" rel="noopener noreferrer" aria-label="Pinterest de ALMIEL">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/></svg>
                </a>
              </div>
            </div>

            <div class="footer__col">
              <h3>Tienda</h3>
              <ul class="footer__links">
                <li><a href="catalogo.html">Todo el catálogo</a></li>
                <li><a href="catalogo.html?coleccion=jardin-frambuesa">Jardín Frambuesa</a></li>
                <li><a href="catalogo.html?coleccion=jardin-olivo">Jardín de Olivo</a></li>
                <li><a href="catalogo.html?coleccion=luz-de-miel">Luz de Miel</a></li>
                <li><a href="catalogo.html?coleccion=petalo-tinta">Pétalo &amp; Tinta</a></li>
                <li><a href="catalogo.html?categoria=kits">Kits de regalo</a></li>
              </ul>
            </div>

            <div class="footer__col">
              <h3>Información y Legal</h3>
              <ul class="footer__links">
                <li><a href="nosotras.html">Nosotras y Método FLORECER</a></li>
                <li><a href="blog.html">Blog de bienestar</a></li>
                <li><a href="politicas.html#faq">Preguntas frecuentes</a></li>
                <li><a href="politicas.html#envios">Envíos (mipaquete.com)</a></li>
                <li><a href="politicas.html#retracto">Retracto (Ley 1480 / 2439)</a></li>
                <li><a href="politicas.html#pqrs">PQRS y Reversión del pago</a></li>
                <li><a href="politicas.html#datos">Tratamiento de datos (Ley 1581)</a></li>
              </ul>
            </div>

            <div class="footer__col">
              <h3>Atención y Pagos</h3>
              <ul class="footer__links">
                <li>📍 ${brand.city}</li>
                <li>✉️ <a href="mailto:${brand.email}">${brand.email}</a></li>
                <li>💬 WhatsApp: ${brand.phoneDisplay}</li>
                <li>📸 ${brand.instagramHandle}</li>
              </ul>
              <div class="payment-pills" aria-label="Medios de pago y envío">
                <span class="payment-pill">Wompi</span>
                <span class="payment-pill">PSE</span>
                <span class="payment-pill">Nequi</span>
                <span class="payment-pill">Tarjetas</span>
                <span class="payment-pill">Contraentrega</span>
                <span class="payment-pill">mipaquete.com</span>
              </div>
            </div>
          </div>

          <div class="footer__academic" role="note">
            <span>
              <strong>Nota académica:</strong> Este sitio es un <strong>prototipo académico de e-commerce con datos de ejemplo</strong> desarrollado para el curso de E-Commerce de la <strong>Maestría en Marketing Digital</strong>. No realiza transacciones ni cobros reales.
            </span>
            <a href="checkout.html" class="btn btn--sm" style="background: var(--honey); color: var(--ink);">Probar checkout simulado</a>
          </div>

          <div class="footer__bottom">
            <span>© 2026 ALMIEL · Papelería creativa de autor · Colombia.</span>
            <span>Prototipo funcional en HTML, CSS y JavaScript puro.</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderWhatsAppFab() {
    if (document.getElementById("almiel-whatsapp-fab")) return;
    const brand = window.ALMIEL_DATA.brand;
    const msg = encodeURIComponent(
      "Hola ALMIEL 🌸 Me encantaría recibir asesoría sobre las agendas con el Método FLORECER."
    );
    const a = document.createElement("a");
    a.id = "almiel-whatsapp-fab";
    a.className = "whatsapp-fab";
    a.href = `https://wa.me/${brand.whatsappNumber}?text=${msg}`;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Escribir a ALMIEL por WhatsApp");
    a.innerHTML = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.16 1.6 5.97L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.46-8.42ZM12.06 21.8a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
      </svg>
      <span class="whatsapp-fab__label">¿Te ayudamos?</span>
    `;
    document.body.appendChild(a);
  }

  function ensureCartDrawer() {
    if (document.getElementById("almiel-cart-drawer")) return;

    const backdrop = document.createElement("div");
    backdrop.id = "almiel-drawer-backdrop";
    backdrop.className = "drawer-backdrop";
    backdrop.addEventListener("click", closeCartDrawer);

    const drawer = document.createElement("aside");
    drawer.id = "almiel-cart-drawer";
    drawer.className = "cart-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "Tu carrito de compras");

    drawer.innerHTML = `
      <div class="cart-drawer__header">
        <h2 style="font-size: 1.2rem; color: var(--raspberry);">Tu carrito (<span data-cart-count>0</span>)</h2>
        <button type="button" class="icon-btn" id="close-cart-drawer" aria-label="Cerrar carrito">✕</button>
      </div>
      <div class="cart-drawer__progress" id="drawer-shipping-progress"></div>
      <div class="cart-drawer__body" id="drawer-cart-items"></div>
      <div class="cart-drawer__footer" id="drawer-cart-footer"></div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    document.getElementById("close-cart-drawer").addEventListener("click", closeCartDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCartDrawer();
    });
  }

  function renderCartDrawerContents() {
    const summary = window.ALMIEL_STORE.getSummary();
    const { formatCOP } = window.ALMIEL_STORE;
    const progressEl = document.getElementById("drawer-shipping-progress");
    const bodyEl = document.getElementById("drawer-cart-items");
    const footerEl = document.getElementById("drawer-cart-footer");
    if (!bodyEl || !footerEl || !progressEl) return;

    const threshold = window.ALMIEL_DATA.brand.freeShippingThreshold;
    const pct = Math.min(100, Math.round((summary.subtotal / threshold) * 100));

    progressEl.innerHTML =
      summary.freeShippingRemaining === 0 && summary.subtotal > 0
        ? `<span>🌿 ¡Tienes <strong>envío gratis</strong> por mipaquete.com!</span>
           <div class="progress-track"><div class="progress-fill" style="width: 100%"></div></div>`
        : `<span>Te faltan <strong>${formatCOP(summary.freeShippingRemaining)}</strong> para envío gratis en Colombia.</span>
           <div class="progress-track"><div class="progress-fill" style="width: ${pct}%"></div></div>`;

    if (summary.items.length === 0) {
      bodyEl.innerHTML = `
        <div class="empty-state">
          <p style="font-size: 2rem;">🌸</p>
          <h3>Tu carrito está vacío</h3>
          <p style="color: var(--ink-muted); font-size: 0.92rem;">Descubre nuestras agendas edición especial con caja tipo libro y Método FLORECER.</p>
          <a href="catalogo.html" class="btn btn--primary btn--sm">Explorar catálogo</a>
        </div>
      `;
      footerEl.innerHTML = "";
      return;
    }

    bodyEl.innerHTML = summary.items
      .map(
        ({ product, qty, lineTotal }) => `
        <div class="drawer-item">
          <img src="${product.images[0].src}" alt="${escapeHtml(product.name)}">
          <div>
            <a class="drawer-item__title" href="producto.html?id=${product.id}">${escapeHtml(product.name)}</a>
            <div class="drawer-item__price">${formatCOP(lineTotal)}</div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:8px;">
              <div class="qty-control" aria-label="Cantidad">
                <button type="button" data-drawer-dec="${product.id}" aria-label="Disminuir cantidad">−</button>
                <span>${qty}</span>
                <button type="button" data-drawer-inc="${product.id}" aria-label="Aumentar cantidad">+</button>
              </div>
              <button type="button" class="link-remove" data-drawer-remove="${product.id}">Quitar</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    footerEl.innerHTML = `
      <div class="summary-row">
        <span>Subtotal</span>
        <strong>${formatCOP(summary.subtotal)}</strong>
      </div>
      ${
        summary.discount > 0
          ? `<div class="summary-row" style="color: var(--olive-dark);">
               <span>Cupón (${summary.activeCoupon.code})</span>
               <strong>−${formatCOP(summary.discount)}</strong>
             </div>`
          : ""
      }
      <div class="summary-row" style="font-size:0.84rem; color:var(--ink-muted);">
        <span>Envío estimado (mipaquete.com)</span>
        <span>${summary.shipping.isFree ? "Gratis" : formatCOP(summary.shipping.cost)}</span>
      </div>
      <div class="summary-row summary-row--total">
        <span>Total estimado</span>
        <span>${formatCOP(summary.total)}</span>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:4px;">
        <a href="carrito.html" class="btn btn--secondary btn--sm">Ver carrito</a>
        <a href="checkout.html" class="btn btn--primary btn--sm">Ir a pagar</a>
      </div>
    `;

    bodyEl.querySelectorAll("[data-drawer-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-drawer-dec");
        const cur = window.ALMIEL_STORE.loadCart().find((i) => i.id === id);
        if (cur) window.ALMIEL_STORE.updateQty(id, cur.qty - 1);
      });
    });
    bodyEl.querySelectorAll("[data-drawer-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-drawer-inc");
        const cur = window.ALMIEL_STORE.loadCart().find((i) => i.id === id);
        if (cur) window.ALMIEL_STORE.updateQty(id, cur.qty + 1);
      });
    });
    bodyEl.querySelectorAll("[data-drawer-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.ALMIEL_STORE.removeItem(btn.getAttribute("data-drawer-remove"));
      });
    });
  }

  function openCartDrawer() {
    ensureCartDrawer();
    renderCartDrawerContents();
    const toastRegion = document.getElementById("almiel-toast-region");
    if (toastRegion) toastRegion.innerHTML = "";
    document.getElementById("almiel-drawer-backdrop").classList.add("is-open");
    document.getElementById("almiel-cart-drawer").classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    const bd = document.getElementById("almiel-drawer-backdrop");
    const dr = document.getElementById("almiel-cart-drawer");
    if (bd) bd.classList.remove("is-open");
    if (dr) dr.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function syncBadges() {
    const count = window.ALMIEL_STORE.getTotalCount();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = count;
    });
    renderCartDrawerContents();
  }

  function createProductCardHTML(product, index = 4) {
    const { formatCOPShort } = window.ALMIEL_STORE;
    const loadingAttr = index < 4 ? 'loading="eager"' : 'loading="lazy"';
    return `
      <article class="product-card">
        <a class="product-card__media" href="producto.html?id=${product.id}">
          <img src="${product.images[0].src}" alt="${escapeHtml(product.images[0].alt)}" ${loadingAttr} width="480" height="480">
          ${product.badge ? `<span class="product-card__badge">${escapeHtml(product.badge)}</span>` : ""}
        </a>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span>${escapeHtml(product.collectionName)}</span>
            <span class="product-card__rating" aria-label="Calificación ${product.rating} de 5">★ ${product.rating.toFixed(1)}</span>
          </div>
          <h3 class="product-card__title">
            <a href="producto.html?id=${product.id}">${escapeHtml(product.name)}</a>
          </h3>
          <p class="product-card__excerpt">${escapeHtml(product.shortDescription)}</p>
          <div class="product-card__price-row">
            <span class="product-card__price">${formatCOPShort(product.price)} <small style="font-size:0.72em; font-weight:600;">COP</small></span>
            ${
              product.compareAtPrice
                ? `<span class="product-card__compare">${formatCOPShort(product.compareAtPrice)}</span>`
                : ""
            }
          </div>
          <div class="product-card__actions">
            <button type="button" class="btn btn--primary" data-add-to-cart="${product.id}">Agregar al carrito</button>
            <a class="btn btn--ghost" href="producto.html?id=${product.id}" style="flex:0 0 auto;" aria-label="Ver detalles de ${escapeHtml(product.name)}">Ver</a>
          </div>
        </div>
      </article>
    `;
  }

  function bindAddToCartButtons(scope = document) {
    scope.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add-to-cart");
        const product = window.ALMIEL_STORE.getProductById(id);
        if (window.ALMIEL_STORE.addItem(id, 1)) {
          showToast(`✨ "${product.name}" se agregó a tu carrito.`);
          openCartDrawer();
        }
      });
    });
  }

  function initShell(activeKey) {
    renderHeader(activeKey);
    renderFooter();
    ensureCartDrawer();
    renderCartDrawerContents();
    renderWhatsAppFab();
    window.addEventListener("almiel:cart-updated", syncBadges);
    window.addEventListener("almiel:state-updated", syncBadges);
  }

  window.ALMIEL_UI = {
    initShell,
    showToast,
    openCartDrawer,
    closeCartDrawer,
    createProductCardHTML,
    bindAddToCartButtons,
    escapeHtml
  };
})();
