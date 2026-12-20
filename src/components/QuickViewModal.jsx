import { useEffect, useState } from 'react'; import { trackViewContent } from '../utils/metaPixel'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { buildWhatsAppOrderUrl, formatLKR } from '../utils/order'
import { DISCOUNT_PER_EXTRA, PHONE_MODELS } from '../data/products'
import { ModelSelector, OTHER_MODEL_OPTION, QtyStepper } from './ProductCard'

export default function QuickViewModal() {
  const { quickView, setQuickView, addToCart, openDrawer, totals } = useCart()
  const [model, setModel] = useState('')
  const [customModel, setCustomModel] = useState('')
  const [qty, setQty] = useState(1)

  const product = quickView; const quickViewId = product?.id; useEffect(() => { if (product) trackViewContent(product); }, [quickViewId]);
  const models = product?.supportedModels || product?.availableModels || PHONE_MODELS
  const selectedModel = model || models[0] || ''
  const effectiveModel =
    selectedModel === OTHER_MODEL_OPTION
      ? customModel.trim() || 'To be confirmed'
      : selectedModel

  // Live discount preview based on the bag total once these covers are added
  const prospectiveQty = totals.totalQty + qty
  const prospectiveDiscount =
    prospectiveQty > 1 ? (prospectiveQty - 1) * DISCOUNT_PER_EXTRA : 0

  const close = () => {
    setQuickView(null)
    setQty(1)
    setModel('')
    setCustomModel('')
  }

  const handleAdd = () => {
    addToCart(product, effectiveModel, qty)
    close()
    openDrawer()
  }

  const buyNowUrl = () =>
    buildWhatsAppOrderUrl([{ name: product.name, model: effectiveModel, qty }], {})

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={close}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            <button
              onClick={close}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur hover:bg-trendy-blush"
              aria-label="Close quick view"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid sm:grid-cols-2">
              <div className="aspect-[3/4] overflow-hidden bg-trendy-blush sm:aspect-auto sm:h-full">
                <img
                  src={product.image || product.images?.[0] || ''}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 p-6">
                <div>
                  <span className="rounded-full bg-trendy-peach px-3 py-1 text-[11px] font-bold text-trendy-orangeDark">
                    {product.badge} • {product.category} • {product.finish} Finish
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-trendy-smoke">
                    {product.description}
                  </p>
                </div>

                <ul className="space-y-1.5 text-sm text-trendy-ink">
                  <li>✅ Full camera protection</li>
                  <li>✅ Shock-absorbent, premium finish</li>
                  <li>✅ Islandwide Cash on Delivery</li>
                  <li>✅ Islandwide delivery</li>
                </ul>

                <ModelSelector
                  value={selectedModel}
                  customValue={customModel}
                  onChange={setModel}
                  onCustomChange={setCustomModel}
                  models={models}
                />

                <div className="flex flex-wrap items-center gap-3">
                  <QtyStepper qty={qty} onChange={(v) => setQty(Math.max(1, v))} />
                  {prospectiveDiscount > 0 ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                      Bag discount: {formatLKR(prospectiveDiscount)} OFF 🎉
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-trendy-smoke">
                      Add 1 more cover to instantly unlock Rs. 500 OFF!
                    </span>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-trendy-smoke">
                  Your final discounted total will be confirmed instantly on WhatsApp.
                </p>

                <div className="mt-auto flex flex-col gap-2">
                  <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 rounded-full bg-trendy-ink py-3 text-sm font-semibold text-white transition hover:bg-trendy-orange"
                  >
                    <ShoppingBag className="h-4 w-4" /> Add to Order Bag
                  </button>
                  <a
                    href={buyNowUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-semibold text-white transition hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" /> Buy Now on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
