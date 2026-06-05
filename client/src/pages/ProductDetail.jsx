import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { productService } from '../services/productService'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true)
      const data = await productService.getProduct(id)
      setProduct(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => { fetchProduct() }, [fetchProduct])

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      const success = addToCart(product, user)
      if (!success) { navigate('/login'); return }
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )
  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg text-sm">Error: {error}</div>
    </div>
  )
  if (!product) return null

  const specs = product.specs && typeof product.specs === 'object'
    ? product.specs
    : {}

  const stars = 4
  const reviews = 1247

  return (
    <div className="bg-gray-100 min-h-screen py-4">
      <div className="max-w-[1400px] mx-auto px-4">

        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 mb-4 flex items-center gap-1">
          <Link to="/" className="hover:text-orange-500 hover:underline">Home</Link>
          <span>›</span>
          <Link to="/products" className="hover:text-orange-500 hover:underline">Products</Link>
          <span>›</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-orange-500 hover:underline">
            {product.category}
          </Link>
          <span>›</span>
          <span className="text-gray-700 truncate max-w-xs">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* ── Image panel ── */}
          <div className="md:col-span-5 bg-white rounded-lg border border-gray-200 p-6 flex items-center justify-center" style={{ minHeight: 400 }}>
            <img
              src={product.image}
              alt={product.name}
              className="max-h-80 max-w-full object-contain"
            />
          </div>

          {/* ── Details panel ── */}
          <div className="md:col-span-5 bg-white rounded-lg border border-gray-200 p-6">
            {product.brand && (
              <Link
                to={`/products?search=${encodeURIComponent(product.brand)}`}
                className="text-sm text-blue-600 hover:text-orange-500 hover:underline font-medium"
              >
                {product.brand}
              </Link>
            )}
            <h1 className="text-xl font-bold text-gray-900 mt-1 mb-2 leading-snug">{product.name}</h1>

            {/* Stars */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex text-yellow-400">{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</div>
              <span className="text-sm text-blue-600 hover:text-orange-500 cursor-pointer">
                {reviews.toLocaleString()} ratings
              </span>
            </div>

            <div className="border-t border-b border-gray-100 py-3 mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-sm text-gray-500">Price:</span>
                <span className="text-xs text-gray-500 align-top mt-1">$</span>
                <span className="text-3xl font-black text-gray-900">{Math.floor(product.price)}</span>
                <span className="text-lg text-gray-700">{(product.price % 1).toFixed(2).slice(1)}</span>
              </div>
              {product.warranty && (
                <p className="text-xs text-gray-500 mt-1">🛡️ {product.warranty} warranty included</p>
              )}
            </div>

            <p className="text-sm text-gray-700 leading-relaxed mb-4">{product.description}</p>

            {/* Specs */}
            {Object.keys(specs).length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-900 mb-2">Technical Details</h3>
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(specs).map(([k, v]) => (
                      <tr key={k} className="border-b border-gray-50">
                        <td className="py-1.5 pr-4 text-gray-500 font-medium capitalize w-1/3">{k}</td>
                        <td className="py-1.5 text-gray-800">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* ── Buy box ── */}
          <div className="md:col-span-2 bg-white rounded-lg border border-gray-200 p-4 h-fit sticky top-24">
            <div className="flex items-baseline gap-0.5 mb-3">
              <span className="text-xs text-gray-500 align-top mt-1">$</span>
              <span className="text-2xl font-black text-gray-900">{Math.floor(product.price)}</span>
              <span className="text-sm text-gray-700">{(product.price % 1).toFixed(2).slice(1)}</span>
            </div>

            <p className="text-xs text-gray-500 mb-1">FREE delivery</p>
            <p className={`text-sm font-semibold mb-3 ${product.stock > 0 ? 'text-green-700' : 'text-red-600'}`}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </p>

            {product.stock > 0 && (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <label className="text-xs text-gray-600 font-medium">Qty:</label>
                  <select
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-yellow-400 bg-gray-50"
                  >
                    {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`w-full py-2 rounded-full text-sm font-bold transition-all mb-2 ${
                    added
                      ? 'bg-green-500 text-white'
                      : 'bg-yellow-400 hover:bg-yellow-300 text-gray-900 hover:shadow-md'
                  }`}
                >
                  {added ? '✓ Added to Cart' : 'Add to Cart'}
                </button>

                <Link
                  to="/checkout"
                  onClick={() => addToCart(product, user)}
                  className="block w-full py-2 rounded-full text-sm font-bold bg-orange-500 hover:bg-orange-400 text-white text-center transition-all"
                >
                  Buy Now
                </Link>
              </>
            )}

            <div className="mt-4 pt-3 border-t border-gray-100 space-y-1 text-xs text-gray-500">
              <p>🔒 Secure transaction</p>
              <p>🚚 Ships from TechZone</p>
              <p>📦 Sold by TechZone</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
