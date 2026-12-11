import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { DiscountBanner, Reviews, TrustBadges } from '../components/Sections'
import { HERO_IMAGES, PRODUCTS, WHATSAPP_NUMBER } from '../data/products'
import { useProducts } from '../hooks/useProducts';

const { products } = useProducts();
const featured = products.slice(0, 4);
/*const featured = PRODUCTS.filter((p) =>
  ['Trending', 'Best Seller'].includes(p.badge),
).slice(0, 8)*/

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-trendy-blush via-white to-trendy-lavender">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-trendy-pink/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-trendy-orange/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-trendy-orangeDark shadow-sm">
              <Sparkles className="h-3.5 w-3.5" /> 11K+ happy customers • Sri Lanka
            </span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
              Always in{' '}
              <span className="bg-gradient-to-r from-trendy-orange to-trendy-pink bg-clip-text text-transparent">
                Style
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-trendy-smoke sm:text-lg">
              Trendy phone back covers that make you feel like <em>your self</em>, no matter
              what. 3D butterflies, coquette bows, leopard prints & dreamy florals — made to
              turn heads.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/products"
                  className="flex items-center gap-2 rounded-full bg-trendy-orange px-7 py-3.5 text-sm font-bold text-white shadow-soft"
                >
                  Shop Covers <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-md"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Order
                </a>
              </motion.div>
            </div>
            <p className="mt-4 text-sm font-medium text-trendy-ink">
              🎉 Buy More, Save More — Get{' '}
              <span className="font-bold text-green-600">Rs. 500 OFF</span> for every extra
              cover you add! • Islandwide delivery • Final total confirmed on WhatsApp
            </p>
          </motion.div>

          {/* Floating cover visuals */}
          <div className="relative mx-auto flex h-[420px] w-full max-w-md items-center justify-center sm:h-[480px]">
            {HERO_IMAGES.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: [-10, 0, 10][i] }}
                transition={{ duration: 0.7, delay: 0.15 * i }}
                className="absolute w-52 overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl sm:w-60"
                style={{ left: `${8 + i * 24}%`, zIndex: i === 1 ? 3 : 1, top: `${i === 1 ? 4 : 14 + i * 6}%` }}
              >
                <motion.img
                  src={src}
                  alt={`Trendy cover style ${i + 1}`}
                  className="aspect-[3/4] w-full object-cover"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
            ))}
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
              className="absolute bottom-6 left-2 z-10 -rotate-6 rounded-2xl bg-white px-4 py-2 text-xs font-bold shadow-xl"
            >
              🦋 3D Butterfly — Trending
            </motion.span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.9, type: 'spring' }}
              className="absolute right-0 top-6 z-10 rotate-3 rounded-2xl bg-trendy-ink px-4 py-2 text-xs font-bold text-white shadow-xl"
            >
              🎀 Coquette Bows
            </motion.span>
          </div>
        </div>
      </section>

      <DiscountBanner />

      {/* ── Featured / Best sellers ──────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-trendy-orange">
              Most Loved
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Featured & Best-Selling Covers
            </h2>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-1 text-sm font-semibold text-trendy-orangeDark hover:underline"
          >
            View all covers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      <TrustBadges />
      <Reviews />
    </>
  )
}
