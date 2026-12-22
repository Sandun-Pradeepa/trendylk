import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { Analytics } from '@vercel/analytics/react'
import Navbar, { AnnouncementBar } from './components/Navbar'
import Footer from './components/Sections'
import CartDrawer from './components/CartDrawer'
import QuickViewModal from './components/QuickViewModal'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import { useCart } from './context/CartContext'
import { formatLKR } from './utils/order'
import Admin from './pages/Admin';
import { trackContact, trackPageView } from './utils/metaPixel'

/*function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}*/

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function MetaPixelTracker() { const { pathname } = useLocation(); const firstRender = useRef(true); useEffect(() => { if (firstRender.current) { firstRender.current = false; return; } trackPageView(); }, [pathname]); useEffect(() => { const onClick = (event) => { const link = event.target.closest?.('a[href*="wa.me/"]'); if (!link) return; const label = link.getAttribute('aria-label') || link.textContent?.trim().replace(/\s+/g, ' ').slice(0, 80) || 'WhatsApp click'; trackContact(label); }; document.addEventListener('click', onClick, true); return () => document.removeEventListener('click', onClick, true); }, []); return null; } function PageWrapper({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.main>
  )
}

function MobileCartBar() {
  const { totals, openDrawer, isDrawerOpen } = useCart()
  if (totals.totalQty === 0 || isDrawerOpen) return null
  return (
    <motion.button
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      exit={{ y: 80 }}
      onClick={openDrawer}
      className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between rounded-full bg-trendy-ink px-5 py-3.5 text-white shadow-2xl md:hidden"
    >
      <span className="flex items-center gap-2 text-sm font-semibold">
        <ShoppingBag className="h-5 w-5" />
        {totals.totalQty} cover{totals.totalQty !== 1 ? 's' : ''}
        {totals.discount > 0 && (
          <span className="rounded-full bg-green-500 px-2 py-0.5 text-[11px] font-bold">
            {formatLKR(totals.discount)} OFF
          </span>
        )}
      </span>
      <span className="text-sm font-extrabold text-trendy-orange">View Order Bag</span>
    </motion.button>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />
      <ScrollToTop /> <MetaPixelTracker />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/products" element={<PageWrapper><Products /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/admin" element={<PageWrapper><Admin /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><Home /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </div>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <AnimatePresence>
        <MobileCartBar key="mobile-cart-bar" />
      </AnimatePresence>
      <Analytics />
    </div>
  )
}
