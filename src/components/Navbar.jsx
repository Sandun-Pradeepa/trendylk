import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, ShoppingBag, Sparkles, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { WHATSAPP_NUMBER } from '../data/products'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop Covers' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export function AnnouncementBar() {
  return (
    <div className="overflow-hidden bg-trendy-ink text-white">
      <motion.div
        className="flex whitespace-nowrap py-2 text-[13px] font-medium tracking-wide"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {[
              '✨ Buy More, Save More — Get Rs. 500 OFF for every extra cover you add!',
              '🚚 Islandwide Cash on Delivery available',
              '💖 New drops every week — Always in Style',
              '📱 iPhone 11–16 & Samsung S / A Series',
            ].map((msg) => (
              <span key={msg} className="mx-6 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-trendy-gold" />
                {msg}
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Navbar() {
  const { totals, openDrawer, lastAddedAt } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (lastAddedAt) {
      setBump(true)
      const t = setTimeout(() => setBump(false), 500)
      return () => clearTimeout(t)
    }
  }, [lastAddedAt])

  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <header className="sticky top-0 z-40 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br to-trendy-pink font-display text-2xl font-bold text-white shadow-soft">
            <img src="/images/logo.png" alt="Brand Logo" className="h-10 w-10 rounded-2xl object-cover shadow-soft" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-tight">
              Trendy<span className="text-trendy-orange">.lk</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-trendy-smoke">
              Always in Style
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${isActive
                  ? 'bg-trendy-peach text-trendy-orangeDark'
                  : 'text-trendy-ink hover:bg-trendy-blush'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.03] hover:shadow-lg sm:flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>

          <motion.button
            onClick={openDrawer}
            animate={bump ? { scale: [1, 1.25, 1] } : {}}
            transition={{ duration: 0.4 }}
            className="relative flex items-center gap-2 rounded-full bg-trendy-ink px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-trendy-orange"
            aria-label="Open order bag"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Order Bag</span>
            <AnimatePresence>
              {totals.totalQty > 0 && (
                <motion.span
                  key={totals.totalQty}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-trendy-orange px-1 text-[11px] font-bold text-white ring-2 ring-white"
                >
                  {totals.totalQty}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full p-2 hover:bg-trendy-blush md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-trendy-blush bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-trendy-peach text-trendy-orangeDark' : 'hover:bg-trendy-blush'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
