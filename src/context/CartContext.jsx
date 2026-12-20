import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { calcTotals } from '../utils/order';
import { trackAddToCart } from '../utils/metaPixel'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('trendy-cart') || '[]')
    } catch {
      return []
    }
  })
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)
  const [lastAddedAt, setLastAddedAt] = useState(0)

  useEffect(() => {
    localStorage.setItem('trendy-cart', JSON.stringify(items))
  }, [items])

  const addItem = (product, model, qty = 1) => {
    const resolvedModel = model && String(model).trim() ? model : 'To be confirmed'
    const key = `${product.id}__${resolvedModel}`
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          image: product.image || (product.images && product.images[0]),
          category: product.category,
          finish: product.finish,
          model: resolvedModel,
          qty,
        },
      ]
    })
    trackAddToCart(product, qty); setLastAddedAt(Date.now())
  }

  // Backwards-compatible alias (older components called it addToCart)
  const addToCart = addItem

  const updateQty = (key, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty } : i)),
    )
  }

  /** Change the phone model of a bag item (keeps the same product + qty). */
  const updateModel = (key, model) => {
    const resolvedModel = model && String(model).trim() ? model : 'To be confirmed'
    setItems((prev) => {
      const target = prev.find((i) => i.key === key)
      if (!target) return prev
      const newKey = `${target.id}__${resolvedModel}`
      if (newKey === key) return prev
      const existing = prev.find((i) => i.key === newKey)
      if (existing) {
        return prev
          .filter((i) => i.key !== key)
          .map((i) => (i.key === newKey ? { ...i, qty: i.qty + target.qty } : i))
      }
      return prev.map((i) =>
        i.key === key ? { ...i, model: resolvedModel, key: newKey } : i,
      )
    })
  }

  const removeItem = (key) => setItems((prev) => prev.filter((i) => i.key !== key))
  const clearCart = () => setItems([])
  const openDrawer = () => setIsDrawerOpen(true)
  const closeDrawer = () => setIsDrawerOpen(false)

  const totals = useMemo(() => calcTotals(items), [items])

  const value = {
    items,
    totals,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    addToCart,
    updateQty,
    updateModel,
    removeItem,
    clearCart,
    quickView,
    setQuickView,
    lastAddedAt,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
