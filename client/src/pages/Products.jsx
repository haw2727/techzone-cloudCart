import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'

const CATEGORIES = [
  'All', 'Smartphones', 'Laptops', 'Tablets', 'Audio',
  'Gaming', 'Cameras', 'TVs & Displays', 'Accessories', 'Networking', 'Storage',
]

export default function Products() {
  const { products, loading, error } = useProducts()
  const [searchParams] = useSearchParams()

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  )
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [sortBy, setSortBy] = useState('default')
  const [priceMax, setPriceMax] = useState('')

  // sync URL params when they change
  useEffect(() => {
    const cat = searchParams.get('category')
    const q   = searchParams.get('search')
    if (cat) setSelectedCategory(cat)
    if (q)   setSearch(q)
  }, [searchParams])

  const filtered = useMemo(() => {
    let list = [...products]
    if (selectedCategory !== 'All') list = list.filter((p) => p.category === selectedCategory)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.brand && p.brand.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q)
      )
    }
    if (priceMax) list = list.filter((p) => p.price <= Number(priceMax))
    if (sortBy === 'price-asc')  list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'name')       list.sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [products, selectedCategory, search, sortBy, priceMax])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-3 text-gray-500 text-sm">Loading products...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg text-sm">
        Error: {error}
      </div>
    </div>
  )

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-[1400px] mx-auto px-3 py-4 flex gap-4">

        {/* ── Sidebar filters ── */}
        <aside className="hidden md:block w-56 shrink-0">
          <div className="bg-white rounded-lg border border-gray-200 p-4 sticky top-24">
            <h3 className="font-bold text-gray-900 text-sm mb-3 border-b pb-2">Department</h3>
            <ul className="space-y-1 mb-5">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left text-sm px-2 py-1 rounded transition-colors ${
                      selectedCategory === cat
                        ? 'text-orange-600 font-bold bg-orange-50'
                        : 'text-gray-700 hover:text-orange-600'
                    }`}
                  >
                    {selectedCategory === cat && '› '}{cat}
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-gray-900 text-sm mb-3 border-b pb-2">Sort By</h3>
            <ul className="space-y-1 mb-5">
              {[
                { v: 'default',    l: 'Featured' },
                { v: 'price-asc',  l: 'Price: Low to High' },
                { v: 'price-desc', l: 'Price: High to Low' },
                { v: 'name',       l: 'Name: A–Z' },
              ].map((s) => (
                <li key={s.v}>
                  <button
                    onClick={() => setSortBy(s.v)}
                    className={`w-full text-left text-sm px-2 py-1 rounded transition-colors ${
                      sortBy === s.v
                        ? 'text-orange-600 font-bold bg-orange-50'
                        : 'text-gray-700 hover:text-orange-600'
                    }`}
                  >
                    {sortBy === s.v && '› '}{s.l}
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-gray-900 text-sm mb-3 border-b pb-2">Max Price</h3>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-sm">$</span>
              <input
                type="number"
                placeholder="Any"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-full border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-yellow-400"
              />
            </div>
          </div>
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0">
          {/* Search bar */}
          <div className="bg-white rounded-lg border border-gray-200 p-3 mb-4 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Search products, brands..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            {/* Mobile sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sm:hidden border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </div>

          {/* Mobile category pills */}
          <div className="md:hidden flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results header */}
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-600">
              {selectedCategory !== 'All' && (
                <span className="font-semibold text-gray-900">{selectedCategory} · </span>
              )}
              <span className="text-gray-500">{filtered.length.toLocaleString()} results</span>
            </p>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <p className="text-4xl mb-3">🔍</p>
              <p className="text-gray-600 font-semibold mb-1">No results found</p>
              <p className="text-gray-400 text-sm">Try a different search term or category</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filtered.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
