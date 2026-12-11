import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { buildWhatsAppOrderUrl, formatLKR } from '../utils/order'
import { DISCOUNT_PER_EXTRA, PHONE_MODELS } from '../data/products'

const BADGE_STYLES = {
  Trending: 'bg-trendy-orange text-white',
  'Best Seller': 'bg-trendy-gold text-white',
  'Limited Stock': 'bg-red-500 text-white',
  'Islandwide COD': 'bg-trendy-ink text-white',
}

export const OTHER_MODEL_OPTION = 'Other (type your model…)'

/**
 * Phone-model picker: dropdown of PHONE_MODELS plus a custom text input
 * ("Other / type your model"). The custom text is stored as the model.
 */
export function ModelSelector({ value, customValue, onChange, onCustomChange, models }) {
  const options = models || PHONE_MODELS
  return (
    <div>
      <label className="text-[11px] font-semibold uppercase tracking-wide text-trendy-smoke">
        Phone Model
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-medium text-trendy-ink outline-none focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
        >
          {options.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
          <option value={OTHER_MODEL_OPTION}>{OTHER_MODEL_OPTION}</option>
        </select>
      </label>
      {value === OTHER_MODEL_OPTION && (
        <motion.input
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          value={customValue}
          onChange={(e) => onCustomChange(e.target.value)}
          placeholder="Type your phone model, e.g. iPhone 17 Pro"
          className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
        />
      )}
    </div>
  )
}

export function QtyStepper({ qty, onChange, small = false }) {
  return (
    <div
      className={`flex items-center rounded-full border border-gray-200 bg-white ${
        small ? 'h-8' : 'h-9'
      }`}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(0, qty - 1))}
        className="flex h-full w-8 items-center justify-center rounded-l-full text-trendy-ink transition hover:bg-trendy-blush disabled:opacity-30"
        disabled={qty <= 0}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>
      <motion.span
        key={qty}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`w-7 text-center text-sm font-bold ${small ? 'text-xs' : ''}`}
      >
        {qty}
      </motion.span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        className="flex h-full w-8 items-center justify-center rounded-r-full text-trendy-ink transition hover:bg-trendy-blush"
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, openDrawer, setQuickView, totals } = useCart()
  const models = product.supportedModels || product.availableModels || PHONE_MODELS
  const [model, setModel] = useState(models[0])
  const [customModel, setCustomModel] = useState('')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const effectiveModel =
    model === OTHER_MODEL_OPTION ? (customModel.trim() || 'To be confirmed') : model

  // Live discount preview based on the bag total once these covers are added
  const prospectiveQty = totals.totalQty + qty
  const prospectiveDiscount =
    prospectiveQty > 1 ? (prospectiveQty - 1) * DISCOUNT_PER_EXTRA : 0

  const handleAdd = () => {
    addToCart(product, effectiveModel, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
    openDrawer()
  }

  const buyNowUrl = () =>
    buildWhatsAppOrderUrl([{ name: product.name, model: effectiveModel, qty }], {})

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-card transition-shadow hover:shadow-soft"
    >
      {/* Image — 3:4, hover zoom + quick view */}
      <div className="relative aspect-[3/4] overflow-hidden bg-trendy-blush">
        <img
          src={product.image || product.images?.[0] || ''}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-lg backdrop-blur-sm ${
            BADGE_STYLES[product.badge] || 'bg-trendy-orange text-white'
          }`}
        >
          {product.badge}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-trendy-ink backdrop-blur-sm">
          {product.category}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {product.finish} Finish
        </span>
        <button
          onClick={() => setQuickView(product)}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-trendy-ink opacity-0 shadow-lg backdrop-blur transition-all duration-300 hover:bg-trendy-orange hover:text-white group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" /> Quick View
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div>
          <h3 className="font-display text-lg font-semibold leading-snug">{product.name}</h3>
          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-trendy-smoke">
            {product.description}
          </p>
        </div>

        <ModelSelector
          value={model}
          customValue={customModel}
          onChange={setModel}
          onCustomChange={setCustomModel}
          models={models}
        />

        <div className="flex items-center justify-between gap-2">
          <QtyStepper qty={qty} onChange={setQty} />
          <span className="text-right text-[11px] font-medium leading-tight text-trendy-smoke">
            {prospectiveDiscount > 0 ? (
              <span className="font-bold text-green-600">
                Bag discount: {formatLKR(prospectiveDiscount)} OFF 🎉
              </span>
            ) : (
              'Add 1 more cover to instantly unlock Rs. 500 OFF!'
            )}
          </span>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-1">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAdd}
            className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white shadow-md transition ${
              added ? 'bg-green-500' : 'bg-trendy-ink hover:bg-trendy-orange'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            {added ? 'Added to Order Bag ✓' : 'Add to Order Bag'}
          </motion.button>
          <a
            href={buyNowUrl()}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" />
            Buy Now on WhatsApp
          </a>
          <p className="text-center text-[11px] font-medium text-trendy-smoke">
            🎉 Rs. 500 OFF on every extra cover • Final total confirmed on WhatsApp
          </p>
        </div>
      </div>
    </motion.article>
  )
}
