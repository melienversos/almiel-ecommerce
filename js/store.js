/* ==========================================================================
   ALMIEL — Estado del carrito, cupones, envío simulado y persistencia localStorage
   ========================================================================== */

(function () {
  const STORAGE_KEY = "almiel_cart_v1";
  const STATE_KEY = "almiel_checkout_state_v1";
  const ORDERS_KEY = "almiel_orders_v1";

  function formatCOP(amount) {
    const num = Math.round(Number(amount) || 0);
    return "$" + num.toLocaleString("es-CO") + " COP";
  }

  function formatCOPShort(amount) {
    const num = Math.round(Number(amount) || 0);
    return "$" + num.toLocaleString("es-CO");
  }

  function getProducts() {
    return (window.ALMIEL_DATA && window.ALMIEL_DATA.products) || [];
  }

  function getProductById(id) {
    return getProducts().find((p) => p.id === id) || null;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item) => item && item.id && item.qty > 0 && getProductById(item.id));
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // ignore storage quota errors
    }
    window.dispatchEvent(new CustomEvent("almiel:cart-updated", { detail: { items } }));
  }

  function loadState() {
    const defaults = {
      couponCode: "",
      destinationId: "bogota",
      carrierId: "coordinadora",
      paymentMethod: "wompi",
      wompiChannel: "pse"
    };
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return defaults;
      return Object.assign({}, defaults, JSON.parse(raw));
    } catch (e) {
      return defaults;
    }
  }

  function saveState(partial) {
    const next = Object.assign({}, loadState(), partial);
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(next));
    } catch (e) {
      // ignore
    }
    window.dispatchEvent(new CustomEvent("almiel:state-updated", { detail: next }));
    return next;
  }

  function addItem(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return false;
    const cart = loadCart();
    const existing = cart.find((i) => i.id === productId);
    const addQty = Math.max(1, parseInt(qty, 10) || 1);
    if (existing) {
      existing.qty = Math.min(product.stock, existing.qty + addQty);
    } else {
      cart.push({ id: productId, qty: Math.min(product.stock, addQty) });
    }
    saveCart(cart);
    return true;
  }

  function updateQty(productId, qty) {
    const product = getProductById(productId);
    if (!product) return;
    let cart = loadCart();
    const nextQty = parseInt(qty, 10) || 0;
    if (nextQty <= 0) {
      cart = cart.filter((i) => i.id !== productId);
    } else {
      const item = cart.find((i) => i.id === productId);
      if (item) item.qty = Math.min(product.stock, nextQty);
    }
    saveCart(cart);
  }

  function removeItem(productId) {
    const cart = loadCart().filter((i) => i.id !== productId);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    saveState({ couponCode: "" });
  }

  function getCartItemsDetailed() {
    return loadCart()
      .map((item) => {
        const product = getProductById(item.id);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotal: product.price * item.qty
        };
      })
      .filter(Boolean);
  }

  function getTotalCount() {
    return loadCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getSubtotal() {
    return getCartItemsDetailed().reduce((sum, item) => sum + item.lineTotal, 0);
  }

  function validateCoupon(rawCode, subtotal) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) return { valid: false, message: "Ingresa un código de cupón." };
    const coupon = window.ALMIEL_DATA.coupons[code];
    if (!coupon) {
      return {
        valid: false,
        message: "Cupón no válido. Prueba con FLORECER10, BIENVENIDA o ENVIOGRATIS."
      };
    }
    if (subtotal < coupon.minSubtotal) {
      return {
        valid: false,
        message: `El cupón ${code} aplica para compras desde ${formatCOP(coupon.minSubtotal)}.`
      };
    }
    return { valid: true, coupon, message: `Cupón ${code} aplicado: ${coupon.description}.` };
  }

  function applyCoupon(rawCode) {
    const subtotal = getSubtotal();
    const result = validateCoupon(rawCode, subtotal);
    if (result.valid) {
      saveState({ couponCode: result.coupon.code });
    }
    return result;
  }

  function removeCoupon() {
    saveState({ couponCode: "" });
  }

  function getShippingQuote(destinationId, carrierId, subtotal, couponCode) {
    const data = window.ALMIEL_DATA;
    const dest =
      data.shippingDestinations.find((d) => d.id === destinationId) || data.shippingDestinations[0];
    const carrier = data.carriers.find((c) => c.id === carrierId) || data.carriers[0];
    const rawCost = Math.round((dest.baseRate * carrier.multiplier) / 100) * 100;
    const freeByThreshold = subtotal >= data.brand.freeShippingThreshold;
    const freeByCoupon = String(couponCode || "").toUpperCase() === "ENVIOGRATIS";
    const isFree = subtotal > 0 && (freeByThreshold || freeByCoupon);
    const eta = dest.zone === "principal" ? carrier.etaPrincipal : carrier.etaOther;

    return {
      destination: dest,
      carrier,
      originalCost: rawCost,
      cost: isFree ? 0 : subtotal === 0 ? 0 : rawCost,
      isFree,
      freeReason: freeByThreshold
        ? "Envío gratis por compra desde $180.000 COP"
        : freeByCoupon
        ? "Envío gratis con cupón ENVIOGRATIS"
        : "",
      eta
    };
  }

  function getSummary(overrides = {}) {
    const state = Object.assign({}, loadState(), overrides);
    const items = getCartItemsDetailed();
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    let discount = 0;
    let activeCoupon = null;

    if (state.couponCode && subtotal > 0) {
      const check = validateCoupon(state.couponCode, subtotal);
      if (check.valid) {
        activeCoupon = check.coupon;
        if (activeCoupon.type === "percent") {
          discount = Math.round((subtotal * activeCoupon.value) / 100);
        } else if (activeCoupon.type === "fixed") {
          discount = Math.min(subtotal, activeCoupon.value);
        }
      }
    }

    const shipping = getShippingQuote(
      state.destinationId,
      state.carrierId,
      subtotal,
      activeCoupon ? activeCoupon.code : ""
    );

    const codFee =
      state.paymentMethod === "contraentrega" && shipping.destination.codAvailable && subtotal > 0
        ? window.ALMIEL_DATA.codFee
        : 0;

    const total = Math.max(0, subtotal - discount + shipping.cost + codFee);
    const freeShippingRemaining = Math.max(
      0,
      window.ALMIEL_DATA.brand.freeShippingThreshold - subtotal
    );

    return {
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      discount,
      activeCoupon,
      shipping,
      codFee,
      total,
      freeShippingRemaining,
      state
    };
  }

  function saveOrder(order) {
    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      existing.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(existing.slice(0, 10)));
    } catch (e) {
      // ignore
    }
    return order;
  }

  function getLastOrder() {
    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      return existing[0] || null;
    } catch (e) {
      return null;
    }
  }

  function seedSampleCartIfEmpty() {
    if (loadCart().length === 0) {
      saveCart([
        { id: "agenda-jardin-frambuesa", qty: 1 },
        { id: "stickers-florecer", qty: 1 }
      ]);
      saveState({ couponCode: "FLORECER10", destinationId: "bogota", carrierId: "coordinadora" });
      return true;
    }
    return false;
  }

  window.ALMIEL_STORE = {
    formatCOP,
    formatCOPShort,
    getProducts,
    getProductById,
    loadCart,
    loadState,
    saveState,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    getCartItemsDetailed,
    getTotalCount,
    getSubtotal,
    validateCoupon,
    applyCoupon,
    removeCoupon,
    getShippingQuote,
    getSummary,
    saveOrder,
    getLastOrder,
    seedSampleCartIfEmpty
  };
})();
