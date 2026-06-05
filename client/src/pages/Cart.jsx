import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()

  if (cart.length === 0) return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-5xl mb-4">🛒</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6 text-sm">Add items to get started</p>
          <Link to="/products" className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-2.5 rounded-full transition-colors text-sm">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-gray-100 min-h-screen py-4">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Cart items */}
          <div className="lg:col-span-9">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4 border-b pb-4">
                <h1 className="text-2xl font-black text-gray-900">Shopping Cart</h1>
                <button onClick={clearCart} className="text-sm text-blue-600 hover:text-orange-500 hover:underline">
                  Deselect all items
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item._id} className="py-5 flex gap-4">
                    {/* Image */}
                    <Link to={`/products/${item._id}`} className="shrink-0">
                      <div className="w-28 h-28 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
                        <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain p-2" />
                      </div>
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <Link to={`/products/${item._id}`}>
                        <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 text-sm">
                          {item.name}
                        </h3>
                      </Link>
                      {item.brand && <p className="text-xs text-gray-500 mt-0.5">{item.brand}</p>}
                      <p className="text-xs text-green-700 font-medium mt-1">In Stock</p>

                      <div className="flex items-center gap-4 mt-3">
                        {/* Qty */}
                        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold transition-colors text-sm"
                          >−</button>
                          <span className="px-4 py-1 text-sm font-semibold border-x border-gray-300 bg-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold transition-colors text-sm"
                          >+</button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="text-sm text-blue-600 hover:text-orange-500 hover:underline"
                        >
                          Delete
                        </button>
                        <button className="text-sm text-blue-600 hover:text-orange-500 hover:underline hidden sm:block">
                          Save for later
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="shrink-0 text-right">
                      <p className="font-black text-gray-900 text-lg">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-400">${item.price.toFixed(2)} each</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 text-right">
                <p className="text-lg font-bold text-gray-900">
                  Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items):{' '}
                  <span className="font-black">${getTotalPrice().toFixed(2)}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border border-gray-200 p-5 sticky top-24">
              <p className="text-sm text-gray-700 mb-4">
                <span className="text-green-700 font-semibold">✓ Your order qualifies for FREE Delivery.</span>
              </p>
              <p className="text-lg font-bold text-gray-900 mb-4">
                Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items):{' '}
                <span className="font-black">${getTotalPrice().toFixed(2)}</span>
              </p>
              <Link
                to="/checkout"
                className="block w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-2.5 rounded-full text-center transition-colors text-sm mb-2"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/products"
                className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-full text-center transition-colors text-sm"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
