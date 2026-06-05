import { useRef, useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

/* ── scroll reveal ── */
function useReveal() {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true) }, { threshold: 0.1 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return [ref, v]
}

/* ── hero slides ── */
const SLIDES = [
  {
    bg: 'from-blue-900 to-blue-700',
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=85',
    tag: 'New Arrival',
    title: 'MacBook Pro M3',
    sub: 'The most powerful laptop ever built',
    price: 'From $1,299',
    cta: 'Shop Laptops',
    cat: 'Laptops',
  },
  {
    bg: 'from-purple-900 to-purple-700',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=85',
    tag: 'Best Seller',
    title: 'iPhone 15 Pro',
    sub: 'Titanium. So strong. So light. So Pro.',
    price: 'From $999',
    cta: 'Shop Smartphones',
    cat: 'Smartphones',
  },
  {
    bg: 'from-gray-900 to-gray-700',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85',
    tag: 'Top Rated',
    title: 'Sony WH-1000XM5',
    sub: 'Industry-leading noise cancellation',
    price: 'From $349',
    cta: 'Shop Audio',
    cat: 'Audio',
  },
]

/* ── category cards ── */
const CATS = [
  { name: 'Smartphones',    icon: '📱', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80' },
  { name: 'Laptops',        icon: '💻', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80' },
  { name: 'Audio',          icon: '🎧', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' },
  { name: 'Gaming',         icon: '🎮', img: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&q=80' },
  { name: 'Cameras',        icon: '📷', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80' },
  { name: 'Tablets',        icon: '📟', img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80' },
  { name: 'TVs & Displays', icon: '📺', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80' },
  { name: 'Accessories',    icon: '🔌', img: 'https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=400&q=80' },
]

/* ── deals ── */
const DEALS = [
  { label: 'Up to 40% off', sub: 'Headphones & Speakers', color: 'bg-orange-500', icon: '🎧' },
  { label: 'Save $200',     sub: 'Select Laptops',         color: 'bg-blue-600',   icon: '💻' },
  { label: 'Bundle deals',  sub: 'Gaming accessories',     color: 'bg-purple-600', icon: '🎮' },
  { label: 'New arrivals',  sub: 'Smartphones 2024',       color: 'bg-green-600',  icon: '📱' },
]

/* ── HeroSlider ── */
function HeroSlider() {
  const navigate = useNavigate()
  const [cur, setCur] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setCur((c) => (c + 1) % SLIDES.length), 5000)
    return () => clearInterval(t)
  }, [])
  const s = SLIDES[cur]
  return (
    <div className={`relative overflow-hidden bg-gradient-to-r ${s.bg} transition-all duration-700`} style={{ minHeight: 380 }}>
      {/* bg image */}
      <img
        src={s.img}
        alt=""
        className="absolute right-0 top-0 h-full w-1/2 object-cover object-center opacity-30 md:opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

      {/* content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-16 md:py-20">
        <span className="inline-block bg-yellow-400 text-gray-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-4">
          {s.tag}
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-white mb-3 leading-tight max-w-lg">
          {s.title}
        </h1>
        <p className="text-gray-200 text-lg mb-2 max-w-md">{s.sub}</p>
        <p className="text-yellow-400 font-bold text-xl mb-6">{s.price}</p>
        <button
          onClick={() => navigate(`/products?category=${encodeURIComponent(s.cat)}`)}
          className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-3 rounded-lg transition-all hover:scale-105 shadow-lg text-sm"
        >
          {s.cta} →
        </button>
      </div>

      {/* dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCur(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === cur ? 'bg-yellow-400 w-6' : 'bg-white/50'}`}
          />
        ))}
      </div>

      {/* arrows */}
      <button
        onClick={() => setCur((c) => (c - 1 + SLIDES.length) % SLIDES.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors"
      >‹</button>
      <button
        onClick={() => setCur((c) => (c + 1) % SLIDES.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors"
      >›</button>
    </div>
  )
}

/* ── Section wrapper ── */
function Section({ title, link, linkLabel = 'See all', children, bg = 'bg-white' }) {
  const [ref, v] = useReveal()
  return (
    <div ref={ref} className={`${bg} rounded-lg shadow-sm overflow-hidden`}>
      <div className="px-5 pt-5 pb-3 flex items-center justify-between">
        <h2 className={`text-xl font-black text-gray-900 ${v ? 'anim-fade-up' : 'opacity-0'}`}>{title}</h2>
        {link && (
          <Link to={link} className={`text-sm text-blue-600 hover:text-orange-500 hover:underline font-medium ${v ? 'anim-fade-up d2' : 'opacity-0'}`}>
            {linkLabel} ›
          </Link>
        )}
      </div>
      <div className={`px-5 pb-5 ${v ? 'anim-fade-up d2' : 'opacity-0'}`}>
        {children}
      </div>
    </div>
  )
}

/* ── ProductRow (horizontal scroll) ── */
function ProductRow({ products }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
      {products.map((p) => (
        <div key={p._id} className="shrink-0 w-48">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const { products, loading } = useProducts()
  const { user } = useAuth()
  const { addToCart } = useCart()

  const byCategory = (cat) => products.filter((p) => p.category === cat).slice(0, 8)
  const featured   = products.slice(0, 8)
  const newArrivals = [...products].reverse().slice(0, 8)

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ── Hero slider ── */}
      <HeroSlider />

      {/* ── Main content ── */}
      <div className="max-w-[1400px] mx-auto px-3 py-4 space-y-4">

        {/* ── 4-up category cards ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CATS.slice(0, 4).map((c) => (
            <Link
              key={c.name}
              to={`/products?category=${encodeURIComponent(c.name)}`}
              className="bg-white rounded-lg shadow-sm p-4 card-lift group"
            >
              <h3 className="font-bold text-gray-900 text-sm mb-3">{c.name}</h3>
              <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-xs text-blue-600 mt-3 font-semibold group-hover:text-orange-500 transition-colors">
                Shop now ›
              </p>
            </Link>
          ))}
        </div>

        {/* ── Deals banner ── */}
        <div className="bg-white rounded-lg shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-900">Today's Deals</h2>
            <Link to="/products" className="text-sm text-blue-600 hover:text-orange-500 hover:underline font-medium">See all deals ›</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {DEALS.map((d) => (
              <Link
                key={d.label}
                to="/products"
                className={`${d.color} rounded-xl p-5 text-white card-lift flex flex-col gap-2`}
              >
                <span className="text-3xl">{d.icon}</span>
                <span className="font-black text-lg leading-tight">{d.label}</span>
                <span className="text-sm opacity-90">{d.sub}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Featured products ── */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-sm p-10 text-center">
            <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="mt-3 text-gray-500 text-sm">Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <>
            <Section title="Featured Products" link="/products" linkLabel="See all products">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {featured.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            </Section>

            {/* ── New Arrivals ── */}
            <Section title="New Arrivals" link="/products">
              <ProductRow products={newArrivals} />
            </Section>

            {/* ── By category rows ── */}
            {['Smartphones', 'Laptops', 'Audio', 'Gaming'].map((cat) => {
              const items = byCategory(cat)
              if (!items.length) return null
              return (
                <Section key={cat} title={`Shop ${cat}`} link={`/products?category=${encodeURIComponent(cat)}`}>
                  <ProductRow products={items} />
                </Section>
              )
            })}
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-10 text-center">
            <p className="text-4xl mb-3">🖥️</p>
            <p className="text-gray-500">No products yet. Add some from the Admin panel.</p>
            {user?.isAdmin && (
              <Link to="/admin" className="mt-4 inline-block bg-yellow-400 text-gray-900 font-bold px-6 py-2 rounded-lg hover:bg-yellow-300 transition-colors text-sm">
                Go to Admin →
              </Link>
            )}
          </div>
        )}

        {/* ── 4-up category cards row 2 ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CATS.slice(4).map((c) => (
            <Link
              key={c.name}
              to={`/products?category=${encodeURIComponent(c.name)}`}
              className="bg-white rounded-lg shadow-sm p-4 card-lift group"
            >
              <h3 className="font-bold text-gray-900 text-sm mb-3">{c.name}</h3>
              <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-xs text-blue-600 mt-3 font-semibold group-hover:text-orange-500 transition-colors">
                Shop now ›
              </p>
            </Link>
          ))}
        </div>

        {/* ── Sign-in prompt (if not logged in) ── */}
        {!user && (
          <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-lg shadow-sm p-8 text-center text-white">
            <h2 className="text-2xl font-black mb-2">Sign in for the best experience</h2>
            <p className="text-gray-300 mb-5 text-sm">Track orders, save your cart, and get personalized deals.</p>
            <div className="flex gap-3 justify-center">
              <Link to="/login" className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-2.5 rounded-lg transition-colors text-sm">
                Sign In
              </Link>
              <Link to="/register" className="border border-white/40 hover:bg-white/10 text-white font-semibold px-8 py-2.5 rounded-lg transition-colors text-sm">
                Create Account
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="mt-8">
        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-full bg-gray-700 hover:bg-gray-600 text-white text-sm py-3 font-semibold transition-colors"
        >
          ↑ Back to top
        </button>

        {/* Main footer */}
        <div className="bg-gray-800 text-gray-300 py-10">
          <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-white font-bold text-sm mb-4">Get to Know Us</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="hover:text-white cursor-pointer transition-colors">About TechZone</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Careers</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Press Releases</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Blog</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-4">Shop With Us</h4>
              <ul className="space-y-2 text-sm">
                {['Smartphones', 'Laptops', 'Audio', 'Gaming', 'Cameras', 'Accessories'].map((c) => (
                  <li key={c}>
                    <Link to={`/products?category=${encodeURIComponent(c)}`} className="hover:text-white transition-colors">{c}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/orders" className="hover:text-white transition-colors">Your Orders</Link></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Returns & Replacements</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Shipping Rates</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Help Center</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm mb-4">Your Account</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/login"    className="hover:text-white transition-colors">Sign In</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
                <li><Link to="/cart"     className="hover:text-white transition-colors">Your Cart</Link></li>
                <li><Link to="/orders"   className="hover:text-white transition-colors">Your Orders</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="bg-gray-900 py-5">
          <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="text-xl font-black text-white">
              Tech<span className="text-yellow-400">Zone</span>
            </div>
            <p className="text-gray-500 text-xs text-center">
              © {new Date().getFullYear()} TechZone Electronics, Inc. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-gray-500">
              <span className="hover:text-gray-300 cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-gray-300 cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-gray-300 cursor-pointer transition-colors">Cookies</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
