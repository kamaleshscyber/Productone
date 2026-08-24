# ProductOne — Computer & Laptop Store (Web App)

A pure web application (HTML/CSS/vanilla JS, no build step, no mobile wrapper) for
browsing and "purchasing" computer and laptop tech products: laptops, desktops,
components, and accessories — plus a built-in **basic firewall** simulation.

## Features

- **Multi-page layout** — Shop, About, Support, Firewall and Contact pages, routed
  client-side via `#/about`-style hashes.
- **Product imagery** — each card shows an SVG illustration from `assets/img/`;
  swap any file for a real photo (keep the filename).
- **Product detail modal** — click any card for the full spec sheet, quantity
  selector and add-to-cart.
- **Persistent cart** — quantities are adjustable in the cart drawer and the cart
  survives page reloads via `localStorage`.
- **External store search** — searching also shows quick links to search the same
  term on Amazon, Flipkart, eBay, Best Buy, and Walmart.
- **Basic firewall (simulated)** — a client-side packet filter demo:
  - Master on/off toggle.
  - Persistent IPv4 blocklist rules (add/unblock, validated input).
  - A simulated stream of inbound requests with a live traffic log.
  - Allow / Block decisions with running stats (allowed, blocked, block rate).
  - Firewall state persists in `localStorage`; the log is per-session.

## Run it locally

1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension (by Ritwick Dey) if you don't have it.
3. Right-click `index.html` and choose **"Open with Live Server"** — it opens at
   `http://127.0.0.1:5500` and auto-reloads as you edit.

No Live Server? Double-clicking `index.html` works too — everything runs
client-side. (Use a local server rather than `file://` when possible so the SVG
images load.)

## Project structure

```
├── index.html        # all pages + modal/cart/firewall markup
├── style.css         # styling (dark "blueprint" theme)
├── products.js       # product catalog data — edit to add/change products
├── app.js            # routing, rendering, filtering, modal, cart + firewall logic
└── assets/
    └── img/          # one SVG illustration per product id
```

## The firewall feature

The Firewall page (`#/firewall`) demonstrates a basic packet-filtering firewall:

- Every ~1.5s a fake inbound request is generated (source IP, method, path).
- `fwDecision()` in `app.js` checks the source IP against the blocklist:
  blocked IPs are dropped ("Blocked"), everything else is allowed. With the
  firewall disabled, traffic is marked "Passed" (no filtering).
- Rules live in `localStorage` under `productone.firewall.v1` and survive reloads.
- To wire it to a real backend, replace the simulator interval and `fwDecision()`
  with calls to your server / edge firewall API — the UI stays as-is.

## Customizing

- **Add a product:** append an object to the `PRODUCTS` array in `products.js`.
  Required: unique `id`, `category` (`laptops`, `desktops`, `components`,
  `accessories`), `price`, `img` path, `specs` object (first 4 keys shown on the
  card) and `blurb`. Drop a matching SVG/PNG into `assets/img/`.
- **Change colors/fonts:** everything is driven by CSS variables at the top of
  `style.css` under `:root`.
- **Checkout:** simulated — it clears the cart and shows a toast. Wire
  `checkoutBtn`'s handler in `app.js` to a real payment/order API when ready.
- **Contact form:** validates input but doesn't transmit anything; point its
  submit handler at your backend or a form service (Formspree, Basin, etc.).
- **External stores on search:** edit the `EXTERNAL_STORES` array near the top of
  `app.js` — each entry needs a `name` and a `url(query)` function.

## Sharing this project on GitHub

The repo is ready to push — just run these from this folder:

```bash
git init
git add .
git commit -m "Initial commit: ProductOne web store with basic firewall"
git branch -M main
git remote add origin https://github.com/<your-username>/productone.git
git push -u origin main
```

(Or use GitHub Desktop / VS Code's Source Control panel if you prefer a GUI.)

### Free hosting after upload

- **GitHub Pages:** enable Settings → Pages → Deploy from branch → main / root.
- **Netlify Drop:** drag this folder onto app.netlify.com/drop for an instant URL.

Any static host works (Vercel, Cloudflare Pages, etc.).

Demo storefront — no real payments, no real network filtering.
