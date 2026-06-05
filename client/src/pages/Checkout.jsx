import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { orderService } from '../services/orderService'

export default function Checkout() {
  const { cart, getTotalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [addr, setAddr] = useState({
    street: '', city: '', state: '', zipCode: '', country: '',
  })

  const set = (k, v) => setAddr((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const order = await orderService.createOrder({
        items: cart.map((i) => ({ product: i._id, quantity: i.quantity, price: i.price })),
        total: getTotalPrice(),
        shippingAddress: addr,
      })
      clearCart()
      navigate(`/payment/${order._id}`)
    } catch (err) {
      alert('Error placing order: ' + (err.response?.data?.message || err.message))
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) { navigate('/cart'); return null }

  const subtotal = getTotalPrice()
  const shipping = subtotal >= 50 ? 0 : 9.99
  const tax      = subtotal * 0.08
  const total    = subtotal + shipping + tax

  return (
    <div className="bg-gray-100 min-h-screen py-4">
      <div className="max-w-[1400px] mx-auto px-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="text-2xl font-black text-gray-900">
            Tech<span className="text-yellow-500">Zone</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="text-orange-500 font-semibold">1 Shipping</span>
            <span>›</span>
            <span>2 Payment</span>
            <span>›</span>
            <span>3 Review</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Shipping form */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-black text-gray-900 mb-5 pb-3 border-b">
                📍 Shipping Address
              </h2>
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Street Address</label>
                  <input
                    type="text" placeholder="123 Main Street, Apt 4B"
                    value={addr.street} onChange={(e) => set('street', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
                    <input
                      type="text" placeholder="New York"
                      value={addr.city} onChange={(e) => set('city', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">State / Province</label>
                    <input
                      type="text" placeholder="NY"
                      value={addr.state} onChange={(e) => set('state', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">ZIP / Postal Code</label>
                    <input
                      type="text" placeholder="10001"
                      value={addr.zipCode} onChange={(e) => set('zipCode', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Country</label>
                    <input
                      type="text" placeholder="United States"
                      value={addr.country} onChange={(e) => set('country', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      required
                    />
                  </div>
                </div>
              </form>
            </div>

            {/* Items preview */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-black text-gray-900 mb-4 pb-3 border-b">
                📦 Order Items ({cart.length})
              </h2>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item._id} className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center shrink-0">
                      <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain p-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-gray-900 text-sm shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg border border-gray-200 p-5 sticky top-24">
              <h2 className="text-lg font-black text-gray-900 mb-4 pb-3 border-b">Order Summary</h2>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)}):</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping:</span>
                  <span className={shipping === 0 ? 'text-green-700 font-semibold' : ''}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated tax:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-black text-gray-900 text-base">
                  <span>Order total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              {shipping === 0 && (
                <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 mb-4">
                  ✓ Your order qualifies for FREE Shipping
                </p>
              )}
              <button
                type="submit"
                form="checkout-form"
                disabled={loading}
                className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:bg-gray-200 disabled:text-gray-400 text-gray-900 font-bold py-3 rounded-full transition-colors text-sm"
              >
                {loading ? 'Placing Order...' : 'Place Your Order'}
              </button>
              <p className="text-xs text-gray-400 text-center mt-3">
                🔒 Secure checkout — your info is protected
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
