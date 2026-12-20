// ─────────────────────────────────────────────────────────────────────────────
// Trendy.lk — Product catalogue  (v2 — STRICT NO-PRICE RULE)
// No prices are shown anywhere on the site. The final discounted total is
// confirmed with the customer on WhatsApp after they place their order.
// The ONLY Rs. amounts on the site are Bundle Discount amounts
// (Rs. 500 OFF per extra cover).
//
// HOW TO SWAP IN REAL PRODUCT PHOTOS:
//   1. Put your photos in `public/images/` (e.g. public/images/butterfly-1.jpg)
//   2. Replace the `image` / `images` values below with local paths, e.g.
//        image: '/images/butterfly-1.jpg',
//        images: ['/images/butterfly-1.jpg', '/images/butterfly-1-alt.jpg']
//   3. Keep a 3:4 portrait crop for best-looking cards.
// The Unsplash URLs below are verified placeholders so the store looks great
// out of the box — replace them whenever your real photos are ready.
// ─────────────────────────────────────────────────────────────────────────────

export const WHATSAPP_NUMBER = '94784757437' // 078 475 7437
export const WHATSAPP_DISPLAY = '078 475 7437'
export const FACEBOOK_URL = 'https://web.facebook.com/alwaystrendy.lk'
export const EMAIL = 'trendysrilanka1@gmail.com'
export const DISCOUNT_PER_EXTRA = 500 // Rs. 500 OFF on every extra cover

export const CATEGORIES = [
  'All',
  'Floral & Butterfly',
  'Bow & Aesthetic',
  'Animal Print',
  'Minimal & Matte',
]

export const PHONE_MODELS = [
  'iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max',
  'iPhone 12', 'iPhone 12 mini', 'iPhone 12 Pro', 'iPhone 12 Pro Max',
  'iPhone 13', 'iPhone 13 mini', 'iPhone 13 Pro', 'iPhone 13 Pro Max',
  'iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max',
  'iPhone 15', 'iPhone 15 Plus', 'iPhone 15 Pro', 'iPhone 15 Pro Max',
  'iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max',
  'iPhone 17', 'iPhone 17 Plus', 'iPhone 17 Pro', 'iPhone 17 Pro Max',
  'iPhone 18 Pro', 'iPhone 18 Pro Max', 'iPhone Duo',
]


const u = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`

export const PRODUCTS = [
  /*{
    id: 'p01',
    name: '3D Butterfly Dream Cover',
    category: 'Floral & Butterfly',
    badge: 'Trending',
    finish: '3D Raised',
    description:
      'Dreamy 3D butterfly wings with a soft pastel glow — the cover everyone asks about. Raised camera protection and a silky matte grip.',
    image: u('1452570053594-1b985d6ea890'),
    images: [u('1452570053594-1b985d6ea890'), u('1490750967868-88aa4486c946')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p02',
    name: 'Blush Floral Garden Cover',
    category: 'Floral & Butterfly',
    badge: 'Best Seller',
    finish: 'Glossy',
    description:
      'Soft blush florals on a glossy finish. Romantic, fresh and totally Instagram-ready — our most-loved floral print.',
    image: u('1490750967868-88aa4486c946'),
    images: [u('1490750967868-88aa4486c946'), u('1541877944-ac82a091518a')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p03',
    name: 'Wildflower Meadow Cover',
    category: 'Floral & Butterfly',
    badge: 'Limited Stock',
    finish: 'Matte',
    description:
      'A meadow of tiny wildflowers in soft spring colours. Lightweight, shock-absorbent and full camera protection.',
    image: u('1541877944-ac82a091518a'),
    images: [u('1541877944-ac82a091518a'), u('1452570053594-1b985d6ea890')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p04',
    name: 'Coquette Bow Bliss Cover',
    category: 'Bow & Aesthetic',
    badge: 'Trending',
    finish: 'Glitter',
    description:
      'The viral coquette bow in blush pink with a pearl-soft sheen. Sweet, soft-girl energy with full camera protection.',
    image: u('1522335789203-aabd1fc54bc9'),
    images: [u('1522335789203-aabd1fc54bc9'), u('1596462502278-27bfdc403348')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p05',
    name: 'Pink Ribbon Aesthetic Cover',
    category: 'Bow & Aesthetic',
    badge: 'Best Seller',
    finish: 'Glossy',
    description:
      'Delicate ribbons and dreamy pastel tones. The ultimate cute-girl cover — pairs perfectly with your everyday aesthetic.',
    image: u('1596462502278-27bfdc403348'),
    images: [u('1596462502278-27bfdc403348'), u('1522335789203-aabd1fc54bc9')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p06',
    name: 'Golden Hour Glam Cover',
    category: 'Bow & Aesthetic',
    badge: 'Limited Stock',
    finish: 'Glitter',
    description:
      'Warm golden shimmer with a soft glam finish. Catch the light, catch every eye — limited pieces left.',
    image: u('1605100804763-247f67b3557e'),
    images: [u('1605100804763-247f67b3557e'), u('1541643600914-78b084683601')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p07',
    name: 'Leopard Luxe Cover',
    category: 'Animal Print',
    badge: 'Trending',
    finish: 'Glossy',
    description:
      'Bold leopard print with a luxe glossy finish. Fierce, fashionable and made to stand out in any crowd.',
    image: u('1518895949257-7621c3c786d7'),
    images: [u('1518895949257-7621c3c786d7'), u('1550684376-efcbd6e3f031')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p08',
    name: 'Cow Print Cutie Cover',
    category: 'Animal Print',
    badge: 'Best Seller',
    finish: 'Matte',
    description:
      'Playful black-and-white cow print on a smooth matte shell. Cute, quirky and impossible to ignore.',
    image: u('1550684376-efcbd6e3f031'),
    images: [u('1550684376-efcbd6e3f031'), u('1518895949257-7621c3c786d7')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p09',
    name: 'Smoke Wave Marble Cover',
    category: 'Animal Print',
    badge: 'Islandwide COD',
    finish: 'Glossy',
    description:
      'Smoky marble waves in dreamy grey and lilac. A statement swirl that looks different from every angle.',
    image: u('1557672172-298e090bd0f1'),
    images: [u('1557672172-298e090bd0f1'), u('1614850715649-1d0106293bd1')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p10',
    name: 'Cloud Matte Minimal Cover',
    category: 'Minimal & Matte',
    badge: 'Best Seller',
    finish: 'Matte',
    description:
      'Clean, cloud-soft matte in a calm neutral tone. Understated luxury with a fingerprint-resistant finish.',
    image: u('1618005182384-a83a8bd57fbe'),
    images: [u('1618005182384-a83a8bd57fbe'), u('1614850715649-1d0106293bd1')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p11',
    name: 'Lilac Haze Matte Cover',
    category: 'Minimal & Matte',
    badge: 'Trending',
    finish: 'Matte',
    description:
      'Soft lilac haze on a velvety matte shell. Minimal, dreamy and effortlessly chic.',
    image: u('1614850715649-1d0106293bd1'),
    images: [u('1614850715649-1d0106293bd1'), u('1557672172-298e090bd0f1')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },
  {
    id: 'p12',
    name: 'Midnight Smoke Cover',
    category: 'Minimal & Matte',
    badge: 'Islandwide COD',
    finish: 'Glossy',
    description:
      'Deep midnight tones with a subtle smoke gradient. Sleek, premium and perfect for every outfit.',
    image: u('1580910051074-3eb694886505'),
    images: [u('1580910051074-3eb694886505'), u('1512499617640-c74ae3a79d37')],
    supportedModels: PHONE_MODELS,
    availableModels: PHONE_MODELS,
  },*/
]

export const HERO_IMAGES = [
  '/images/hero-butterfly.jpg',
  '/images/hero-floral.jpg',
  '/images/hero-coquette.jpg',
]

export const REVIEWS = [
  {
    name: 'Nethmi R.',
    location: 'Colombo',
    rating: 5,
    text: 'The butterfly cover is even prettier in real life! Delivery was quick and the quality is amazing.',
    product: '3D Butterfly Dream Cover',
  },
  {
    name: 'Sanduni K.',
    location: 'Kandy',
    rating: 5,
    text: 'Ordered 3 covers and got Rs. 1,000 OFF — such a good deal! The bow cover is my absolute favourite.',
    product: 'Coquette Bow Bliss Cover',
  },
  {
    name: 'Tharushi M.',
    location: 'Galle',
    rating: 5,
    text: 'Cash on delivery made it so easy. The leopard print is bold and the camera protection is really solid.',
    product: 'Leopard Luxe Cover',
  },
  {
    name: 'Anuki P.',
    location: 'Negombo',
    rating: 5,
    text: 'My phone looks so aesthetic now. Packaging was cute and the seller replied on WhatsApp super fast!',
    product: 'Blush Floral Garden Cover',
  },
]
