import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm]   = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirm) { setError('Passwords do not match'); return }
    try {
      setError(''); setLoading(true)
      await register(name, email, password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center py-8 px-4">
      {/* Logo */}
      <Link to="/" className="text-3xl font-black text-gray-900 mb-6">
        Tech<span className="text-yellow-500">Zone</span>
      </Link>

      <div className="bg-white rounded-lg border border-gray-300 p-6 w-full max-w-sm">
        <h1 className="text-xl font-bold text-gray-900 mb-1">Create account</h1>
        <p className="text-sm text-gray-500 mb-5">Shop smarter with a TechZone account</p>

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Your name</label>
            <input
              type="text" placeholder="First and last name"
              value={name} onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input
              type="password" placeholder="At least 6 characters"
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required minLength={6}
            />
            <p className="text-xs text-gray-400 mt-1">Passwords must be at least 6 characters.</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Re-enter password</label>
            <input
              type="password" placeholder="Re-enter password"
              value={confirm} onChange={(e) => setConfirm(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>
          <button
            type="submit" disabled={loading}
            className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:bg-gray-200 disabled:text-gray-400 text-gray-900 font-bold py-2.5 rounded-lg transition-colors text-sm"
          >
            {loading ? 'Creating account...' : 'Create your TechZone account'}
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4 leading-relaxed">
          By creating an account, you agree to TechZone's{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">Conditions of Use</span> and{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">Privacy Notice</span>.
        </p>
      </div>

      <p className="text-sm text-gray-600 mt-5">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 hover:text-orange-500 hover:underline font-semibold">
          Sign in ›
        </Link>
      </p>
    </div>
  )
}
