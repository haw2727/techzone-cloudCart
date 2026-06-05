import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { user, logout } = useAuth()
  const { getTotalItems } = useCart()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`)
  }

  return (
    <header className="sticky top-0 z-50 shadow-md">

      {/* ── Top bar ── */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-[1400px] mx-auto px-3 h-14 flex items-center gap-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 shrink-0 mr-2">
            <span className="text-2xl font-black text-white leading-none">Tech</span>
            <span className="text-2xl font-black text-yellow-400 leading-none">Zone</span>
          </Link>

          {/* Deliver to */}
          <div className="hidden lg:flex flex-col leading-tight shrink-0 text-xs cursor-pointer hover:outline hover:outline-1 hover:outline-white rounded px-1 py-0.5">
            <span className="text-gray-400">Deliver to</span>
            <span className="font-bold text-white flex items-center gap-1">📍 Your Location</span>
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex flex-1 h-10 rounded-lg overflow-hidden">
            <select className="bg-gray-200 text-gray-700 text-xs px-2 border-r border-gray-300 focus:outline-none hidden sm:block shrink-0">
              <option>All</option>
              <option>Smartphones</option>
              <option>Laptops</option>
              <option>Audio</option>
              <option>Gaming</option>
            </select>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search electronics, brands and more..."
              className="flex-1 px-4 text-gray-900 text-sm focus:outline-none"
            />
            <button type="submit" className="bg-yellow-400 hover:bg-yellow-300 px-4 flex items-center justify-center transition-colors">
              <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </button>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1 shrink-0 ml-1">

            {/* Account */}
            <div className="relative group">
              <button className="flex flex-col leading-tight text-xs px-2 py-1 rounded hover:outline hover:outline-1 hover:outline-white">
                <span className="text-gray-400">{user ? `Hello, ${user.name.split(' ')[0]}` : 'Hello, sign in'}</span>
                <span className="font-bold text-white flex items-center gap-0.5">
                  Account & Lists
                  <svg className="w-3 h-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg>
                </span>
              </button>
              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-lg shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 p-3">
                {!user ? (
                  <>
                    <Link to="/login" className="block w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold text-sm text-center py-2 rounded-lg mb-2 transition-colors">
                      Sign In
                    </Link>
                    <p className="text-xs text-gray-500 text-center mb-3">
                      New customer?{' '}
                      <Link to="/register" className="text-blue-600 hover:underline font-semibold">Start here</Link>
                    </p>
                  </>
                ) : (
                  <button onClick={logout} className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-sm text-center py-2 rounded-lg mb-2 transition-colors">
                    Sign Out
                  </button>
                )}
                <div className="border-t pt-2 space-y-1">
                  <Link to="/orders" className="block text-sm text-gray-700 hover:text-orange-600 py-1 font-medium">My Orders</Link>
                  {user?.isAdmin && <Link to="/admin" className="block text-sm text-gray-700 hover:text-orange-600 py-1 font-medium">Admin Panel</Link>}
                </div>
              </div>
            </div>

            {/* Orders */}
            <Link to="/orders" className="hidden md:flex flex-col leading-tight text-xs px-2 py-1 rounded hover:outline hover:outline-1 hover:outline-white">
              <span className="text-gray-400">Returns</span>
              <span className="font-bold text-white">& Orders</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="flex items-end gap-1 px-2 py-1 rounded hover:outline hover:outline-1 hover:outline-white relative">
              <div className="relative">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/>
                </svg>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-gray-900 text-xs font-black rounded-full w-5 h-5 flex items-center justify-center leading-none">
                    {getTotalItems()}
                  </span>
                )}
              </div>
              <span className="font-bold text-white text-sm hidden sm:block">Cart</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Nav bar ── */}
      <div className="bg-gray-800 text-white">
        <div className="max-w-[1400px] mx-auto px-3 h-9 flex items-center gap-1 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-1.5 text-sm font-bold px-2 py-1 rounded hover:bg-gray-700 transition-colors shrink-0"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            All
          </button>
          {[
            { label: "Today's Deals", to: '/products' },
            { label: 'Smartphones',   to: '/products?category=Smartphones' },
            { label: 'Laptops',       to: '/products?category=Laptops' },
            { label: 'Audio',         to: '/products?category=Audio' },
            { label: 'Gaming',        to: '/products?category=Gaming' },
            { label: 'Cameras',       to: '/products?category=Cameras' },
            { label: 'Accessories',   to: '/products?category=Accessories' },
            { label: 'New Arrivals',  to: '/products' },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm px-2 py-1 rounded hover:bg-gray-700 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  )
}
