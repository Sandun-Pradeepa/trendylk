# Trendy.lk — Always in Style 🛍️ (v2 — No-Price Storefront)

A complete, mobile-first e-commerce storefront for **Trendy.lk** (alwaystrendy.lk) —
trendy phone back covers for Sri Lanka, with a multi-buy discount engine and
one-tap **WhatsApp checkout** (078 475 7437).

Built with **Vite + React + Tailwind CSS + Framer Motion + Lucide React +
React Router**. Vercel-ready out of the box.

## 🚫 STRICT NO-PRICE RULE (v2)

**No prices are displayed anywhere on this site** — no per-cover price on product
cards, no prices in the quick-view modal, no subtotal / line totals / final total
in the Order Bag, and no prices in the WhatsApp message.

- Customers only see the covers they selected, quantities, and the
  **Bundle Discount they have unlocked**.
- The final discounted total price is confirmed instantly on WhatsApp when they
  tap **"Order via WhatsApp & Get Total Price"**.
- The ONLY Rs. amounts anywhere in the code are Bundle Discount amounts
  (Rs. 500 / Rs. 1,000 / Rs. 1,500 OFF) — those are discounts, not prices.

**Why no prices?** The Facebook page's prices conflict (Rs. 1,500 in one Reel;
Rs. 750 / Rs. 1,350 / Rs. 1,950 bundle prices and "Buy 2 for Rs. 1,000 / Buy 3 for
Rs. 1,500" in others — no consistent price), so no price is published until the
owner confirms one. The site is built so a price can never leak by accident:
`calcTotals()` returns only `{ totalQty, discount, extraCovers }`.

Delivery timeframe is also stated neutrally as **"Islandwide delivery"** (the
page says 10–15 days, the original brief said 2–3 days — unresolved, so no
specific number is claimed).

## ✨ Features

- **Home** — animated announcement bar, floating-cover hero, "Buy More, Save More"
  discount banner, featured/best-selling grid, trust badges, customer reviews.
- **Products** — category tabs (All, Floral & Butterfly, Bow & Aesthetic, Animal
  Print, Minimal & Matte), live search, phone-model filter (iPhone 11–16, Samsung
  S/A Series), 3:4 product cards with hover zoom, model selector (dropdown +
  custom text input for other models), quantity stepper, live discount preview,
  Add to Order Bag, Buy Now on WhatsApp, Quick-View modal.
- **Order Bag Drawer** — global cart context, spring slide-over drawer, quantity
  +/−/remove, per-item phone model (editable), animated cart badge, sticky bottom
  mobile order-bag bar (covers + discount only), customer name + delivery city
  inputs, and the note *"Your final discounted total price will be confirmed
  instantly on WhatsApp."*
- **Bundle Discount Engine** — exact logic:
  - 1 cover → Rs. 0 discount + live nudge *"Add 1 more cover to instantly unlock
    Rs. 500 OFF!"*
  - 2+ covers → discount = `(totalQty − 1) × Rs. 500`
    (2 covers = Rs. 500 OFF, 3 = Rs. 1,000 OFF, 4 = Rs. 1,500 OFF)
  - Live animated "Total Covers Selected" and "Total Discount Unlocked" in the
    sticky bar and drawer, with a celebratory pulse when a discount unlocks.
- **WhatsApp Checkout** — builds a clean URL-encoded message to
  `https://wa.me/94784757437`:
  ```
  Hello Trendy.lk! ✨ I'd like to confirm the total price & order these covers:

  1. [Cover Name] (Model: [Phone Model]) x [Qty]
  2. [Cover Name] (Model: [Phone Model]) x [Qty]

  📦 Total Covers: [Total Count]
  🎉 Bundle Discount Unlocked: Rs. [Discount] OFF
  👤 Name: [Customer Name]
  📍 City: [City]

  Please let me know the final total price after the discount!
  ```
- **About / Contact** — brand story, quality promise, click-to-WhatsApp card, call
  button, Facebook link, COD FAQ (explains prices are confirmed on WhatsApp),
  inquiry form that opens in WhatsApp.

## 🚀 Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## ☁️ Deploy to Vercel (GitHub)

```bash
git init
git add .
git commit -m "Trendy.lk store v2 — no-price storefront"
git branch -M main
git remote add origin https://github.com/<your-username>/trendy-lk-store.git
git push -u origin main
```

Then in Vercel: **Add New → Project → Import** the repo. Vercel auto-detects Vite.
No build settings needed (defaults: `npm install`, `npm run build`, output `dist/`).
`vercel.json` already contains the SPA rewrite so `/products`, `/about`, `/contact`
never 404 on refresh:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

## 🖼️ Replace placeholder photos with real product images

1. Add your photos to `public/images/` — e.g. `public/images/butterfly-1.jpg`
   (portrait 3:4 crop works best, ~800×1067px).
2. Open `src/data/products.js` and replace the `image` / `images` values with
   local paths:
   ```js
   image: '/images/butterfly-1.jpg',
   images: ['/images/butterfly-1.jpg', '/images/butterfly-1-alt.jpg']
   ```
3. To add a product, copy an existing entry and change `id`, `name`, `category`,
   `badge`, `finish` (Glossy / Matte / Glitter / 3D Raised), `description`,
   `supportedModels`. **Do not add a `price` field** — the no-price rule is
   enforced by `src/utils/order.js`, which has no price logic at all.
4. The discount amount lives in `src/data/products.js` (`DISCOUNT_PER_EXTRA = 500`)
   and is used by `src/utils/order.js`; keep them in sync via that constant.
5. WhatsApp number: `WHATSAPP_NUMBER = '94784757437'` in `src/data/products.js`.

## 📁 Project structure

```
trendy-lk-store/
├── index.html                  # Title, meta, Google Fonts (Playfair Display + Poppins)
├── vercel.json                 # SPA rewrite for Vercel
├── tailwind.config.js          # Brand palette (orange/pink/lilac/gold)
├── src/
│   ├── main.jsx                # Router + CartProvider bootstrap
│   ├── App.jsx                 # Routes, page transitions, mobile order-bag bar
│   ├── index.css               # Tailwind + brand scrollbar/selection
│   ├── data/products.js        # 12 products, categories, models, reviews, contacts
│   ├── utils/order.js          # Discount math + WhatsApp message builder (no prices)
│   ├── context/CartContext.jsx # Global order bag (localStorage-persisted) + drawer/quick-view state
│   ├── components/
│   │   ├── Navbar.jsx          # Announcement marquee, nav, animated bag badge
│   │   ├── ProductCard.jsx     # Card + QtyStepper + ModelSelector (shared)
│   │   ├── QuickViewModal.jsx  # Product quick-view
│   │   ├── CartDrawer.jsx      # Slide-out order bag, live discount, WhatsApp checkout
│   │   └── Sections.jsx        # DiscountBanner, TrustBadges, Reviews, Footer
│   └── pages/
│       ├── Home.jsx            # Hero, featured grid
│       ├── Products.jsx        # Filters, search, grid
│       ├── About.jsx           # Brand story & delivery
│       └── Contact.jsx         # WhatsApp/call/Facebook, inquiry form, FAQ
└── public/
    ├── favicon.svg
    └── images/                 # ← put your real product photos here
```

## ⚠️ Known conflicts with the Facebook page (checked 2026-12-10)

| Item | This build (v2) | Facebook page says | Where to change |
| --- | --- | --- | --- |
| Price per cover | **No price shown anywhere** — confirmed on WhatsApp | Rs. 1,500 in one Reel; bundle prices Rs. 750 / 1,350 / 1,950 and "Buy 2 for Rs. 1,000 / Buy 3 for Rs. 1,500" in others — **no consistent price** | Only re-add a price if the owner confirms one; `src/utils/order.js` would need price logic restored |
| Delivery time | **"Islandwide delivery"** (no timeframe claimed) | **10–15 days** islandwide (brief said 2–3 days) | `src/components/Sections.jsx` (TrustBadges), `src/pages/Contact.jsx` (FAQ), `src/pages/About.jsx` |
| Multi-buy offer | **Rs. 500 OFF per extra cover** | No such offer on the page (this is the brief's new promotion) | `src/data/products.js` → `DISCOUNT_PER_EXTRA` |
| Models | iPhone 11–16 + Samsung S/A (per brief) | Page sells **iPhone cases only** in recent posts | `PHONE_MODELS` in `src/data/products.js` — remove Samsung if not stocked |

## 📇 Brand details used

- **Store:** Trendy.lk — "Always in Style" · facebook.com/alwaystrendy.lk
- **WhatsApp:** 078 475 7437 → `wa.me/94784757437`
- **Email:** trendysrilanka1@gmail.com
- **Audience:** Sri Lanka, islandwide delivery, Cash on Delivery + bank transfer
- **Community:** 11K+ followers
