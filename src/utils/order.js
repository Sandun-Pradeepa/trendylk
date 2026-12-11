import { DISCOUNT_PER_EXTRA, WHATSAPP_NUMBER } from '../data/products'

/** Format an LKR amount — used ONLY for Bundle Discount display, never prices. */
export const formatLKR = (n) => `Rs. ${Number(n).toLocaleString('en-LK')}`

/**
 * Bundle discount engine (v2 — no prices anywhere).
 * discount = totalQty > 1 ? (totalQty - 1) * 500 : 0
 *   1 cover → Rs. 0 OFF · 2 covers → Rs. 500 OFF · 3 covers → Rs. 1,000 OFF
 *   4 covers → Rs. 1,500 OFF, and so on.
 */
export const calcTotals = (items) => {
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0)
  const extraCovers = Math.max(totalQty - 1, 0)
  const discount = extraCovers * DISCOUNT_PER_EXTRA
  return { totalQty, discount, extraCovers }
}

/**
 * Build the WhatsApp order message and return the wa.me URL.
 * Message contains NO prices — only the covers, models, quantities and the
 * Bundle Discount unlocked. The final discounted total is confirmed on WhatsApp.
 */
export const buildWhatsAppOrderUrl = (items, customer = {}) => {
  const { totalQty, discount } = calcTotals(items)
  const lines = []
  lines.push("Hello Trendy.lk! ✨ I'd like to confirm the total price & order these covers:")
  lines.push('')
  items.forEach((item, idx) => {
    const model = item.model && item.model.trim() ? item.model : 'To be confirmed'
    lines.push(`${idx + 1}. ${item.name} (Model: ${model}) x ${item.qty}`)
  })
  lines.push('')
  lines.push(`📦 Total Covers: ${totalQty}`)
  lines.push(`🎉 Bundle Discount Unlocked: ${formatLKR(discount)} OFF`)
  lines.push(`👤 Name: ${customer.name && customer.name.trim() ? customer.name : 'Not provided'}`)
  lines.push(`📍 City: ${customer.city && customer.city.trim() ? customer.city : 'Not provided'}`)
  lines.push('')
  lines.push('Please let me know the final total price after the discount!')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

export const buildWhatsAppInquiryUrl = ({ name, phone, message }) => {
  const lines = [
    '👋 *New Inquiry - Trendy.lk*',
    '--------------------------',
    `👤 Name: ${name || '-'}`,
    `📞 Phone: ${phone || '-'}`,
    `💬 Message: ${message || '-'}`,
  ]
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}
