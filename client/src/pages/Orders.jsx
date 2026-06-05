import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { orderService } from '../services/orderService'

const STATUS = {
  pending:   { label: 'Pending',   color: 'bg-yellow-100 text-yellow-800',  icon: '🕐' },
  paid:      { label: 'Paid',      color: 'bg-blue-100 text-blue-800',      icon: '💳' },
  shipped:   { label: 'Shipped',   color: 'bg-purple-100 text-purple-800',  icon: '🚚' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800',    icon: '✅' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700',        icon: '❌' },
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderService.getOrders()
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="bg-gray-100 min-h-screen py-4">
      <div className="max-w-[1400px] mx-auto px-4">
        <h1 className="text-2xl font-black text-gray-900 mb-4">Your Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <p className="text-5xl mb-4">📦</p>
            <h2 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-500 text-sm mb-6">When you place an order, it will appear here.</p>
            <Link to="/products" className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-2.5 rounded-full transition-colors text-sm">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const s = STATUS[order.status] || STATUS.pending
              return (
                <div key={order._id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  {/* Order header */}
                  <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-6 text-xs text-gray-500">
                      <div>
                        <p className="uppercase font-bold tracking-wide mb-0.5">Order Placed</p>
                        <p className="text-gray-800 font-medium">
                          {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                      <div>
                        <p className="uppercase font-bold tracking-wide mb-0.5">Total</p>
                        <p className="text-gray-800 font-medium">${order.total.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="uppercase font-bold tracking-wide mb-0.5">Ship To</p>
                        <p className="text-gray-800 font-medium">
                          {order.shippingAddress?.city || '—'}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 text-right">
                      <p className="uppercase font-bold tracking-wide mb-0.5">Order # {order._id.slice(-8).toUpperCase()}</p>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.color}`}>
                        {s.icon} {s.label}
                      </span>
                    </div>
                  </div>

                  {/* Order body */}
                  <div className="p-5">
                    <div className="flex flex-col sm:flex-row gap-5">
                      {/* Items */}
                      <div className="flex-1 space-y-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                            {item.product?.image && (
                              <div className="w-16 h-16 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center shrink-0">
                                <img src={item.product.image} alt="" className="max-w-full max-h-full object-contain p-1" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-800 line-clamp-1">
                                {item.product?.name || 'Product'}
                              </p>
                              <p className="text-xs text-gray-400">Qty: {item.quantity} · ${item.price.toFixed(2)} each</p>
                            </div>
                            <p className="text-sm font-bold text-gray-900 shrink-0">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2 sm:w-44 shrink-0">
                        {order.status === 'pending' && !order.paymentProof && (
                          <Link
                            to={`/payment/${order._id}`}
                            className="block text-center bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-2 rounded-full text-sm transition-colors"
                          >
                            Pay Now
                          </Link>
                        )}
                        {order.paymentProof && order.status === 'pending' && (
                          <span className="block text-center bg-blue-50 text-blue-700 border border-blue-200 font-semibold py-2 rounded-full text-xs">
                            Payment Submitted
                          </span>
                        )}
                        <Link
                          to="/products"
                          className="block text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 rounded-full text-sm transition-colors"
                        >
                          Buy Again
                        </Link>
                      </div>
                    </div>

                    {/* Shipping address */}
                    {order.shippingAddress?.street && (
                      <p className="text-xs text-gray-400 mt-4 pt-3 border-t border-gray-100">
                        📍 {order.shippingAddress.street}, {order.shippingAddress.city},{' '}
                        {order.shippingAddress.state} {order.shippingAddress.zipCode},{' '}
                        {order.shippingAddress.country}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
