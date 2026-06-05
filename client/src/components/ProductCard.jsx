import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    const success = addToCart(product, user)
    if (!success) {
      navigate('/login')
    } else {
      setAdded(true)
      setTimeout(() => setAdded(false), 1500)
    }
  }

  // star rating mock (could be real later)
  const stars = 4
  const reviews = Math.floor(Math.random() * 800 + 50)

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:border-yellow-400 hover:shadow-lg transition-all duration-200 overflow-hidden group flex flex-col h-full">
      {/* Image */}
      <Link to={`/products/${product._id}`} className="block">
        <div className="relative bg-gray-50 flex items-center justify-center overflow-hidden" style={{ height: 180 }}>
          <img
            src={product.image}
            alt={product.name}
            className="max-h-40 max-w-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
          />
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
              <span className="text-red-600 font-bold text-xs border border-red-300 px-2 py-1 rounded bg-white">
                Out of Stock
              </span>
            </div>
          )}
          {product.stock > 0 && product.stock <= 5 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              Only {product.stock} left
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        {product.brand && (
          <p className="text-xs text-gray-500 mb-0.5">{product.brand}</p>
        )}
        <Link to={`/products/${product._id}`}>
          <h3 className="text-sm text-gray-900 font-medium leading-snug line-clamp-2 hover:text-blue-600 transition-colors mb-1">
            {product.name}
          </h3>
        </Link>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-1">
          <div className="flex text-yellow-400 text-xs">
            {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
          </div>
          <span className="text-xs text-blue-600 hover:text-orange-500 cursor-pointer">
            ({reviews.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-xs text-gray-500 align-top mt-0.5">$</span>
            <span className="text-xl font-black text-gray-900">
              {Math.floor(product.price)}
            </span>
            <span className="text-sm text-gray-700">
              {(product.price % 1).toFixed(2).slice(1)}
            </span>
          </div>

          {product.stock > 0 && (
            <p className="text-xs text-green-700 font-medium mb-2">In Stock</p>
          )}

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-1.5 px-3 rounded-full text-sm font-semibold transition-all duration-200 ${
              product.stock === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : added
                ? 'bg-green-500 text-white'
                : 'bg-yellow-400 hover:bg-yellow-300 text-gray-900 hover:shadow-md'
            }`}
          >
            {product.stock === 0 ? 'Out of Stock' : added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
