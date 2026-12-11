import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Banknote, Camera, Facebook, Mail, MessageCircle, ShieldCheck, Star, Truck, Users } from 'lucide-react'
import { EMAIL, FACEBOOK_URL, REVIEWS, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/products'

export function DiscountBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-trendy-orange via-[#FF8A5C] to-trendy-pink px-6 py-8 text-center text-white shadow-soft sm:px-10"
      >
        <span className="pointer-events-none absolute -left-6 -top-10 text-[140px] font-display opacity-10">%</span>
        <span className="pointer-events-none absolute -bottom-12 -right-4 text-[140px] font-display opacity-10">%</span>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">
          Buy More, Save More
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
          Get Rs. 500 OFF on Every Extra Cover!
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/90 sm:text-base">
          1 cover = Rs. 0 • 2 covers = Rs. 500 OFF • 3 covers = Rs. 1,000 OFF • 4 covers =
          Rs. 1,500 OFF. The more you love, the more you save.
        </p>
        <Link
          to="/products"
          className="mt-5 inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-trendy-orangeDark shadow-lg transition hover:scale-105"
        >
          Shop & Save Now →
        </Link>
      </motion.div>
    </section>
  )
}

const TRUST = [
  { icon: Banknote, title: 'Islandwide Cash on Delivery', text: 'Pay when your cover arrives at your door.' },
  { icon: Camera, title: 'Full Camera Protection', text: 'Raised edges keep your lenses safe & scratch-free.' },
  { icon: Truck, title: 'Islandwide Delivery', text: 'Delivered across Sri Lanka, right to your doorstep.' },
  { icon: Users, title: '11K+ Trusted Community', text: 'Loved by thousands of happy customers across Sri Lanka.' },
]

export function TrustBadges() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="flex items-start gap-3 rounded-3xl border border-gray-100 bg-white p-5 shadow-card"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-trendy-peach text-trendy-orangeDark">
              <t.icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-sm font-bold leading-snug">{t.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-trendy-smoke">{t.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section className="bg-trendy-blush/50 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-trendy-orange">
            The Vibe Check
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Loved Across Sri Lanka 💖
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-trendy-smoke">
            Real reviews from our 11K+ community — real girls, real covers, real obsession.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5, rotate: -0.5 }}
              className="flex flex-col rounded-3xl bg-white p-5 shadow-card"
            >
              <div className="flex gap-0.5 text-trendy-gold">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-trendy-ink">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-4 border-t border-gray-100 pt-3">
                <p className="text-sm font-bold">{r.name}</p>
                <p className="text-xs text-trendy-smoke">
                  {r.location} • bought {r.product}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-center">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">
            <ShieldCheck className="h-4 w-4 text-green-600" /> 100% Genuine Products
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">
            ⭐ 4.9 / 5 average rating
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">
            💬 Fast replies on WhatsApp
          </span>
        </div>
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="bg-trendy-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-2xl font-bold">
            Trendy<span className="text-trendy-orange">.lk</span>
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Always in Style
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            Accessories that make you feel like your self, no matter what. Trendy phone back
            covers, delivered islandwide across Sri Lanka.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white/80">Shop</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link className="hover:text-trendy-orange" to="/">Home</Link></li>
            <li><Link className="hover:text-trendy-orange" to="/products">All Covers</Link></li>
            <li><Link className="hover:text-trendy-orange" to="/about">About Us</Link></li>
            <li><Link className="hover:text-trendy-orange" to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white/80">Get in touch</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-trendy-orange">
                <MessageCircle className="h-4 w-4" /> WhatsApp: {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-trendy-orange">
                <Facebook className="h-4 w-4" /> facebook.com/alwaystrendy.lk
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-trendy-orange">
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Trendy.lk — Always in Style. Made with 💖 in Sri Lanka.
      </div>
    </footer>
  )
}
