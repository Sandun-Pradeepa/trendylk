import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Banknote,
  ChevronDown,
  Facebook,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Truck,
} from 'lucide-react'
import { EMAIL, FACEBOOK_URL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/products'
import { buildWhatsAppInquiryUrl } from '../utils/order'; import { trackContact } from '../utils/metaPixel'

const FAQS = [
  {
    q: 'How do I order?',
    a: 'Add covers to your order bag and tap “Order via WhatsApp & Get Total Price” — or message us directly on WhatsApp at 078 475 7437 with your favourite designs and phone model.',
  },
  {
    q: 'Do you offer Cash on Delivery?',
    a: 'Yes! Islandwide Cash on Delivery is available across Sri Lanka. You can also pay via online bank transfer if you prefer.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Islandwide delivery across Sri Lanka. We dispatch quickly after your order is confirmed on WhatsApp.',
  },
  {
    q: 'How does the multi-buy discount work?',
    a: 'For every extra cover you buy, you get Rs. 500 OFF — 2 covers = Rs. 500 OFF, 3 covers = Rs. 1,000 OFF, 4 covers = Rs. 1,500 OFF. The discount is applied automatically in your order bag. We don’t list prices on the website — your final discounted total price is confirmed instantly on WhatsApp when you order.',
  },
  {
    q: 'Which phone models are available?',
    a: 'iPhone 11 – 18 series (including Pro / Pro Max). If your model isn’t listed, message us — we may be able to source it!',
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold"
      >
        {q}
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <motion.p
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-5 pb-4 text-sm leading-relaxed text-trendy-smoke"
        >
          {a}
        </motion.p>
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-trendy-orange">Contact Us</p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">We&apos;d Love to Hear From You 💬</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-trendy-smoke sm:text-base">
          Questions about a cover, your order or delivery? Message us — we reply fast, usually
          within a few hours.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Contact cards */}
        <div className="space-y-4">
          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.01 }}
            className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-6 text-white shadow-soft"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20">
              <MessageCircle className="h-7 w-7" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wide text-white/80">
                Fastest reply — Click to WhatsApp
              </span>
              <span className="block font-display text-2xl font-bold">{WHATSAPP_DISPLAY}</span>
              <span className="block text-sm text-white/85">Tap to chat & order instantly</span>
            </span>
          </motion.a>

          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="flex items-center gap-3 rounded-3xl border border-gray-100 bg-white p-5 shadow-card transition hover:shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-trendy-peach text-trendy-orangeDark">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-trendy-smoke">Call Us</span>
                <span className="block text-sm font-bold">{WHATSAPP_DISPLAY}</span>
              </span>
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-3xl border border-gray-100 bg-white p-5 shadow-card transition hover:shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1877F2]/10 text-[#1877F2]">
                <Facebook className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-trendy-smoke">Facebook Page</span>
                <span className="block text-sm font-bold">alwaystrendy.lk</span>
              </span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 rounded-3xl border border-gray-100 bg-white p-5 shadow-card transition hover:shadow-soft sm:col-span-2"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-trendy-lavender text-trendy-lilac">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-trendy-smoke">Email</span>
                <span className="block text-sm font-bold">{EMAIL}</span>
              </span>
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-sm">
              <Banknote className="h-4 w-4 text-green-600" /> Islandwide Cash on Delivery
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-sm">
              <Truck className="h-4 w-4 text-trendy-orange" /> Islandwide Delivery
            </span>
          </div>
        </div>

        {/* Inquiry form → WhatsApp */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl border border-gray-100 bg-white p-6 shadow-card"
          onSubmit={(e) => {
            e.preventDefault()
            trackContact('Quick Inquiry form'); window.open(buildWhatsAppInquiryUrl(form), '_blank')
          }}
        >
          <h2 className="font-display text-2xl font-bold">Quick Inquiry</h2>
          <p className="mt-1 text-sm text-trendy-smoke">
            Fill this in — it opens WhatsApp with your message ready to send.
          </p>
          <div className="mt-5 space-y-3">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
            />
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Contact number (optional)"
              type="tel"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
            />
            <textarea
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Hi Trendy.lk! I'm interested in..."
              rows={4}
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-trendy-orange focus:ring-2 focus:ring-trendy-orange/20"
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110"
            >
              <Send className="h-4 w-4" /> Send via WhatsApp
            </button>
          </div>
        </motion.form>
      </div>

      {/* FAQ */}
      <div className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-center font-display text-3xl font-bold">Islandwide COD & Delivery FAQ</h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </div>
  )
}
