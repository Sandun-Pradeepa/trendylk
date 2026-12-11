import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PackageSearch, Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PHONE_MODELS, PRODUCTS } from '../data/products'
import { useProducts } from '../hooks/useProducts';

export default function Products() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [model, setModel] = useState('All Models')
  const { products } = useProducts();

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (model !== 'All Models' && !(p.supportedModels || p.availableModels || []).includes(model)) return false
      if (query.trim()) {
        const q = query.toLowerCase()
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.category.toLowerCase().includes(q) &&
          !p.description.toLowerCase().includes(q)
        ) {
          return false
        }
      }
      return true
    })
  }, [category, query, model])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-trendy-orange">
          Shop All Covers
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold">Find Your Perfect Cover</h1>
        <p className="mt-2 max-w-xl text-sm text-trendy-smoke sm:text-base">
          No prices online — your final discounted total is confirmed instantly on
          WhatsApp. Every extra cover you add saves you{' '}
          <strong className="text-green-600">Rs. 500</strong>. Mix &amp; match your
          favourites!
        </p>
      </motion.div>

      {/* Search + model filter */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-trendy-smoke" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search covers — try 'butterfly', 'bow', 'leopard'..."
            className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
          />
        </label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="rounded-full border border-gray-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
        >
          <option value="All Models">All Phone Models</option>
          {PHONE_MODELS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Category tabs */}
      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${category === c
                ? 'bg-trendy-orange text-white shadow-soft'
                : 'bg-white text-trendy-ink shadow-sm ring-1 ring-gray-100 hover:bg-trendy-blush'
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm font-medium text-trendy-smoke">
        Showing <strong className="text-trendy-ink">{filtered.length}</strong> cover
        {filtered.length !== 1 ? 's' : ''}
        {category !== 'All' && ` in ${category}`}
        {model !== 'All Models' && ` for ${model}`}
      </p>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <PackageSearch className="h-12 w-12 text-trendy-smoke" />
          <p className="mt-4 font-display text-xl font-semibold">No covers found</p>
          <p className="mt-1 text-sm text-trendy-smoke">
            Try a different search or category — or check back soon for new drops!
          </p>
          <button
            onClick={() => {
              setQuery('')
              setCategory('All')
              setModel('All Models')
            }}
            className="mt-5 rounded-full bg-trendy-orange px-6 py-2.5 text-sm font-semibold text-white"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-5 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
