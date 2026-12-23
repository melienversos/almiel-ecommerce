/* ==========================================================================
   ALMIEL — Controladores específicos por página
   ========================================================================== */

(function () {
  const { escapeHtml, createProductCardHTML, bindAddToCartButtons, showToast, openCartDrawer } =
    window.ALMIEL_UI;

  /* ------------------------------------------------------------------------
     1. INICIO (index.html)
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const data = window.ALMIEL_DATA;

    const colGrid = document.getElementById("home-collections");
    if (colGrid) {
      colGrid.innerHTML = data.collections
        .map(
          (c) => `
          <a class="collection-card" href="catalogo.html?coleccion=${c.id}">
            <div class="collection-card__img-wrap">
              <img src="${c.image}" alt="Colección ${escapeHtml(c.name)}" loading="lazy" width="480" height="480">
            </div>
            <div class="collection-card__body">
              <span style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">
                <span class="collection-card__dot" style="background:${c.accent};"></span>${escapeHtml(c.tagline)}
              </span>
              <h3 class="collection-card__title">${escapeHtml(c.name)}</h3>
              <p class="collection-card__desc">${escapeHtml(c.description)}</p>
              <span class="collection-card__cta">Ver colección →</span>
            </div>
          </a>
        `
        )
        .join("");
    }

    const bestGrid = document.getElementById("home-featured-products");
    if (bestGrid) {
      const featured = data.products.filter((p) => p.featured).slice(0, 4);
      bestGrid.innerHTML = featured.map((p, idx) => createProductCardHTML(p, idx)).join("");
      bindAddToCartButtons(bestGrid);
    }

    const testGrid = document.getElementById("home-testimonials");
    if (testGrid) {
      testGrid.innerHTML = data.testimonials
        .map(
          (t) => `
          <article class="testimonial-card">
            <div class="testimonial-card__stars" aria-label="5 de 5 estrellas">★★★★★</div>
            <p class="testimonial-card__quote">“${escapeHtml(t.quote)}”</p>
            <div class="testimonial-card__author">
              <strong>${escapeHtml(t.name)}</strong>
              <span>${escapeHtml(t.role)} · ${escapeHtml(t.product)}</span>
            </div>
          </article>
        `
        )
        .join("");
    }

    const blogGrid = document.getElementById("home-blog");
    if (blogGrid) {
      blogGrid.innerHTML = data.blogPosts
        .map(
          (post) => `
          <article class="blog-card">
            <a class="blog-card__img" href="blog.html?articulo=${post.id}">
              <img src="${post.image}" alt="${escapeHtml(post.title)}" loading="lazy" width="600" height="450">
            </a>
            <div class="blog-card__body">
              <div class="blog-card__meta">
                <span class="pill-tag pill-tag--olive">${escapeHtml(post.category)}</span>
                <span>${escapeHtml(post.readTime)}</span>
              </div>
              <h3 class="blog-card__title">
                <a href="blog.html?articulo=${post.id}">${escapeHtml(post.title)}</a>
              </h3>
              <p class="blog-card__excerpt">${escapeHtml(post.excerpt)}</p>
              <a class="collection-card__cta" href="blog.html?articulo=${post.id}">Leer artículo →</a>
            </div>
          </article>
        `
        )
        .join("");
    }

    const nlForm = document.getElementById("newsletter-form");
    if (nlForm) {
      nlForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = nlForm.querySelector("input[type='email']");
        if (input && input.value.trim()) {
          showToast("💌 ¡Bienvenida a ALMIEL! Usa el cupón FLORECER10 para 10% OFF.");
          input.value = "";
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. CATÁLOGO (catalogo.html)
     ------------------------------------------------------------------------ */
  function initCatalogPage() {
    const data = window.ALMIEL_DATA;
    const params = new URLSearchParams(window.location.search);

    const state = {
      collection: params.get("coleccion") || "todas",
      category: params.get("categoria") || "todos",
      search: "",
      sort: "destacados"
    };

    const colWrap = document.getElementById("filter-collections");
    const catWrap = document.getElementById("filter-categories");
    const grid = document.getElementById("catalog-grid");
    const countEl = document.getElementById("catalog-count");
    const searchInput = document.getElementById("catalog-search");
    const sortSelect = document.getElementById("catalog-sort");

    function renderFilters() {
      if (colWrap) {
        const items = [{ id: "todas", name: "Todas las colecciones" }, ...data.collections];
        colWrap.innerHTML =
          '<span class="filter-group__label">Colección:</span>' +
          items
            .map(
              (c) =>
                `<button type="button" class="filter-chip ${state.collection === c.id ? "is-active" : ""}" data-col="${c.id}">${escapeHtml(c.name)}</button>`
            )
            .join("");
        colWrap.querySelectorAll("[data-col]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.collection = btn.getAttribute("data-col");
            renderFilters();
            renderProducts();
          });
        });
      }

      if (catWrap) {
        catWrap.innerHTML =
          '<span class="filter-group__label">Tipo:</span>' +
          data.categories
            .map(
              (c) =>
                `<button type="button" class="filter-chip filter-chip--olive ${state.category === c.id ? "is-active" : ""}" data-cat="${c.id}">${escapeHtml(c.label)}</button>`
            )
            .join("");
        catWrap.querySelectorAll("[data-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.category = btn.getAttribute("data-cat");
            renderFilters();
            renderProducts();
          });
        });
      }
    }

    function renderProducts() {
      if (!grid) return;
      const q = state.search.trim().toLowerCase();
      let list = data.products.filter((p) => {
        if (state.collection !== "todas" && p.collection !== state.collection) return false;
        if (state.category !== "todos" && p.category !== state.category) return false;
        if (q) {
          const hay = `${p.name} ${p.subtitle} ${p.collectionName} ${p.shortDescription}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (state.sort === "precio-asc") list = [...list].sort((a, b) => a.price - b.price);
      if (state.sort === "precio-desc") list = [...list].sort((a, b) => b.price - a.price);
      if (state.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

      if (countEl) {
        countEl.textContent = `Mostrando ${list.length} de ${data.products.length} productos de autor`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1; background: var(--surface); border-radius: var(--radius-lg); border: 1px solid var(--border);">
            <h3>No encontramos productos con esos filtros</h3>
            <p style="color: var(--ink-muted);">Prueba quitando algún filtro para explorar toda nuestra papelería.</p>
            <button type="button" class="btn btn--secondary btn--sm" id="reset-catalog-filters">Ver todo el catálogo</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-catalog-filters");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            state.collection = "todas";
            state.category = "todos";
            state.search = "";
            if (searchInput) searchInput.value = "";
            renderFilters();
            renderProducts();
          });
        }
        return;
      }

      grid.innerHTML = list.map((p, idx) => createProductCardHTML(p, idx)).join("");
      bindAddToCartButtons(grid);
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        renderProducts();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderProducts();
      });
    }

    renderFilters();
    renderProducts();
  }

  /* ------------------------------------------------------------------------
     3. FICHA DE PRODUCTO (producto.html)
     ------------------------------------------------------------------------ */
  function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || window.ALMIEL_DATA.products[0].id;
    const product = window.ALMIEL_STORE.getProductById(id) || window.ALMIEL_DATA.products[0];
    const { formatCOP } = window.ALMIEL_STORE;

    document.title = `${product.name} | ALMIEL`;

    // Datos estructurados Schema.org Product para SEO e-commerce
    const existingLd = document.getElementById("pdp-jsonld");
    if (existingLd) existingLd.remove();
    const ld = document.createElement("script");
    ld.id = "pdp-jsonld";
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.shortDescription,
      image: product.images.map((i) => i.src),
      brand: { "@type": "Brand", name: "ALMIEL" },
      offers: {
        "@type": "Offer",
        priceCurrency: "COP",
        price: product.price,
        availability: "https://schema.org/InStock"
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.reviewsCount
      }
    });
    document.head.appendChild(ld);

    const crumb = document.getElementById("pdp-breadcrumb-name");
    if (crumb) crumb.textContent = product.name;

    const root = document.getElementById("pdp-container");
    if (!root) return;

    const destinations = window.ALMIEL_DATA.shippingDestinations;

    root.innerHTML = `
      <div class="product-detail">
        <div class="gallery">
          <div class="gallery__main">
            <img id="pdp-main-img" src="${product.images[0].src}" alt="${escapeHtml(product.images[0].alt)}">
          </div>
          <div class="gallery__thumbs" role="list" aria-label="Vistas del producto">
            ${product.images
              .map(
                (img, idx) => `
                <button type="button" class="gallery__thumb ${idx === 0 ? "is-active" : ""}" data-thumb-idx="${idx}" aria-label="Ver imagen ${idx + 1}">
                  <img src="${img.src}" alt="${escapeHtml(img.alt)}">
                </button>
              `
              )
              .join("")}
          </div>
        </div>

        <div class="pdp-info">
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <span class="pill-tag pill-tag--olive">${escapeHtml(product.collectionName)}</span>
            ${product.badge ? `<span class="pill-tag">${escapeHtml(product.badge)}</span>` : ""}
            <span style="font-size:0.88rem; color:var(--honey-text); font-weight:700;">★ ${product.rating.toFixed(1)} (${product.reviewsCount} reseñas)</span>
          </div>

          <h1 class="pdp-info__title">${escapeHtml(product.name)}</h1>
          <p class="pdp-info__subtitle">${escapeHtml(product.subtitle)}</p>

          <div class="pdp-price-block">
            <span class="pdp-price">${formatCOP(product.price)}</span>
            ${
              product.compareAtPrice
                ? `<span class="product-card__compare" style="font-size:1rem;">${formatCOP(product.compareAtPrice)}</span>`
                : ""
            }
            <span style="font-size:0.84rem; color:var(--olive-dark); font-weight:600; margin-left:auto;">✓ Disponible (${product.stock} uds.)</span>
          </div>

          <p style="color:var(--ink-muted);">${escapeHtml(product.longDescription)}</p>

          <div class="pdp-buy-row">
            <div class="qty-control" aria-label="Seleccionar cantidad">
              <button type="button" id="pdp-qty-dec" aria-label="Disminuir cantidad">−</button>
              <span id="pdp-qty-val">1</span>
              <button type="button" id="pdp-qty-inc" aria-label="Aumentar cantidad">+</button>
            </div>
            <button type="button" class="btn btn--primary btn--lg" id="pdp-add-btn" style="flex:1;">Agregar al carrito</button>
            <a href="checkout.html" class="btn btn--secondary btn--lg" id="pdp-buy-now">Comprar ahora</a>
          </div>

          <div class="pdp-shipping-mini">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong>📦 Calcula tu envío con mipaquete.com</strong>
              <span style="font-size:0.8rem; color:var(--olive-dark);">Gratis desde $180.000 COP</span>
            </div>
            <select id="pdp-ship-city" aria-label="Selecciona tu ciudad de destino">
              ${destinations.map((d) => `<option value="${d.id}">${escapeHtml(d.label)}</option>`).join("")}
            </select>
            <div id="pdp-ship-result" style="font-size:0.88rem; color:var(--ink);"></div>
          </div>

          <div class="pdp-specs">
            <div>
              <h3>Qué incluye esta edición</h3>
              <ul>${product.includes.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            </div>
            <div>
              <h3>Materiales y acabados</h3>
              <ul>${product.materials.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:12px; padding-top:12px; border-top:1px solid var(--border);">
              <div><strong style="font-size:0.82rem; color:var(--raspberry); display:block;">Medidas</strong><span style="font-size:0.88rem; color:var(--ink-muted);">${escapeHtml(product.dimensions)}</span></div>
              <div><strong style="font-size:0.82rem; color:var(--raspberry); display:block;">Encuadernación</strong><span style="font-size:0.88rem; color:var(--ink-muted);">${escapeHtml(product.binding)}</span></div>
              <div><strong style="font-size:0.82rem; color:var(--raspberry); display:block;">Peso aprox.</strong><span style="font-size:0.88rem; color:var(--ink-muted);">${escapeHtml(product.weight)}</span></div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Gallery thumbs
    const mainImg = document.getElementById("pdp-main-img");
    root.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-thumb-idx"));
        mainImg.src = product.images[idx].src;
        mainImg.alt = product.images[idx].alt;
        root.querySelectorAll(".gallery__thumb").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });

    // Qty & add
    let qty = 1;
    const qtyVal = document.getElementById("pdp-qty-val");
    document.getElementById("pdp-qty-dec").addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      qtyVal.textContent = qty;
    });
    document.getElementById("pdp-qty-inc").addEventListener("click", () => {
      qty = Math.min(product.stock, qty + 1);
      qtyVal.textContent = qty;
    });
    document.getElementById("pdp-add-btn").addEventListener("click", () => {
      window.ALMIEL_STORE.addItem(product.id, qty);
      showToast(`✨ Agregaste ${qty} × "${product.name}" a tu carrito.`);
      openCartDrawer();
    });
    document.getElementById("pdp-buy-now").addEventListener("click", (e) => {
      e.preventDefault();
      window.ALMIEL_STORE.addItem(product.id, qty);
      window.location.href = "checkout.html";
    });

    // Mini shipping calculator
    const shipCity = document.getElementById("pdp-ship-city");
    const shipRes = document.getElementById("pdp-ship-result");
    function updateMiniShipping() {
      const q = window.ALMIEL_STORE.getShippingQuote(shipCity.value, "coordinadora", product.price * qty, "");
      shipRes.innerHTML = q.isFree
        ? `🌿 <strong>Envío gratis</strong> vía ${q.carrier.name} (${q.eta}).`
        : `Coordinadora vía mipaquete.com: <strong>${formatCOP(q.cost)}</strong> · Entrega estimada: ${q.eta}. ${
            q.destination.codAvailable ? "Acepta contraentrega." : "Pago en línea con Wompi."
          }`;
    }
    shipCity.addEventListener("change", updateMiniShipping);
    updateMiniShipping();

    // Barra sticky inferior en móvil solo al pasar el CTA principal hacia abajo
    const stickyBar = document.createElement("div");
    stickyBar.className = "pdp-mobile-sticky";
    stickyBar.innerHTML = `
      <div style="min-width:0; flex:1;">
        <div style="font-size:0.76rem; color:var(--ink-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(product.name)}</div>
        <strong style="font-family:var(--font-display); color:var(--raspberry); font-size:1rem;">${formatCOP(product.price)}</strong>
      </div>
      <button type="button" class="btn btn--primary btn--sm" id="pdp-sticky-add">Agregar</button>
    `;
    document.body.appendChild(stickyBar);
    document.getElementById("pdp-sticky-add").addEventListener("click", () => {
      window.ALMIEL_STORE.addItem(product.id, qty);
      openCartDrawer();
    });

    const mainAddBtn = document.getElementById("pdp-add-btn");
    const updateStickyVisibility = () => {
      if (!mainAddBtn) return;
      const rect = mainAddBtn.getBoundingClientRect();
      const show = rect.bottom < 0;
      stickyBar.classList.toggle("is-visible", show);
      document.body.classList.toggle("has-sticky-atc", show);
    };
    window.addEventListener("scroll", updateStickyVisibility, { passive: true });
    updateStickyVisibility();

    // Related products
    const relGrid = document.getElementById("pdp-related");
    if (relGrid) {
      const related = window.ALMIEL_DATA.products.filter((p) => p.id !== product.id).slice(0, 4);
      relGrid.innerHTML = related.map((p, idx) => createProductCardHTML(p, idx + 4)).join("");
      bindAddToCartButtons(relGrid);
    }
  }

  /* ------------------------------------------------------------------------
     4. CARRITO COMPLETO (carrito.html)
     ------------------------------------------------------------------------ */
  function initCartPage() {
    const container = document.getElementById("cart-page-root");
    if (!container) return;

    function render() {
      const summary = window.ALMIEL_STORE.getSummary();
      const { formatCOP } = window.ALMIEL_STORE;
      const data = window.ALMIEL_DATA;

      if (summary.items.length === 0) {
        container.innerHTML = `
          <div class="card-panel empty-state">
            <p style="font-size:2.4rem;">🌸</p>
            <h2>Tu carrito está vacío</h2>
            <p style="color:var(--ink-muted); max-width:46ch;">Explora nuestras agendas 2027 edición especial con caja tipo libro, libretas y kits de regalo, o carga un carrito de ejemplo para probar el simulador.</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center;">
              <a href="catalogo.html" class="btn btn--primary">Ir al catálogo</a>
              <button type="button" class="btn btn--secondary" id="seed-sample-cart">Cargar pedido de ejemplo</button>
            </div>
          </div>
        `;
        const seedBtn = document.getElementById("seed-sample-cart");
        if (seedBtn) {
          seedBtn.addEventListener("click", () => {
            window.ALMIEL_STORE.seedSampleCartIfEmpty();
            showToast("✨ Cargamos un pedido de ejemplo en tu carrito.");
            render();
          });
        }
        return;
      }

      container.innerHTML = `
        <div class="cart-layout">
          <div class="card-panel">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:18px;">
              <h2 style="margin:0;">Tus productos (${summary.count})</h2>
              <a href="catalogo.html" style="font-size:0.86rem; color:var(--raspberry); font-weight:700; white-space:nowrap;">← Seguir comprando</a>
            </div>
            ${summary.items
              .map(
                ({ product, qty, lineTotal }) => `
                <div class="cart-row">
                  <a href="producto.html?id=${product.id}">
                    <img src="${product.images[0].src}" alt="${escapeHtml(product.name)}">
                  </a>
                  <div>
                    <span style="font-size:0.78rem; color:var(--olive); font-weight:700; text-transform:uppercase;">${escapeHtml(product.collectionName)}</span>
                    <h3 style="font-size:1.05rem; margin:2px 0 4px;">
                      <a href="producto.html?id=${product.id}">${escapeHtml(product.name)}</a>
                    </h3>
                    <span style="font-size:0.88rem; color:var(--ink-muted);">Unitario: ${formatCOP(product.price)}</span>
                    <div class="cart-row__bottom">
                      <div class="qty-control">
                        <button type="button" data-cart-dec="${product.id}" aria-label="Disminuir">−</button>
                        <span>${qty}</span>
                        <button type="button" data-cart-inc="${product.id}" aria-label="Aumentar">+</button>
                      </div>
                      <strong style="color:var(--raspberry); font-family:var(--font-display); font-size:1.08rem;">${formatCOP(lineTotal)}</strong>
                      <button type="button" class="link-remove" data-cart-rem="${product.id}">Eliminar</button>
                    </div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>

          <div style="display:flex; flex-direction:column; gap:18px;">
            <div class="card-panel">
              <h3>📦 Simulador de envío · mipaquete.com</h3>
              <div class="form-grid">
                <div class="field">
                  <label for="cart-city">Ciudad / Departamento</label>
                  <select id="cart-city">
                    ${data.shippingDestinations
                      .map(
                        (d) =>
                          `<option value="${d.id}" ${d.id === summary.state.destinationId ? "selected" : ""}>${escapeHtml(d.label)}</option>`
                      )
                      .join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="cart-carrier">Transportadora (cotizada en mipaquete.com)</label>
                  <select id="cart-carrier">
                    ${data.carriers
                      .map((c) => {
                        const q = window.ALMIEL_STORE.getShippingQuote(
                          summary.state.destinationId,
                          c.id,
                          summary.subtotal,
                          summary.activeCoupon ? summary.activeCoupon.code : ""
                        );
                        return `<option value="${c.id}" ${c.id === summary.state.carrierId ? "selected" : ""}>${escapeHtml(c.name)} · ${
                          q.isFree ? "GRATIS" : window.ALMIEL_STORE.formatCOPShort(q.cost)
                        } (${q.eta})</option>`;
                      })
                      .join("")}
                  </select>
                </div>
              </div>
              <p style="font-size:0.84rem; color:var(--olive-dark); margin-top:10px;">
                ${
                  summary.shipping.isFree
                    ? `🌿 ${summary.shipping.freeReason}`
                    : `Te faltan ${formatCOP(summary.freeShippingRemaining)} para obtener envío gratis.`
                }
              </p>
            </div>

            <div class="card-panel">
              <h3>Resumen del pedido</h3>

              <div style="margin-bottom:16px;">
                <label for="cart-coupon-input" style="font-size:0.85rem; font-weight:700;">¿Tienes un cupón de descuento?</label>
                <div class="coupon-row">
                  <input id="cart-coupon-input" type="text" placeholder="Ej. FLORECER10" value="${escapeHtml(summary.state.couponCode)}">
                  <button type="button" class="btn btn--secondary btn--sm" id="cart-apply-coupon">Aplicar</button>
                </div>
                <div id="cart-coupon-msg" class="coupon-msg ${summary.activeCoupon ? "coupon-msg--ok" : ""}">
                  ${
                    summary.activeCoupon
                      ? `✓ Cupón ${summary.activeCoupon.code} aplicado (${summary.activeCoupon.description}). <button type="button" id="cart-remove-coupon" class="link-remove">Quitar</button>`
                      : ""
                  }
                </div>
                <div class="coupon-hints" aria-label="Cupones de prueba">
                  <button type="button" class="coupon-hint-btn" data-try-coupon="FLORECER10">FLORECER10 (-10%)</button>
                  <button type="button" class="coupon-hint-btn" data-try-coupon="BIENVENIDA">BIENVENIDA (-$15.000)</button>
                  <button type="button" class="coupon-hint-btn" data-try-coupon="ENVIOGRATIS">ENVIOGRATIS</button>
                </div>
              </div>

              <div style="display:flex; flex-direction:column; gap:10px;">
                <div class="summary-row"><span>Subtotal</span><strong>${formatCOP(summary.subtotal)}</strong></div>
                ${
                  summary.discount > 0
                    ? `<div class="summary-row" style="color:var(--olive-dark);"><span>Descuento (${summary.activeCoupon.code})</span><strong>−${formatCOP(summary.discount)}</strong></div>`
                    : ""
                }
                <div class="summary-row">
                  <span>Envío (${summary.shipping.carrier.name})</span>
                  <strong>${summary.shipping.isFree ? "Gratis" : formatCOP(summary.shipping.cost)}</strong>
                </div>
                <div class="summary-row summary-row--total">
                  <span>Total a pagar</span>
                  <span>${formatCOP(summary.total)}</span>
                </div>
              </div>

              <a href="checkout.html" class="btn btn--primary btn--lg btn--full" style="margin-top:18px;">Continuar al checkout →</a>
              <p style="font-size:0.8rem; color:var(--ink-muted); text-align:center; margin-top:10px;">
                Pagos simulados con Wompi (Tarjeta, PSE, Nequi) o Contraentrega.
              </p>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-cart-dec]").forEach((b) =>
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-cart-dec");
          const cur = window.ALMIEL_STORE.loadCart().find((i) => i.id === id);
          if (cur) window.ALMIEL_STORE.updateQty(id, cur.qty - 1);
          render();
        })
      );
      container.querySelectorAll("[data-cart-inc]").forEach((b) =>
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-cart-inc");
          const cur = window.ALMIEL_STORE.loadCart().find((i) => i.id === id);
          if (cur) window.ALMIEL_STORE.updateQty(id, cur.qty + 1);
          render();
        })
      );
      container.querySelectorAll("[data-cart-rem]").forEach((b) =>
        b.addEventListener("click", () => {
          window.ALMIEL_STORE.removeItem(b.getAttribute("data-cart-rem"));
          render();
        })
      );

      document.getElementById("cart-city").addEventListener("change", (e) => {
        window.ALMIEL_STORE.saveState({ destinationId: e.target.value });
        render();
      });
      document.getElementById("cart-carrier").addEventListener("change", (e) => {
        window.ALMIEL_STORE.saveState({ carrierId: e.target.value });
        render();
      });

      const applyCode = (code) => {
        const res = window.ALMIEL_STORE.applyCoupon(code);
        render();
        const msgEl = document.getElementById("cart-coupon-msg");
        if (msgEl && !res.valid) {
          msgEl.className = "coupon-msg coupon-msg--err";
          msgEl.textContent = res.message;
        } else if (res.valid) {
          showToast(`✨ ${res.message}`);
        }
      };

      document.getElementById("cart-apply-coupon").addEventListener("click", () => {
        applyCode(document.getElementById("cart-coupon-input").value);
      });

      const remCoupon = document.getElementById("cart-remove-coupon");
      if (remCoupon) {
        remCoupon.addEventListener("click", () => {
          window.ALMIEL_STORE.removeCoupon();
          render();
        });
      }

      container.querySelectorAll("[data-try-coupon]").forEach((btn) => {
        btn.addEventListener("click", () => applyCode(btn.getAttribute("data-try-coupon")));
      });
    }

    render();
    window.addEventListener("almiel:cart-updated", render);
  }

  /* ------------------------------------------------------------------------
     5. CHECKOUT SIMULADO (checkout.html)
     ------------------------------------------------------------------------ */
  function initCheckoutPage() {
    const root = document.getElementById("checkout-root");
    if (!root) return;

    let completedOrder = null;
    const formValues = {
      fullName: "",
      email: "",
      phone: "",
      document: "",
      address: "",
      neighborhood: "",
      notes: ""
    };

    function fillSampleIsabella() {
      const seeded = window.ALMIEL_STORE.seedSampleCartIfEmpty();
      Object.assign(formValues, window.ALMIEL_DATA.sampleCustomer);
      window.ALMIEL_STORE.saveState({
        destinationId: window.ALMIEL_DATA.sampleCustomer.city,
        carrierId: "coordinadora",
        paymentMethod: "wompi",
        wompiChannel: "nequi"
      });
      showToast(
        seeded
          ? "🌸 Cargamos el pedido y datos de ejemplo de Isabella."
          : "🌸 Datos de envío de ejemplo (Isabella) cargados."
      );
      render();
    }

    function renderConfirmation(order) {
      const { formatCOP } = window.ALMIEL_STORE;
      root.innerHTML = `
        <div class="confirmation-card">
          <div class="confirmation-badge" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div style="text-align:center; margin-bottom:24px;">
            <span class="pill-tag pill-tag--olive">Pedido simulado confirmado</span>
            <h2 style="font-size:clamp(1.6rem,3vw,2.2rem); color:var(--raspberry); margin-top:10px;">¡Gracias por florecer con ALMIEL, ${escapeHtml(order.customer.fullName.split(" ")[0])}!</h2>
            <p style="color:var(--ink-muted); margin-top:6px;">Hemos generado tu orden de ejemplo <strong>${order.orderNumber}</strong>. No se realizó ningún cobro real.</p>
          </div>

          <div class="sim-notice">
            <strong>Simulación académica:</strong> Este comprobante corresponde al flujo simulado de pago (${escapeHtml(order.paymentLabel)}) y despacho logístico vía <strong>mipaquete.com</strong>.
          </div>

          <div class="form-grid form-grid--2" style="background:var(--cream); padding:18px; border-radius:var(--radius-md); margin-bottom:20px; font-size:0.9rem;">
            <div>
              <strong style="color:var(--raspberry); display:block; margin-bottom:4px;">Datos de envío</strong>
              <div>${escapeHtml(order.customer.fullName)}</div>
              <div>${escapeHtml(order.customer.address)} · ${escapeHtml(order.customer.neighborhood)}</div>
              <div>${escapeHtml(order.shipping.destination.label)}</div>
              <div>Tel: ${escapeHtml(order.customer.phone)} · ${escapeHtml(order.customer.email)}</div>
            </div>
            <div>
              <strong style="color:var(--raspberry); display:block; margin-bottom:4px;">Logística y pago</strong>
              <div>Transportadora: <strong>${escapeHtml(order.shipping.carrier.name)}</strong> (mipaquete.com)</div>
              <div>Entrega estimada: ${escapeHtml(order.shipping.eta)}</div>
              <div>Guía simulada: <code>${order.trackingCode}</code></div>
              <div>Método de pago: <strong>${escapeHtml(order.paymentLabel)}</strong></div>
            </div>
          </div>

          <div style="border-top:1px solid var(--border); padding-top:16px; display:flex; flex-direction:column; gap:10px;">
            ${order.items
              .map(
                (i) => `
                <div class="summary-row">
                  <span>${i.qty} × ${escapeHtml(i.product.name)}</span>
                  <strong>${formatCOP(i.lineTotal)}</strong>
                </div>
              `
              )
              .join("")}
            ${
              order.discount > 0
                ? `<div class="summary-row" style="color:var(--olive-dark);"><span>Descuento (${order.couponCode})</span><strong>−${formatCOP(order.discount)}</strong></div>`
                : ""
            }
            <div class="summary-row"><span>Envío (${escapeHtml(order.shipping.carrier.name)})</span><strong>${order.shipping.isFree ? "Gratis" : formatCOP(order.shipping.cost)}</strong></div>
            ${
              order.codFee > 0
                ? `<div class="summary-row"><span>Recaudo contraentrega</span><strong>${formatCOP(order.codFee)}</strong></div>`
                : ""
            }
            <div class="summary-row summary-row--total"><span>Total confirmado</span><span>${formatCOP(order.total)}</span></div>
          </div>

          <div class="no-print" style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center; margin-top:26px;">
            <button type="button" class="btn btn--secondary" onclick="window.print()">Imprimir / Guardar PDF</button>
            <a href="catalogo.html" class="btn btn--primary">Seguir explorando ALMIEL</a>
          </div>
        </div>
      `;
    }

    function render() {
      if (completedOrder) {
        renderConfirmation(completedOrder);
        return;
      }

      const summary = window.ALMIEL_STORE.getSummary();
      const { formatCOP } = window.ALMIEL_STORE;
      const data = window.ALMIEL_DATA;

      if (summary.items.length === 0) {
        root.innerHTML = `
          <div class="card-panel empty-state">
            <p style="font-size:2.4rem;">🛍️</p>
            <h2>Aún no tienes productos en tu carrito</h2>
            <p style="color:var(--ink-muted); max-width:50ch;">Puedes agregar productos desde el catálogo o cargar nuestro <strong>pedido de ejemplo de Isabella</strong> con un solo clic para probar todo el checkout simulado.</p>
            <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center;">
              <button type="button" class="btn btn--primary" id="btn-load-isabella-empty">Cargar pedido de ejemplo (Isabella)</button>
              <a href="catalogo.html" class="btn btn--secondary">Explorar catálogo</a>
            </div>
          </div>
        `;
        document
          .getElementById("btn-load-isabella-empty")
          .addEventListener("click", fillSampleIsabella);
        return;
      }

      const state = summary.state;
      const codAllowed = summary.shipping.destination.codAvailable;

      root.innerHTML = `
        <div class="sim-notice sim-notice--inline">
          <span>🎓 <strong>Modo demostración académica:</strong> Checkout 100% simulado sin pasarela real. Puedes autocompletar el formulario con el perfil de Isabella.</span>
          <button type="button" class="btn btn--olive btn--sm" id="btn-fill-sample" style="flex-shrink:0;">Autocompletar ejemplo (Isabella)</button>
        </div>

        <details class="mobile-order-summary">
          <summary>
            <span style="font-size:0.94rem;">🛍️ Resumen (${summary.count})</span>
            <span style="color:var(--raspberry); white-space:nowrap; font-size:0.94rem;">${formatCOP(summary.total)} ▾</span>
          </summary>
          <div class="mobile-order-summary__body">
            ${summary.items
              .map(
                ({ product, qty, lineTotal }) =>
                  `<div class="summary-row" style="font-size:0.88rem;"><span>${qty} × ${escapeHtml(product.name)}</span><strong>${formatCOP(lineTotal)}</strong></div>`
              )
              .join("")}
            ${
              summary.discount > 0
                ? `<div class="summary-row" style="font-size:0.88rem; color:var(--olive-dark);"><span>Cupón (${summary.activeCoupon.code})</span><strong>−${formatCOP(summary.discount)}</strong></div>`
                : ""
            }
            <div class="summary-row" style="font-size:0.88rem;"><span>Envío (${summary.shipping.carrier.name})</span><strong>${summary.shipping.isFree ? "Gratis" : formatCOP(summary.shipping.cost)}</strong></div>
            ${
              summary.codFee > 0
                ? `<div class="summary-row" style="font-size:0.88rem;"><span>Recaudo contraentrega</span><strong>${formatCOP(summary.codFee)}</strong></div>`
                : ""
            }
          </div>
        </details>

        <form id="checkout-form" class="checkout-layout" novalidate>
          <div style="display:flex; flex-direction:column; gap:20px;">
            <div class="card-panel">
              <h2>1. Datos de contacto y envío</h2>
              <div class="form-grid form-grid--2">
                <div class="field">
                  <label for="co-name">Nombre completo *</label>
                  <input id="co-name" name="fullName" required value="${escapeHtml(formValues.fullName)}" placeholder="Ej. Isabella Morales">
                </div>
                <div class="field">
                  <label for="co-doc">Cédula de ciudadanía *</label>
                  <input id="co-doc" name="document" required value="${escapeHtml(formValues.document)}" placeholder="Ej. 1020845612">
                </div>
                <div class="field">
                  <label for="co-email">Correo electrónico *</label>
                  <input id="co-email" name="email" type="email" required value="${escapeHtml(formValues.email)}" placeholder="correo@ejemplo.co">
                </div>
                <div class="field">
                  <label for="co-phone">Celular / WhatsApp *</label>
                  <input id="co-phone" name="phone" type="tel" required value="${escapeHtml(formValues.phone)}" placeholder="Ej. 312 489 7210">
                </div>
                <div class="field">
                  <label for="co-city">Ciudad / Departamento *</label>
                  <select id="co-city" name="city">
                    ${data.shippingDestinations
                      .map(
                        (d) =>
                          `<option value="${d.id}" ${d.id === state.destinationId ? "selected" : ""}>${escapeHtml(d.label)}</option>`
                      )
                      .join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="co-neighborhood">Barrio / Localidad *</label>
                  <input id="co-neighborhood" name="neighborhood" required value="${escapeHtml(formValues.neighborhood)}" placeholder="Ej. Chicó Norte">
                </div>
              </div>
              <div class="form-grid" style="margin-top:14px;">
                <div class="field">
                  <label for="co-address">Dirección exacta (calle, número, apto/casa) *</label>
                  <input id="co-address" name="address" required value="${escapeHtml(formValues.address)}" placeholder="Ej. Calle 85 # 14-32, Apto 502">
                </div>
                <div class="field">
                  <label for="co-notes">Indicaciones de entrega o dedicatoria (opcional)</label>
                  <textarea id="co-notes" name="notes" rows="2" placeholder="Ej. Dejar en portería / Es un regalo">${escapeHtml(formValues.notes)}</textarea>
                </div>
              </div>
            </div>

            <div class="card-panel">
              <h2>2. Envío a través de mipaquete.com</h2>
              <div class="option-card-list">
                ${data.carriers
                  .map((c) => {
                    const q = window.ALMIEL_STORE.getShippingQuote(
                      state.destinationId,
                      c.id,
                      summary.subtotal,
                      summary.activeCoupon ? summary.activeCoupon.code : ""
                    );
                    const selected = c.id === state.carrierId;
                    return `
                      <label class="option-card ${selected ? "is-selected" : ""}">
                        <div style="display:flex; gap:12px;">
                          <input type="radio" name="carrier" value="${c.id}" ${selected ? "checked" : ""}>
                          <div>
                            <strong>${escapeHtml(c.name)}</strong> <span class="pill-tag pill-tag--olive" style="margin-left:6px;">${escapeHtml(c.badge)}</span>
                            <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:2px;">Cotizado con mipaquete.com · Entrega: ${escapeHtml(q.eta)}</div>
                          </div>
                        </div>
                        <strong style="color:var(--raspberry); white-space:nowrap;">${q.isFree ? "Gratis" : formatCOP(q.cost)}</strong>
                      </label>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <div class="card-panel">
              <h2>3. Método de pago (simulado)</h2>
              <div class="option-card-list">
                <label class="option-card ${state.paymentMethod === "wompi" ? "is-selected" : ""}">
                  <div style="display:flex; gap:12px; width:100%;">
                    <input type="radio" name="paymentMethod" value="wompi" ${state.paymentMethod === "wompi" ? "checked" : ""}>
                    <div style="flex:1;">
                      <strong>Wompi · Pago en línea seguro (Simulado)</strong>
                      <div style="font-size:0.84rem; color:var(--ink-muted);">Tarjeta crédito/débito, PSE o Nequi · Sin recargos adicionales.</div>
                      ${
                        state.paymentMethod === "wompi"
                          ? `<div class="wompi-channels" role="radiogroup" aria-label="Canal Wompi">
                               ${[
                                 { id: "tarjeta", label: "💳 Tarjeta" },
                                 { id: "pse", label: "🏦 PSE" },
                                 { id: "nequi", label: "📱 Nequi" }
                               ]
                                 .map(
                                   (ch) =>
                                     `<button type="button" class="wompi-channel ${state.wompiChannel === ch.id ? "is-selected" : ""}" data-wompi-ch="${ch.id}">${ch.label}</button>`
                                 )
                                 .join("")}
                             </div>`
                          : ""
                      }
                    </div>
                  </div>
                </label>

                <label class="option-card ${state.paymentMethod === "contraentrega" ? "is-selected" : ""}" style="${!codAllowed ? "opacity:0.55;" : ""}">
                  <div style="display:flex; gap:12px;">
                    <input type="radio" name="paymentMethod" value="contraentrega" ${state.paymentMethod === "contraentrega" ? "checked" : ""} ${!codAllowed ? "disabled" : ""}>
                    <div>
                      <strong>Pago contraentrega en efectivo</strong>
                      <div style="font-size:0.84rem; color:var(--ink-muted);">
                        ${
                          codAllowed
                            ? `Pagas al recibir tu pedido con la transportadora (+${formatCOP(data.codFee)} por recaudo logístico).`
                            : "Disponible únicamente en ciudades principales y Eje Cafetero."
                        }
                      </div>
                    </div>
                  </div>
                </label>
              </div>

              <label style="display:flex; align-items:flex-start; gap:10px; margin-top:18px; font-size:0.86rem; color:var(--ink-muted); cursor:pointer;">
                <input type="checkbox" id="co-terms" checked style="margin-top:4px; accent-color:var(--raspberry);">
                <span>Acepto las <a href="politicas.html#datos" target="_blank" style="color:var(--raspberry); text-decoration:underline;">políticas de tratamiento de datos (Ley 1581 de 2012)</a>, el <a href="politicas.html#retracto" target="_blank" style="color:var(--raspberry); text-decoration:underline;">derecho de retracto (Ley 1480 de 2011 y Ley 2439 de 2024)</a> y conozco el canal de <a href="politicas.html#pqrs" target="_blank" style="color:var(--raspberry); text-decoration:underline;">PQRS y reversión del pago</a>.</span>
              </label>
            </div>
          </div>

          <aside class="card-panel checkout-aside">
            <h3>Resumen de compra</h3>
            <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:16px; padding-bottom:16px; border-bottom:1px solid var(--border);">
              ${summary.items
                .map(
                  ({ product, qty, lineTotal }) => `
                  <div style="display:flex; gap:12px; align-items:center;">
                    <img src="${product.images[0].src}" alt="${escapeHtml(product.name)}" style="width:54px; height:54px; border-radius:10px; object-fit:cover;">
                    <div style="flex:1; font-size:0.88rem;">
                      <strong style="display:block;">${escapeHtml(product.name)}</strong>
                      <span style="color:var(--ink-muted);">Cantidad: ${qty}</span>
                    </div>
                    <strong style="font-size:0.9rem;">${formatCOP(lineTotal)}</strong>
                  </div>
                `
                )
                .join("")}
            </div>

            <div style="margin-bottom:14px; padding-bottom:14px; border-bottom:1px solid var(--border);">
              <label for="co-coupon-input" style="font-size:0.82rem; font-weight:700; display:block; margin-bottom:6px;">Cupón de descuento (ej. FLORECER10)</label>
              <div class="coupon-row" style="margin-top:0;">
                <input id="co-coupon-input" type="text" placeholder="FLORECER10" value="${escapeHtml(state.couponCode)}">
                <button type="button" class="btn btn--secondary btn--sm" id="co-apply-coupon">Aplicar</button>
              </div>
              <div id="co-coupon-msg" class="coupon-msg ${summary.activeCoupon ? "coupon-msg--ok" : ""}">
                ${summary.activeCoupon ? `✓ ${summary.activeCoupon.code} aplicado` : ""}
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:9px;">
              <div class="summary-row"><span>Subtotal</span><strong>${formatCOP(summary.subtotal)}</strong></div>
              ${
                summary.discount > 0
                  ? `<div class="summary-row" style="color:var(--olive-dark);"><span>Cupón ${summary.activeCoupon.code}</span><strong>−${formatCOP(summary.discount)}</strong></div>`
                  : ""
              }
              <div class="summary-row"><span>Envío (${summary.shipping.carrier.name})</span><strong>${summary.shipping.isFree ? "Gratis" : formatCOP(summary.shipping.cost)}</strong></div>
              ${
                summary.codFee > 0
                  ? `<div class="summary-row"><span>Recaudo contraentrega</span><strong>${formatCOP(summary.codFee)}</strong></div>`
                  : ""
              }
              <div class="summary-row summary-row--total"><span>Total</span><span>${formatCOP(summary.total)}</span></div>
            </div>

            <div id="co-error" style="color:var(--raspberry); font-size:0.86rem; font-weight:700; margin-top:12px;"></div>

            <button type="submit" class="btn btn--primary btn--lg btn--full" style="margin-top:14px;">
              Confirmar pedido simulado
            </button>
            <a href="carrito.html" class="btn btn--ghost btn--sm btn--full" style="margin-top:8px;">← Volver al carrito</a>
          </aside>
        </form>
      `;

      // Persist inputs on change
      const syncInputs = () => {
        ["fullName", "document", "email", "phone", "address", "neighborhood", "notes"].forEach((k) => {
          const el = root.querySelector(`[name="${k}"]`);
          if (el) formValues[k] = el.value;
        });
      };
      root.querySelectorAll("input, textarea").forEach((el) => el.addEventListener("input", syncInputs));

      document.getElementById("btn-fill-sample").addEventListener("click", fillSampleIsabella);

      const coApplyBtn = document.getElementById("co-apply-coupon");
      if (coApplyBtn) {
        coApplyBtn.addEventListener("click", () => {
          syncInputs();
          const code = document.getElementById("co-coupon-input").value;
          const res = window.ALMIEL_STORE.applyCoupon(code);
          render();
          if (res.valid) {
            showToast(`✨ ${res.message}`);
          } else {
            const msgEl = document.getElementById("co-coupon-msg");
            if (msgEl) {
              msgEl.className = "coupon-msg coupon-msg--err";
              msgEl.textContent = res.message;
            }
          }
        });
      }

      document.getElementById("co-city").addEventListener("change", (e) => {
        syncInputs();
        const dest = data.shippingDestinations.find((d) => d.id === e.target.value);
        const nextPayment = !dest.codAvailable && state.paymentMethod === "contraentrega" ? "wompi" : state.paymentMethod;
        window.ALMIEL_STORE.saveState({ destinationId: e.target.value, paymentMethod: nextPayment });
        render();
      });

      root.querySelectorAll('input[name="carrier"]').forEach((r) => {
        r.addEventListener("change", (e) => {
          syncInputs();
          window.ALMIEL_STORE.saveState({ carrierId: e.target.value });
          render();
        });
      });

      root.querySelectorAll('input[name="paymentMethod"]').forEach((r) => {
        r.addEventListener("change", (e) => {
          syncInputs();
          window.ALMIEL_STORE.saveState({ paymentMethod: e.target.value });
          render();
        });
      });

      root.querySelectorAll("[data-wompi-ch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          syncInputs();
          window.ALMIEL_STORE.saveState({ wompiChannel: btn.getAttribute("data-wompi-ch") });
          render();
        });
      });

      document.getElementById("checkout-form").addEventListener("submit", (e) => {
        e.preventDefault();
        syncInputs();
        const errEl = document.getElementById("co-error");
        const terms = document.getElementById("co-terms");

        if (!formValues.fullName.trim() || !formValues.email.trim() || !formValues.phone.trim() || !formValues.address.trim()) {
          errEl.textContent = "Completa los campos obligatorios (*) o usa el botón «Autocompletar ejemplo (Isabella)».";
          return;
        }
        if (!terms.checked) {
          errEl.textContent = "Debes aceptar las políticas de datos y derecho de retracto para continuar.";
          return;
        }

        const latest = window.ALMIEL_STORE.getSummary();
        const channelLabels = { tarjeta: "Tarjeta", pse: "PSE", nequi: "Nequi" };
        const paymentLabel =
          latest.state.paymentMethod === "wompi"
            ? `Wompi (${channelLabels[latest.state.wompiChannel] || "PSE"})`
            : "Contraentrega en efectivo";

        const orderNum = "ALM-" + String(Math.floor(100000 + Math.random() * 900000));
        const tracking = "MPQ-" + String(Math.floor(10000000 + Math.random() * 90000000));

        completedOrder = window.ALMIEL_STORE.saveOrder({
          orderNumber: orderNum,
          trackingCode: tracking,
          createdAt: new Date().toISOString(),
          customer: { ...formValues },
          items: latest.items,
          subtotal: latest.subtotal,
          discount: latest.discount,
          couponCode: latest.activeCoupon ? latest.activeCoupon.code : "",
          shipping: latest.shipping,
          codFee: latest.codFee,
          total: latest.total,
          paymentLabel
        });

        window.ALMIEL_STORE.clearCart();
        const toastRegion = document.getElementById("almiel-toast-region");
        if (toastRegion) toastRegion.innerHTML = "";
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     6. BLOG (blog.html)
     ------------------------------------------------------------------------ */
  function initBlogPage() {
    const readerSlot = document.getElementById("blog-reader-slot");
    const grid = document.getElementById("blog-list-grid");
    if (!grid) return;

    const posts = window.ALMIEL_DATA.blogPosts;
    const params = new URLSearchParams(window.location.search);
    let activeId = params.get("articulo") || posts[0].id;

    function renderReader() {
      const post = posts.find((p) => p.id === activeId) || posts[0];
      const rel = window.ALMIEL_STORE.getProductById(post.relatedProductId);
      readerSlot.innerHTML = `
        <article class="article-reader">
          <img class="article-reader__hero" src="${post.image}" alt="${escapeHtml(post.title)}">
          <div class="article-reader__body">
            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; font-size:0.86rem; color:var(--ink-muted);">
              <span class="pill-tag pill-tag--olive">${escapeHtml(post.category)}</span>
              <span>${escapeHtml(post.date)}</span>
              <span>·</span>
              <span>${escapeHtml(post.readTime)}</span>
            </div>
            <h2 style="font-size:clamp(1.6rem,3vw,2.2rem); color:var(--raspberry);">${escapeHtml(post.title)}</h2>
            ${post.content.map((p) => `<p style="font-size:1.02rem; color:var(--ink);">${escapeHtml(p)}</p>`).join("")}
            ${
              rel
                ? `<div class="blog-rec-card">
                     <div class="blog-rec-card__top">
                       <img src="${rel.images[0].src}" alt="${escapeHtml(rel.name)}" style="width:64px; height:64px; border-radius:12px; object-fit:cover; flex-shrink:0;">
                       <div style="min-width:0;">
                         <span style="font-size:0.74rem; font-weight:700; color:var(--olive-dark); text-transform:uppercase; display:block;">Recomendado</span>
                         <strong style="display:block; font-family:var(--font-display); font-size:0.96rem;">${escapeHtml(rel.name)}</strong>
                         <span style="color:var(--raspberry); font-weight:700; font-size:0.9rem;">${window.ALMIEL_STORE.formatCOP(rel.price)}</span>
                       </div>
                     </div>
                     <a href="producto.html?id=${rel.id}" class="btn btn--primary btn--sm" style="white-space:nowrap;">Ver producto</a>
                   </div>`
                : ""
            }
          </div>
        </article>
      `;
    }

    function renderList() {
      grid.innerHTML = posts
        .map(
          (post) => `
          <article class="blog-card" style="${post.id === activeId ? "border-color: var(--raspberry); box-shadow: var(--shadow-sm);" : ""}">
            <div class="blog-card__img">
              <img src="${post.image}" alt="${escapeHtml(post.title)}" loading="lazy">
            </div>
            <div class="blog-card__body">
              <div class="blog-card__meta">
                <span class="pill-tag pill-tag--olive">${escapeHtml(post.category)}</span>
                <span>${escapeHtml(post.readTime)}</span>
              </div>
              <h3 class="blog-card__title">${escapeHtml(post.title)}</h3>
              <p class="blog-card__excerpt">${escapeHtml(post.excerpt)}</p>
              <button type="button" class="btn btn--secondary btn--sm" data-open-post="${post.id}">
                ${post.id === activeId ? "Leyendo ahora" : "Leer artículo"}
              </button>
            </div>
          </article>
        `
        )
        .join("");

      grid.querySelectorAll("[data-open-post]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-open-post");
          renderReader();
          renderList();
          readerSlot.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }

    renderReader();
    renderList();
  }

  /* ------------------------------------------------------------------------
     7. FAQ Y POLÍTICAS (politicas.html)
     ------------------------------------------------------------------------ */
  function initPoliciesPage() {
    const faqRoot = document.getElementById("faq-accordion");
    if (faqRoot) {
      faqRoot.innerHTML = window.ALMIEL_DATA.faqs
        .map(
          (f, i) => `
          <details class="faq-item" ${i === 0 ? "open" : ""}>
            <summary>
              <span>${escapeHtml(f.question)}</span>
              <span aria-hidden="true" style="color:var(--raspberry); font-size:1.2rem;">+</span>
            </summary>
            <div class="faq-item__body">${escapeHtml(f.answer)}</div>
          </details>
        `
        )
        .join("");
    }

    const pqrsForm = document.getElementById("pqrs-form");
    const pqrsFeedback = document.getElementById("pqrs-feedback");
    if (pqrsForm && pqrsFeedback) {
      pqrsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const type = document.getElementById("pqrs-type").value;
        const name = document.getElementById("pqrs-name").value.trim();
        const email = document.getElementById("pqrs-email").value.trim();
        const detail = document.getElementById("pqrs-detail").value.trim();
        const order = document.getElementById("pqrs-order").value.trim();

        if (!name || !email || !detail) {
          pqrsFeedback.innerHTML =
            '<p style="color:var(--raspberry); font-weight:700; font-size:0.88rem;">Por favor completa tu nombre, correo electrónico y el detalle de tu solicitud.</p>';
          return;
        }

        const radicado = "PQRS-ALM-" + String(Math.floor(100000 + Math.random() * 900000));
        const fecha = new Date().toLocaleDateString("es-CO", {
          year: "numeric",
          month: "long",
          day: "numeric"
        });

        pqrsFeedback.innerHTML = `
          <div style="background:var(--olive-soft); border:1px solid rgba(79,97,54,0.3); border-radius:var(--radius-md); padding:14px 16px; font-size:0.9rem; color:var(--ink);">
            <strong style="color:var(--olive-dark); display:block; margin-bottom:4px;">✓ Solicitud radicada (simulación académica)</strong>
            <div>Radicado: <strong>${radicado}</strong> · Fecha: ${fecha}</div>
            <div>Tipo: <strong>${escapeHtml(type)}</strong>${order ? ` · Pedido: ${escapeHtml(order)}` : ""}</div>
            <div style="margin-top:4px; color:var(--ink-muted);">Enviaremos respuesta simulada a <strong>${escapeHtml(email)}</strong> conforme a los plazos de la Ley 1480 de 2011 y la Ley 2439 de 2024.</div>
          </div>
        `;
        pqrsForm.reset();
        showToast(`✓ Radicado generado: ${radicado}`);
      });
    }
  }

  /* Boot per page */
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.getAttribute("data-page") || "inicio";
    window.ALMIEL_UI.initShell(page);

    if (page === "inicio") initHomePage();
    if (page === "catalogo") initCatalogPage();
    if (page === "producto") initProductPage();
    if (page === "carrito") initCartPage();
    if (page === "checkout") initCheckoutPage();
    if (page === "blog") initBlogPage();
    if (page === "politicas") initPoliciesPage();
  });
})();
