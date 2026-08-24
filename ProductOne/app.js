// Productone — storefront + basic firewall logic
(function () {
  const grid = document.getElementById("productGrid");
  const catalogTitle = document.getElementById("catalogTitle");
  const catalogCount = document.getElementById("catalogCount");
  const navLinks = document.querySelectorAll(".nav-link");
  const chips = document.querySelectorAll(".chip");

  const cartToggle = document.getElementById("cartToggle");
  const cartClose = document.getElementById("cartClose");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartScrim = document.getElementById("cartScrim");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountEl = document.getElementById("cartCount");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const toastEl = document.getElementById("toast");

  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const externalBar = document.getElementById("externalBar");
  const externalQuery = document.getElementById("externalQuery");
  const externalLinks = document.getElementById("externalLinks");
  const externalClose = document.getElementById("externalClose");

  // Product detail modal
  const productModal = document.getElementById("productModal");
  const modalImg = document.getElementById("modalImg");
  const modalName = document.getElementById("modalName");
  const modalTag = document.getElementById("modalTag");
  const modalBlurb = document.getElementById("modalBlurb");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalPrice = document.getElementById("modalPrice");
  const qtyValue = document.getElementById("qtyValue");
  const modalAddBtn = document.getElementById("modalAddBtn");

  // Basic firewall (simulated)
  const fwDot = document.getElementById("fwDot");
  const fwStatusText = document.getElementById("fwStatusText");
  const fwStatusSub = document.getElementById("fwStatusSub");
  const fwToggleBtn = document.getElementById("fwToggle");
  const fwAllowedEl = document.getElementById("fwAllowed");
  const fwBlockedEl = document.getElementById("fwBlocked");
  const fwRateEl = document.getElementById("fwRate");
  const fwIpForm = document.getElementById("fwIpForm");
  const fwIpInput = document.getElementById("fwIpInput");
  const fwIpList = document.getElementById("fwIpList");
  const fwLogBody = document.getElementById("fwLogBody");
  const fwPauseBtn = document.getElementById("fwPauseBtn");
  const fwClearBtn = document.getElementById("fwClearBtn");

  const CATEGORY_LABELS = {
    all: "All products",
    laptops: "Laptops",
    desktops: "Desktops",
    components: "Components",
    accessories: "Accessories"
  };

  // Other sales/marketplace sites to redirect a search to.
  // Add or remove entries here to change what shows up in the external bar.
  const EXTERNAL_STORES = [
    { name: "Amazon", url: q => `https://www.amazon.com/s?k=${q}` },
    { name: "Flipkart", url: q => `https://www.flipkart.com/search?q=${q}` },
    { name: "eBay", url: q => `https://www.ebay.com/sch/i.html?_nkw=${q}` },
    { name: "Best Buy", url: q => `https://www.bestbuy.com/site/searchpage.jsp?st=${q}` },
    { name: "Walmart", url: q => `https://www.walmart.com/search?q=${q}` }
  ];

  const CART_KEY = "productone.cart.v1";
  let currentFilter = "all";
  let searchTerm = "";
  let cart = loadCart(); // id -> quantity
  let modalProduct = null;
  let modalQty = 1;
  let lastFocused = null;

  // ---------- helpers ----------

  function money(n) {
    return "$" + n.toLocaleString("en-US");
  }

  function findProduct(id) {
    return PRODUCTS.find(p => p.id === id);
  }

  function specLabel(key) {
    const labels = { cpu: "CPU", ram: "RAM", storage: "Storage", display: "Display",
      gpu: "GPU", interface: "Interface", read: "Read", write: "Write", warranty: "Warranty",
      efficiency: "Efficiency", modular: "Modular", noise: "Noise", speed: "Speed",
      latency: "Latency", modules: "Modules", voltage: "Voltage", ports: "Ports",
      power: "Power", cable: "Cable", switches: "Switches", layout: "Layout",
      connect: "Connect", battery: "Battery", sensor: "Sensor", weight: "Weight" };
    return labels[key] || key;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      const valid = {};
      for (const [id, qty] of Object.entries(raw)) {
        if (findProduct(id) && Number.isInteger(qty) && qty > 0) valid[id] = qty;
      }
      return valid;
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch { /* storage unavailable — cart stays in memory */ }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  // ---------- router ----------

  const ROUTES = ["shop", "about", "support", "firewall", "contact"];

  function currentRoute() {
    const hash = location.hash.replace(/^#\/?/, "");
    return ROUTES.includes(hash) ? hash : "shop";
  }

  function navigate(route) {
    if (currentRoute() === route) return render();
    location.hash = "#/" + (route === "shop" ? "" : route);
  }

  function render() {
    const route = currentRoute();
    ROUTES.forEach(r => {
      document.getElementById("page-" + r).hidden = r !== route;
    });
    navLinks.forEach(btn => btn.classList.toggle("active", btn.dataset.route === route));
    if (route !== "shop") hideExternalBar();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  window.addEventListener("hashchange", render);

  // Any element with data-route navigates (header, footer, inline links, CTAs).
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-route]");
    if (!el) return;
    navigate(el.dataset.route);
    if (el.dataset.shopFilter) setFilter(el.dataset.shopFilter);
  });

  // ---------- catalog ----------

  function renderProducts() {
    let filtered = currentFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === currentFilter);

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(term) || p.blurb.toLowerCase().includes(term)
      );
    }

    catalogTitle.textContent = searchTerm
      ? `Results for “${searchTerm}”`
      : CATEGORY_LABELS[currentFilter];
    catalogCount.textContent = filtered.length + (filtered.length === 1 ? " item" : " items");

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="no-results">No products match “${escapeHtml(searchTerm)}” here — try one of the stores above.</p>`;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const specEntries = Object.entries(p.specs).slice(0, 4)
        .map(([k, v]) => `<dt>${specLabel(k)}</dt><dd>${escapeHtml(v)}</dd>`).join("");
      return `
        <article class="product-card" data-id="${p.id}" tabindex="0" role="button"
                 aria-label="View details for ${escapeHtml(p.name)}">
          <div class="card-media"><img src="${p.img}" alt="${escapeHtml(p.name)} illustration" loading="lazy" /></div>
          <div class="card-top">
            <h3 class="card-name">${escapeHtml(p.name)}</h3>
            ${p.tag ? `<span class="card-tag">${escapeHtml(p.tag)}</span>` : ""}
          </div>
          <p class="card-blurb">${escapeHtml(p.blurb)}</p>
          <dl class="card-specs">${specEntries}</dl>
          <div class="card-bottom">
            <span class="card-price">${money(p.price)}</span>
            <button class="add-btn" data-id="${p.id}">Add to cart</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function setFilter(filter) {
    currentFilter = filter;
    chips.forEach(btn => btn.classList.toggle("active", btn.dataset.filter === filter));
    renderProducts();
  }

  chips.forEach(btn => btn.addEventListener("click", () => {
    searchTerm = "";
    searchInput.value = "";
    hideExternalBar();
    setFilter(btn.dataset.filter);
  }));

  // Card click / Enter opens the detail modal; Add button still adds directly.
  grid.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".add-btn");
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.id);
      addBtn.classList.add("added");
      addBtn.textContent = "Added ✓";
      setTimeout(() => {
        addBtn.classList.remove("added");
        addBtn.textContent = "Add to cart";
      }, 900);
      return;
    }
    const card = e.target.closest(".product-card");
    if (card) openModal(card.dataset.id, card);
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const card = e.target.closest(".product-card");
    if (card && !e.target.closest(".add-btn")) openModal(card.dataset.id, card);
  });

  // ---------- product modal ----------

  function openModal(id, opener) {
    const p = findProduct(id);
    if (!p) return;
    modalProduct = p;
    modalQty = 1;
    qtyValue.textContent = "1";

    modalImg.src = p.img;
    modalImg.alt = `${p.name} illustration`;
    modalName.textContent = p.name;
    modalBlurb.textContent = p.blurb;
    modalPrice.textContent = money(p.price);

    if (p.tag) {
      modalTag.textContent = p.tag;
      modalTag.hidden = false;
    } else {
      modalTag.hidden = true;
    }

    modalSpecs.innerHTML = Object.entries(p.specs)
      .map(([k, v]) => `<dt>${specLabel(k)}</dt><dd>${escapeHtml(v)}</dd>`).join("");

    lastFocused = opener || document.activeElement;
    productModal.classList.add("open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }

  function closeModal() {
    if (!productModal.classList.contains("open")) return;
    productModal.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
    lastFocused = null;
    modalProduct = null;
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  document.getElementById("modalClose").addEventListener("click", closeModal);

  document.getElementById("qtyMinus").addEventListener("click", () => {
    modalQty = Math.max(1, modalQty - 1);
    qtyValue.textContent = modalQty;
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    modalQty = Math.min(99, modalQty + 1);
    qtyValue.textContent = modalQty;
  });

  modalAddBtn.addEventListener("click", () => {
    if (!modalProduct) return;
    addToCart(modalProduct.id, modalQty);
    closeModal();
    showToast(`Added ${modalQty} × ${modalProduct.name}`);
  });

  // ---------- search + external stores ----------

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (currentRoute() !== "shop") navigate("shop");
    const query = searchInput.value.trim();
    searchTerm = query;
    renderProducts();
    if (query) {
      showExternalBar(query);
    } else {
      hideExternalBar();
    }
  });

  function showExternalBar(query) {
    externalQuery.textContent = `“${query}”`;
    const encoded = encodeURIComponent(query);
    externalLinks.innerHTML = EXTERNAL_STORES.map(store =>
      `<a class="external-link" href="${store.url(encoded)}" target="_blank" rel="noopener noreferrer">${store.name} ↗</a>`
    ).join("");
    externalBar.hidden = false;
  }

  function hideExternalBar() {
    externalBar.hidden = true;
  }

  externalClose.addEventListener("click", hideExternalBar);

  // ---------- cart ----------

  function addToCart(id, qty = 1) {
    cart[id] = (cart[id] || 0) + qty;
    saveCart();
    renderCart();
    if (qty === 1) showToast("Added to cart");
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    delete cart[id];
    saveCart();
    renderCart();
  }

  function cartCount() {
    return Object.values(cart).reduce((a, b) => a + b, 0);
  }

  function cartTotal() {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const p = findProduct(id);
      return sum + (p ? p.price * qty : 0);
    }, 0);
  }

  function renderCart() {
    const entries = Object.entries(cart);
    cartCountEl.textContent = cartCount();
    cartTotalEl.textContent = money(cartTotal());
    checkoutBtn.disabled = entries.length === 0;

    if (entries.length === 0) {
      cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty. Add something built to spec.</p>`;
      return;
    }

    cartItemsEl.innerHTML = entries.map(([id, qty]) => {
      const p = findProduct(id);
      if (!p) return "";
      return `
        <div class="cart-item">
          <div>
            <div class="cart-item-name">${escapeHtml(p.name)}</div>
            <div class="cart-item-meta">${money(p.price)} each</div>
          </div>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button data-qty-delta="-1" data-id="${id}" aria-label="Decrease quantity of ${escapeHtml(p.name)}">−</button>
              <span class="qty-value">${qty}</span>
              <button data-qty-delta="1" data-id="${id}" aria-label="Increase quantity of ${escapeHtml(p.name)}">+</button>
            </div>
            <span class="cart-item-price">${money(p.price * qty)}</span>
            <button class="cart-item-remove" data-id="${id}" aria-label="Remove ${escapeHtml(p.name)}">✕</button>
          </div>
        </div>
      `;
    }).join("");
  }

  cartItemsEl.addEventListener("click", (e) => {
    const deltaBtn = e.target.closest("[data-qty-delta]");
    if (deltaBtn) {
      changeQty(deltaBtn.dataset.id, parseInt(deltaBtn.dataset.qtyDelta, 10));
      return;
    }
    const removeBtn = e.target.closest(".cart-item-remove");
    if (removeBtn) removeFromCart(removeBtn.dataset.id);
  });

  function openCart() {
    cartDrawer.classList.add("open");
    cartScrim.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartScrim.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartScrim.addEventListener("click", closeCart);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (productModal.classList.contains("open")) closeModal();
    else closeCart();
  });

  checkoutBtn.addEventListener("click", () => {
    showToast(`Order placed — ${money(cartTotal())} total`);
    cart = {};
    saveCart();
    renderCart();
    closeCart();
  });

  // ---------- contact form ----------

  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const required = [
      document.getElementById("cfName"),
      document.getElementById("cfEmail"),
      document.getElementById("cfMessage")
    ];
    let ok = true;
    required.forEach(field => {
      const empty = !field.value.trim();
      field.classList.toggle("invalid", empty);
      if (empty) ok = false;
    });

    const email = document.getElementById("cfEmail");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    email.classList.toggle("invalid", !emailOk);
    if (!emailOk) ok = false;

    if (!ok) {
      showToast("Please fill in name, a valid email and a message");
      return;
    }

    contactForm.reset();
    showToast("Message sent — we'll reply within 4 hours");
  });

  ["cfName", "cfEmail", "cfMessage"].forEach(id => {
    document.getElementById(id).addEventListener("input", (e) => {
      e.target.classList.remove("invalid");
    });
  });

  // ---------- basic firewall (simulated) ----------
  // A client-side packet filter demo: a fake stream of inbound requests is
  // checked against a persistent IP blocklist. Nothing here touches a network.

  const FW_KEY = "productone.firewall.v1";
  const DEFAULT_BLOCKLIST = ["203.0.113.7", "45.148.10.92", "185.220.101.45"];
  const FW_LOG_CAP = 40;

  const FW_BACKGROUND_IPS = [
    "172.16.4.12", "198.51.100.23", "8.8.4.4", "104.26.6.100",
    "91.198.174.192", "192.168.1.34", "151.101.1.69", "13.107.42.14"
  ];
  const FW_PATHS = [
    "/", "/products.json", "/api/cart", "/checkout", "/admin",
    "/api/login", "/assets/img/lp-001.svg", "/search?q=ssd"
  ];
  const FW_METHODS = ["GET", "GET", "GET", "POST", "HEAD"];

  let fwState = loadFirewallState();
  let fwStats = { allowed: 0, blocked: 0 };
  let fwPaused = false;
  let fwLogHasRows = false;

  function isValidIp(ip) {
    const parts = String(ip).split(".");
    return parts.length === 4 && parts.every(p => /^\d{1,3}$/.test(p) && +p >= 0 && +p <= 255);
  }

  function loadFirewallState() {
    try {
      const raw = JSON.parse(localStorage.getItem(FW_KEY) || "{}");
      return {
        enabled: raw.enabled !== false,
        blocklist: Array.isArray(raw.blocklist)
          ? raw.blocklist.filter(isValidIp)
          : DEFAULT_BLOCKLIST.slice()
      };
    } catch {
      return { enabled: true, blocklist: DEFAULT_BLOCKLIST.slice() };
    }
  }

  function saveFirewallState() {
    try {
      localStorage.setItem(FW_KEY, JSON.stringify(fwState));
    } catch { /* storage unavailable — rules stay in memory */ }
  }

  function fwDecision(ip) {
    if (!fwState.enabled) return { verdict: "bypass", reason: "firewall disabled" };
    return fwState.blocklist.includes(ip)
      ? { verdict: "block", reason: "source IP blocklisted" }
      : { verdict: "allow", reason: "" };
  }

  function fwRandomIp() {
    if (fwState.blocklist.length && Math.random() < 0.35) {
      return fwState.blocklist[Math.floor(Math.random() * fwState.blocklist.length)];
    }
    if (Math.random() < 0.25) {
      return `10.${rand(256)}.${rand(256)}.${rand(1, 254)}`;
    }
    return FW_BACKGROUND_IPS[Math.floor(Math.random() * FW_BACKGROUND_IPS.length)];
  }

  function rand(max, min = 0) {
    return min + Math.floor(Math.random() * (max - min));
  }

  function fwRenderStatus() {
    const on = fwState.enabled;
    fwDot.classList.toggle("off", !on);
    fwStatusText.textContent = on ? "Firewall active" : "Firewall disabled";
    fwStatusSub.textContent = on
      ? `Filtering simulated inbound traffic against ${fwState.blocklist.length} rule${fwState.blocklist.length === 1 ? "" : "s"}.`
      : "All simulated traffic passes through unfiltered.";
    fwToggleBtn.textContent = on ? "Disable firewall" : "Enable firewall";
  }

  function fwRenderStats() {
    const total = fwStats.allowed + fwStats.blocked;
    fwAllowedEl.textContent = fwStats.allowed.toLocaleString("en-US");
    fwBlockedEl.textContent = fwStats.blocked.toLocaleString("en-US");
    fwRateEl.textContent = (total === 0 ? 0 : Math.round((fwStats.blocked / total) * 100)) + "%";
  }

  function fwRenderBlocklist() {
    if (fwState.blocklist.length === 0) {
      fwIpList.innerHTML = `<li class="fw-empty">No IPs blocked — every source is allowed through.</li>`;
      return;
    }
    fwIpList.innerHTML = fwState.blocklist.map(ip => `
      <li class="fw-ip-item">
        <span>${escapeHtml(ip)}</span>
        <button class="fw-remove" data-ip="${escapeHtml(ip)}" aria-label="Unblock ${escapeHtml(ip)}">Unblock ✕</button>
      </li>
    `).join("");
  }

  function fwLogRow(req, decision) {
    if (!fwLogHasRows) {
      fwLogBody.innerHTML = "";
      fwLogHasRows = true;
    }
    const time = new Date().toLocaleTimeString("en-GB");
    const badgeClass =
      decision.verdict === "block" ? "block" :
      decision.verdict === "allow" ? "allow" : "bypass";
    const label =
      decision.verdict === "block" ? "Blocked" :
      decision.verdict === "allow" ? "Allowed" : "Passed";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${time}</td>
      <td>${escapeHtml(req.ip)}</td>
      <td class="req-path">${escapeHtml(req.method)} ${escapeHtml(req.path)}</td>
      <td><span class="badge ${badgeClass}" title="${escapeHtml(decision.reason)}">${label}</span></td>
    `;
    fwLogBody.prepend(tr);
    while (fwLogBody.children.length > FW_LOG_CAP) fwLogBody.lastChild.remove();
  }

  function fwSimulateRequest() {
    const req = {
      ip: fwRandomIp(),
      method: FW_METHODS[Math.floor(Math.random() * FW_METHODS.length)],
      path: FW_PATHS[Math.floor(Math.random() * FW_PATHS.length)]
    };
    const decision = fwDecision(req.ip);
    if (decision.verdict !== "bypass") {
      fwStats[decision.verdict === "block" ? "blocked" : "allowed"]++;
      fwRenderStats();
    }
    fwLogRow(req, decision);
  }

  // Generate traffic only while the firewall page is visible and the tab is active.
  setInterval(() => {
    if (fwPaused || document.hidden || currentRoute() !== "firewall") return;
    fwSimulateRequest();
  }, 1500);

  fwToggleBtn.addEventListener("click", () => {
    fwState.enabled = !fwState.enabled;
    saveFirewallState();
    fwRenderStatus();
    showToast(fwState.enabled ? "Firewall enabled" : "Firewall disabled — traffic unfiltered");
  });

  fwIpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const ip = fwIpInput.value.trim();
    if (!isValidIp(ip)) {
      fwIpInput.classList.add("invalid");
      showToast("Enter a valid IPv4 address, e.g. 203.0.113.7");
      return;
    }
    if (fwState.blocklist.includes(ip)) {
      showToast(`${ip} is already blocked`);
      fwIpInput.value = "";
      return;
    }
    fwState.blocklist.push(ip);
    saveFirewallState();
    fwRenderBlocklist();
    fwRenderStatus();
    fwIpInput.value = "";
    showToast(`${ip} blocked`);
  });

  fwIpInput.addEventListener("input", () => fwIpInput.classList.remove("invalid"));

  fwIpList.addEventListener("click", (e) => {
    const btn = e.target.closest(".fw-remove");
    if (!btn) return;
    const ip = btn.dataset.ip;
    fwState.blocklist = fwState.blocklist.filter(b => b !== ip);
    saveFirewallState();
    fwRenderBlocklist();
    fwRenderStatus();
    showToast(`${ip} unblocked`);
  });

  fwPauseBtn.addEventListener("click", () => {
    fwPaused = !fwPaused;
    fwPauseBtn.textContent = fwPaused ? "Resume feed" : "Pause feed";
  });

  fwClearBtn.addEventListener("click", () => {
    fwLogBody.innerHTML = `<tr class="log-empty-row"><td colspan="4" class="fw-log-empty">Waiting for traffic…</td></tr>`;
    fwLogHasRows = false;
    fwStats = { allowed: 0, blocked: 0 };
    fwRenderStats();
  });

  // ---------- init ----------

  document.getElementById("statCount").textContent = PRODUCTS.length;
  setFilter("all");
  renderCart();
  fwRenderStatus();
  fwRenderBlocklist();
  fwRenderStats();
  render();
})();
