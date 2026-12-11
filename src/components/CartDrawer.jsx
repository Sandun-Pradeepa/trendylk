import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, MessageCircle, Pencil, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { buildWhatsAppOrderUrl, formatLKR } from '../utils/order'
import { PHONE_MODELS } from '../data/products'
import { ModelSelector, OTHER_MODEL_OPTION, QtyStepper } from './ProductCard'

function BagItem({ item }) {
  const { updateQty, removeItem, updateModel } = useCart()
  const [editingModel, setEditingModel] = useState(false)
  const [modelSel, setModelSel] = useState(
    PHONE_MODELS.includes(item.model) ? item.model : OTHER_MODEL_OPTION,
  )
  const [customModel, setCustomModel] = useState(
    PHONE_MODELS.includes(item.model) ? '' : item.model === 'To be confirmed' ? '' : item.model,
  )

  const saveModel = () => {
    const next =
      modelSel === OTHER_MODEL_OPTION
        ? customModel.trim() || 'To be confirmed'
        : modelSel
    updateModel(item.key, next)
    setEditingModel(false)
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      className="flex gap-3 rounded-2xl border border-gray-100 p-3 shadow-sm"
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-20 w-16 shrink-0 rounded-xl object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold leading-tight">{item.name}</p>
            {item.finish && (
              <p className="mt-0.5 text-[11px] font-medium text-trendy-smoke">
                {item.finish} Finish
              </p>
            )}
          </div>
          <button
            onClick={() => removeItem(item.key)}
            className="rounded-full p-1.5 text-red-500 transition hover:bg-red-50"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        {editingModel || item.model === 'To be confirmed' ? (
          <div className="mt-2">
            <ModelSelector
              value={modelSel}
              customValue={customModel}
              onChange={setModelSel}
              onCustomChange={setCustomModel}
              models={PHONE_MODELS}
            />
            <button
              onClick={saveModel}
              className="mt-2 rounded-full bg-trendy-ink px-3 py-1.5 text-xs font-semibold text-white"
            >
              Save Model
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditingModel(true)}
            className="mt-0.5 flex items-center gap-1 text-xs text-trendy-smoke hover:text-trendy-orange"
            title="Change phone model"
          >
            📱 {item.model} <Pencil className="h-3 w-3" />
          </button>
        )}

        <div className="mt-2 flex items-center justify-between">
          <QtyStepper small qty={item.qty} onChange={(v) => updateQty(item.key, v)} />
          <span className="text-xs font-semibold text-trendy-ink">
            Qty: {item.qty}
          </span>
        </div>
      </div>
    </motion.li>
  )
}

export default function CartDrawer() {
  const { items, totals, isDrawerOpen, closeDrawer, clearCart } = useCart()
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const prevDiscount = useRef(totals.discount)
  const [celebrate, setCelebrate] = useState(false)

  // Celebratory micro-animation whenever the unlocked discount increases
  useEffect(() => {
    if (totals.discount > prevDiscount.current) {
      setCelebrate(true)
      const t = setTimeout(() => setCelebrate(false), 1200)
      prevDiscount.current = totals.discount
      return () => clearTimeout(t)
    }
    prevDiscount.current = totals.discount
  }, [totals.discount])

  const orderUrl = buildWhatsAppOrderUrl(items, { name, city })

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={closeDrawer}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-[60] flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <ShoppingBag className="h-5 w-5 text-trendy-orange" />
                Your Order Bag
                <span className="rounded-full bg-trendy-peach px-2.5 py-0.5 text-xs font-bold text-trendy-orangeDark">
                  {totals.totalQty} cover{totals.totalQty !== 1 ? 's' : ''}
                </span>
              </h2>
              <button
                onClick={closeDrawer}
                className="rounded-full p-2 hover:bg-trendy-blush"
                aria-label="Close order bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Multi-buy promo */}
            <div className="bg-gradient-to-r from-trendy-orange to-trendy-pink px-5 py-3 text-white">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Gift className="h-4 w-4 shrink-0" />
                Buy More, Save More — Get Rs. 500 OFF for every extra cover you add!
              </p>
              {totals.totalQty === 1 ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/90"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Add 1 more cover to instantly unlock Rs. 500 OFF!
                </motion.p>
              ) : totals.totalQty >= 2 ? (
                <p className="mt-1 text-xs font-medium text-white/90">
                  🎉 You&apos;re saving {formatLKR(totals.discount)} OFF — add more & save more!
                </p>
              ) : null}
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-trendy-blush text-4xl">
                    🛍️
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold">Your order bag is empty</p>
                  <p className="mt-1 max-w-[240px] text-sm text-trendy-smoke">
                    Fall in love with a cover — add your first one and start saving!
                  </p>
                  <button
                    onClick={closeDrawer}
                    className="mt-5 rounded-full bg-trendy-orange px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-trendy-orangeDark"
                  >
                    Shop Covers
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <BagItem key={item.key} item={item} />
                    ))}
                  </AnimatePresence>
                </ul>
              )}

              {/* Customer details */}
              {items.length > 0 && (
                <div className="mt-6 rounded-2xl bg-trendy-blush/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-trendy-smoke">
                    Your details <span className="font-medium normal-case">(optional)</span>
                  </p>
                  <div className="mt-3 space-y-2.5">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
                    />
                    <input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Delivery city"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Live totals + checkout */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 px-5 py-4">
                <div className="space-y-2 rounded-2xl bg-trendy-blush/60 p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-trendy-ink">Total Covers Selected</span>
                    <motion.span
                      key={totals.totalQty}
                      initial={{ scale: 1.25 }}
                      animate={{ scale: 1 }}
                      className="font-extrabold text-trendy-orangeDark"
                    >
                      {totals.totalQty} cover{totals.totalQty !== 1 ? 's' : ''}
                    </motion.span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-trendy-ink">Total Discount Unlocked</span>
                    <motion.span
                      key={totals.discount}
                      initial={{ scale: 1.3, rotate: -3 }}
                      animate={
                        celebrate
                          ? { scale: [1.3, 1.15, 1.25, 1], rotate: [0, -3, 3, 0] }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={{ duration: 0.6 }}
                      className="rounded-full bg-green-100 px-3 py-1 font-extrabold text-green-700"
                    >
                      {totals.discount > 0
                        ? `🎉 ${formatLKR(totals.discount)} OFF`
                        : 'Rs. 0 OFF'}
                    </motion.span>
                  </div>
                  {totals.totalQty === 1 && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-trendy-orangeDark">
                      <Sparkles className="h-3.5 w-3.5" />
                      Add 1 more cover to instantly unlock Rs. 500 OFF!
                    </p>
                  )}
                </div>

                <p className="mt-3 text-center text-xs leading-relaxed text-trendy-smoke">
                  Your final discounted total price will be confirmed instantly on WhatsApp.
                </p>

                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => clearCart()}
                  className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  <MessageCircle className="h-5 w-5" />
                  Order via WhatsApp &amp; Get Total Price
                </a>
                <button
                  onClick={clearCart}
                  className="mt-2 w-full text-center text-xs font-medium text-trendy-smoke underline-offset-2 hover:underline"
                >
                  Clear order bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
