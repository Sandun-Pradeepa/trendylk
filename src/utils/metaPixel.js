// Meta Pixel event helpers — dataset "trendylk sales boost pixel1" (1668219114767546).
// Base pixel init + initial PageView live in index.html; these helpers only
// fire the funnel events. No price value/currency params (strict no-price rule).

export function trackMetaEvent(eventName, params = {}) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', eventName, params)
  }
}

export function trackPageView() {
  trackMetaEvent('PageView')
}

function productParams(product, quantity) {
  if (!product) return {}
  return {
    content_ids: [String(product.id)],
    content_name: product.name,
    content_category: product.category,
    content_type: 'product',
    ...(quantity ? { num_items: quantity } : {}),
  }
}

export function trackViewContent(product) {
  trackMetaEvent('ViewContent', productParams(product))
}

export function trackAddToCart(product, quantity = 1) {
  trackMetaEvent('AddToCart', productParams(product, quantity))
}

// WhatsApp click = Contact, the funnel conversion event.
export function trackContact(source) {
  trackMetaEvent('Contact', {
    content_name: source || 'WhatsApp click',
    content_category: 'WhatsApp',
    page_path: typeof window !== 'undefined' ? window.location.pathname : undefined,
  })
}
