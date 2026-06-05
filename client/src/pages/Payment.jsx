import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { orderService } from '../services/orderService'

export default function Payment() {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState(null)
  const [txn, setTxn] = useState('')
  const [preview, setPreview] = useState(null)

  const fetchOrder = useCallback(async () => {
    try {
      const orders = await orderService.getOrders()
      setOrder(orders.find((o) => o._id === orderId) || null)
    } catch (err) { console.error(err) }
  }, [orderId])

  useEffect(() => { fetchOrder() }, [fetchOrder])

  const handleFile = (e) => {
    const f = e.target.files[0]
    setFile(f)
    if (f) setPreview(URL.createObjectURL(f))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const fd = new FormData()
      if (file) fd.append('receipt', file)
      fd.append('transactionNumber', txn)
      await orderService.submitPaymentProof(orderId, fd)
      navigate('/orders')
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || err.message))
    } finally {
      setLoading(false)
    }
  }

  if (!order) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="bg-gray-100 min-h-screen py-4">
      <div className="max-w-[900px] mx-auto px-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="text-2xl font-black text-gray-900">
            Tech<span className="text-yellow-500">Zone</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>1 Shipping</span>
            <span>›</span>
            <span className="text-orange-500 font-semibold">2 Payment</span>
            <span>›</span>
            <span>3 Review</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* Payment form */}
          <div className="md:col-span-8 space-y-4">

            {/* Bank details */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-black text-gray-900 mb-4 pb-3 border-b">
                💳 Payment Instructions
              </h2>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-4">
                <h3 className="font-bold text-blue-900 mb-3 text-sm">Bank Transfer Details</h3>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                  {[
                    ['Bank Name',       'TechZone Bank'],
                    ['Account Name',    'TechZone Electronics Inc.'],
                    ['Account Number',  '1234-5678-9012-3456'],
                    ['Routing Number',  '021000021'],
                    ['Amount',          `$${order.total.toFixed(2)}`],
                    ['Reference',       `#${order._id.slice(-8).toUpperCase()}`],
                  ].map(([k, v]) => (
                    <div key={k} className="contents">
                      <span className="text-blue-600 font-semibold">{k}:</span>
                      <span className="text-blue-900 font-medium">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Transfer the exact amount and use your Order ID as the reference. Then upload your receipt below.
              </p>
            </div>

            {/* Upload form */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-black text-gray-900 mb-4 pb-3 border-b">
                📎 Upload Payment Proof
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Receipt / Screenshot *
                  </label>
                  <div
                    className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-yellow-400 transition-colors cursor-pointer"
                    onClick={() => document.getElementById('receipt-input').click()}
                  >
                    {preview ? (
                      <img src={preview} alt="Preview" className="max-h-40 mx-auto rounded-lg object-contain" />
                    ) : (
                      <>
                        <p className="text-3xl mb-2">📷</p>
                        <p className="text-sm text-gray-500">Click to upload receipt image</p>
                        <p className="text-xs text-gray-400 mt-1">PNG, JPG, JPEG up to 5MB</p>
                      </>
                    )}
                    <input
                      id="receipt-input"
                      type="file"
                      accept="image/*"
                      onChange={handleFile}
                      className="hidden"
                      required
                    />
                  </div>
                  {file && <p className="text-xs text-green-700 mt-1 font-medium">✓ {file.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Transaction / Reference Number *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TXN20240524001"
                    value={txn}
                    onChange={(e) => setTxn(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:bg-gray-200 disabled:text-gray-400 text-gray-900 font-bold py-3 rounded-full transition-colors text-sm"
                >
                  {loading ? 'Submitting...' : 'Submit Payment Proof'}
                </button>
              </form>
            </div>
          </div>

          {/* Order summary */}
          <div className="md:col-span-4">
            <div className="bg-white rounded-lg border border-gray-200 p-5 sticky top-24">
              <h2 className="text-base font-black text-gray-900 mb-4 pb-3 border-b">
                Order #{order._id.slice(-8).toUpperCase()}
              </h2>
              <div className="space-y-2 mb-4">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm text-gray-600">
                    <span className="line-clamp-1 flex-1 mr-2">{item.product?.name || 'Product'} ×{item.quantity}</span>
                    <span className="font-medium shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 flex justify-between font-black text-gray-900">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-400 mt-4 text-center">
                🔒 Your payment info is secure
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
