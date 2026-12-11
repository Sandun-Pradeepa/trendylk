import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Camera, Gem, Heart, Sparkles, Truck } from 'lucide-react'

const CARDS = [
  {
    icon: Sparkles,
    title: 'Our Story',
    text: 'Trendy.lk started with a simple idea: your phone case should feel like you. From a small Sri Lankan online store, we grew into an 11K-strong community of girls who love expressing themselves through cute, trendy covers.',
  },
  {
    icon: Heart,
    title: 'Style Philosophy — Always in Style',
    text: 'Accessories that make you feel like your self, no matter what. Whether it’s a dreamy butterfly, a coquette bow or a bold leopard print — there’s a cover for every mood, every outfit, every version of you.',
  },
  {
    icon: Gem,
    title: 'Quality Promise',
    text: 'Every cover is chosen for premium finish, comfort and protection: shock-absorbent shells, smooth edges, full camera protection and prints that stay bright wash after wash.',
  },
  {
    icon: Camera,
    title: 'Full Camera Protection',
    text: 'Raised bezels around the camera and screen guard your phone against scratches and drops — style that actually protects.',
  },
  {
    icon: Truck,
    title: 'Islandwide Delivery',
    text: 'We deliver islandwide across Sri Lanka. Pay with Cash on Delivery or bank transfer — whatever is easiest for you.',
  },
]

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-trendy-orange">
          About Trendy.lk
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          More Than a Cover — <span className="text-trendy-orange">It&apos;s a Vibe</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-trendy-smoke sm:text-base">
          We&apos;re a Sri Lankan boutique for trendy phone back covers — cute, bold and
          always in style. Every design is picked with love, so your phone feels as
          fabulous as you do.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -5 }}
            className={`rounded-3xl border border-gray-100 bg-white p-6 shadow-card ${
              i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-trendy-orange to-trendy-pink text-white shadow-soft">
              <c.icon className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold">{c.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-trendy-smoke">{c.text}</p>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-col items-start justify-center rounded-3xl bg-trendy-ink p-6 text-white shadow-card"
        >
          <p className="font-display text-2xl font-bold">Join 11,000+ trendsetters</p>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Follow us on Facebook for new drops, restocks and exclusive deals every week.
          </p>
          <Link
            to="/products"
            className="mt-4 rounded-full bg-trendy-orange px-6 py-2.5 text-sm font-bold text-white transition hover:bg-trendy-orangeDark"
          >
            Shop the Collection →
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
