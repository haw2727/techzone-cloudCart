import { useState, useEffect, useCallback } from 'react'
import { useProducts } from '../hooks/useProducts'
import { productService } from '../services/productService'
import { userService } from '../services/userService'
import { orderService } from '../services/orderService'
import { getServerUrl } from '../utils/config'

const CATEGORIES = [
  'Smartphones','Laptops','Tablets','Audio','Gaming',
  'Cameras','TVs & Displays','Accessories','Networking','Storage',
]

const EMPTY = {
  name:'', brand:'', model:'', sku:'', description:'',
  price:'', category:'Accessories', stock:'', image:'', warranty:'1 Year', specsRaw:'',
}

const STATUS_COLORS = {
  pending:   'bg-yellow-100 text-yellow-800',
  paid:      'bg-blue-100 text-blue-800',
  shipped:   'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-700',
}

export default function Admin() {
  const { products, refetch } = useProducts()
  const [tab, setTab]               = useState('products')
  const [users, setUsers]           = useState([])
  const [orders, setOrders]         = useState([])
  const [showForm, setShowForm]     = useState(false)
  const [editing, setEditing]       = useState(null)
  const [form, setForm]             = useState(EMPTY)
  const [search, setSearch]         = useState('')
  const [saving, setSaving]         = useState(false)

  /* ── helpers ── */
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const resetForm = () => { setShowForm(false); setEditing(null); setForm(EMPTY) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const specs = {}
      if (form.specsRaw.trim()) {
        form.specsRaw.split(',').forEach(pair => {
          const [k, ...v] = pair.split(':')
          if (k && v.length) specs[k.trim()] = v.join(':').trim()
        })
      }
      const payload = { ...form, specs }
      delete payload.specsRaw
      if (editing) await productService.updateProduct(editing._id, payload)
      else         await productService.createProduct(payload)
      resetForm()
      refetch()
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || err.message))
    } finally { setSaving(false) }
  }

  const handleEdit = (p) => {
    const specs = (p.specs && typeof p.specs === 'object') ? p.specs : {}
    setEditing(p)
    setForm({
      name: p.name, brand: p.brand || '', model: p.model || '', sku: p.sku || '',
      description: p.description, price: p.price, category: p.category,
      stock: p.stock, image: p.image, warranty: p.warranty || '1 Year',
      specsRaw: Object.entries(specs).map(([k,v]) => `${k}: ${v}`).join(', '),
    })
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try { await productService.deleteProduct(id); refetch() }
    catch (err) { alert('Error: ' + err.message) }
  }

  const fetchUsers  = useCallback(async () => {
    try { setUsers(await userService.getUsers()) } catch (e) { console.error(e) }
  }, [])

  const fetchOrders = useCallback(async () => {
    try { setOrders(await orderService.getOrders()) } catch (e) { console.error(e) }
  }, [])

  useEffect(() => {
    if (tab === 'users')  fetchUsers()
    if (tab === 'orders') fetchOrders()
  }, [tab, fetchUsers, fetchOrders])

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.brand && p.brand.toLowerCase().includes(search.toLowerCase()))
  )

  /* ── stats ── */
  const stats = [
    { label: 'Total Products', value: products.length,                          icon: '🖥️' },
    { label: 'Total Orders',   value: orders.length,                            icon: '📦' },
    { label: 'Total Users',    value: users.length,                             icon: '👥' },
    { label: 'Revenue',        value: `$${orders.reduce((s,o) => s + o.total, 0).toFixed(0)}`, icon: '💰' },
  ]

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ── Top admin bar ── */}
      <div className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-lg font-black">Tech<span className="text-yellow-400">Zone</span></span>
          <span className="text-gray-500 text-sm">›</span>
          <span className="text-sm text-gray-300 font-semibold">Admin Dashboard</span>
        </div>
        <span className="text-xs text-gray-400">Seller Central</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 py-5">

        {/* ── Stats row ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <div>
                <p className="text-2xl font-black text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Tabs ── */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="flex border-b border-gray-200">
            {[
              { id: 'products', label: '🖥️ Products' },
              { id: 'orders',   label: '📦 Orders'   },
              { id: 'users',    label: '👥 Users'    },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  tab === t.id
                    ? 'border-orange-500 text-orange-600 bg-orange-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-5">

            {/* ════════════════════════════════
                PRODUCTS TAB
            ════════════════════════════════ */}
            {tab === 'products' && (
              <div>
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row gap-3 mb-5">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                  <button
                    onClick={() => showForm ? resetForm() : setShowForm(true)}
                    className={`px-5 py-2 rounded-lg font-bold text-sm transition-colors ${
                      showForm
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        : 'bg-yellow-400 hover:bg-yellow-300 text-gray-900'
                    }`}
                  >
                    {showForm ? '✕ Cancel' : '+ Add Product'}
                  </button>
                </div>

                {/* Product form */}
                {showForm && (
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-5">
                    <h3 className="font-bold text-gray-900 mb-4 text-base">
                      {editing ? '✏️ Edit Product' : '➕ New Product'}
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                          { k:'name',        label:'Product Name *',  ph:'e.g. iPhone 15 Pro',      req:true  },
                          { k:'brand',       label:'Brand *',         ph:'e.g. Apple',               req:true  },
                          { k:'model',       label:'Model',           ph:'e.g. A3293',               req:false },
                          { k:'sku',         label:'SKU',             ph:'e.g. APL-IP15P-256',       req:false },
                          { k:'warranty',    label:'Warranty',        ph:'e.g. 1 Year',              req:false },
                        ].map(({ k, label, ph, req }) => (
                          <div key={k}>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                            <input
                              type="text" placeholder={ph} value={form[k]}
                              onChange={e => f(k, e.target.value)}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                              required={req}
                            />
                          </div>
                        ))}
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1">Category *</label>
                          <select
                            value={form.category} onChange={e => f('category', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                          >
                            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1">Price ($) *</label>
                          <input
                            type="number" placeholder="0.00" step="0.01" min="0"
                            value={form.price} onChange={e => f('price', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1">Stock *</label>
                          <input
                            type="number" placeholder="0" min="0"
                            value={form.stock} onChange={e => f('stock', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Description *</label>
                        <textarea
                          placeholder="Product description..."
                          value={form.description} onChange={e => f('description', e.target.value)}
                          rows={3}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Image URL *</label>
                        <input
                          type="url" placeholder="https://..."
                          value={form.image} onChange={e => f('image', e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">
                          Specs <span className="text-gray-400 font-normal">(comma-separated key: value — e.g. RAM: 16GB, Storage: 512GB)</span>
                        </label>
                        <input
                          type="text" placeholder="RAM: 16GB, Storage: 512GB, Display: 6.1 inch"
                          value={form.specsRaw} onChange={e => f('specsRaw', e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="submit" disabled={saving}
                          className="bg-yellow-400 hover:bg-yellow-300 disabled:bg-gray-200 text-gray-900 font-bold px-6 py-2 rounded-lg text-sm transition-colors"
                        >
                          {saving ? 'Saving...' : editing ? 'Update Product' : 'Add Product'}
                        </button>
                        <button type="button" onClick={resetForm}
                          className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-6 py-2 rounded-lg text-sm transition-colors">
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Products table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 text-left">
                        <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Product</th>
                        <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Category</th>
                        <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Price</th>
                        <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Stock</th>
                        <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredProducts.map(p => (
                        <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center shrink-0">
                                <img src={p.image} alt={p.name} className="max-w-full max-h-full object-contain p-1" />
                              </div>
                              <div className="min-w-0">
                                <p className="font-semibold text-gray-900 line-clamp-1">{p.name}</p>
                                <p className="text-xs text-gray-400">{p.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 pr-4">
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full font-medium">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-3 pr-4 font-bold text-gray-900">${p.price.toFixed(2)}</td>
                          <td className="py-3 pr-4">
                            <span className={`text-xs font-semibold ${p.stock > 0 ? 'text-green-700' : 'text-red-600'}`}>
                              {p.stock > 0 ? `${p.stock} units` : 'Out of stock'}
                            </span>
                          </td>
                          <td className="py-3">
                            <div className="flex gap-2">
                              <button onClick={() => handleEdit(p)}
                                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold px-3 py-1.5 rounded-lg transition-colors">
                                Edit
                              </button>
                              <button onClick={() => handleDelete(p._id)}
                                className="text-xs bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-3 py-1.5 rounded-lg transition-colors">
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredProducts.length === 0 && (
                    <div className="text-center py-10 text-gray-400 text-sm">No products found</div>
                  )}
                </div>
              </div>
            )}

            {/* ════════════════════════════════
                ORDERS TAB
            ════════════════════════════════ */}
            {tab === 'orders' && (
              <div className="space-y-4">
                {orders.length === 0 && (
                  <div className="text-center py-10 text-gray-400 text-sm">No orders yet</div>
                )}
                {orders.map(order => (
                  <div key={order._id} className="border border-gray-200 rounded-xl overflow-hidden">
                    {/* Order header */}
                    <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-6 text-xs text-gray-500">
                        <div>
                          <p className="font-bold uppercase tracking-wide">Order</p>
                          <p className="text-gray-800 font-mono">#{order._id.slice(-8).toUpperCase()}</p>
                        </div>
                        <div>
                          <p className="font-bold uppercase tracking-wide">Customer</p>
                          <p className="text-gray-800">{order.user?.name} <span className="text-gray-400">({order.user?.email})</span></p>
                        </div>
                        <div>
                          <p className="font-bold uppercase tracking-wide">Date</p>
                          <p className="text-gray-800">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="font-bold uppercase tracking-wide">Total</p>
                          <p className="text-gray-800 font-bold">${order.total.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
                          {order.status}
                        </span>
                        <select
                          value={order.status}
                          onChange={async (e) => {
                            try {
                              await orderService.updateOrderStatus(order._id, e.target.value)
                              fetchOrders()
                            } catch (err) { alert('Error: ' + err.message) }
                          }}
                          className="border border-gray-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white"
                        >
                          {['pending','paid','shipped','delivered','cancelled'].map(s => (
                            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Order body */}
                    <div className="p-5">
                      <div className="space-y-2 mb-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 text-sm">
                            {item.product?.image && (
                              <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded flex items-center justify-center shrink-0">
                                <img src={item.product.image} alt="" className="max-w-full max-h-full object-contain p-0.5" />
                              </div>
                            )}
                            <span className="flex-1 text-gray-700">{item.product?.name || 'Product'} × {item.quantity}</span>
                            <span className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {order.paymentProof && (
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <p className="text-xs font-semibold text-gray-500 mb-2">Payment Proof:</p>
                          <div className="flex items-center gap-3">
                            <img
                              src={`${getServerUrl()}/${order.paymentProof}`}
                              alt="Receipt"
                              className="w-20 h-20 object-cover rounded-lg border border-gray-200 cursor-pointer hover:scale-105 transition-transform"
                              onClick={() => window.open(`${getServerUrl()}/${order.paymentProof}`, '_blank')}
                            />
                            <div className="text-xs text-gray-500">
                              <p>TXN: <span className="font-mono text-gray-800">{order.transactionNumber}</span></p>
                              <p className="text-blue-600 cursor-pointer hover:underline mt-1"
                                onClick={() => window.open(`${getServerUrl()}/${order.paymentProof}`, '_blank')}>
                                View full image ›
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ════════════════════════════════
                USERS TAB
            ════════════════════════════════ */}
            {tab === 'users' && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-left">
                      <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">User</th>
                      <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Role</th>
                      <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Joined</th>
                      <th className="pb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.map(u => (
                      <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600 shrink-0">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{u.name}</p>
                              <p className="text-xs text-gray-400">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            u.isAdmin ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {u.isAdmin ? 'Admin' : 'Customer'}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-gray-500 text-xs">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                        </td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={async () => {
                                try { await userService.toggleAdmin(u._id, !u.isAdmin); fetchUsers() }
                                catch (err) { alert('Error: ' + err.message) }
                              }}
                              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                                u.isAdmin
                                  ? 'bg-yellow-50 hover:bg-yellow-100 text-yellow-700'
                                  : 'bg-green-50 hover:bg-green-100 text-green-700'
                              }`}
                            >
                              {u.isAdmin ? 'Remove Admin' : 'Make Admin'}
                            </button>
                            <button
                              onClick={async () => {
                                if (!window.confirm(`Delete ${u.name}?`)) return
                                try { await userService.deleteUser(u._id); fetchUsers() }
                                catch (err) { alert('Error: ' + err.message) }
                              }}
                              className="text-xs bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {users.length === 0 && (
                  <div className="text-center py-10 text-gray-400 text-sm">No users found</div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
