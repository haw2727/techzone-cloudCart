import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError(''); setLoading(true)
      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Sign-in failed. Check your credentials.')
    } finally { setLoading(false) }
  }

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center py-8 px-4">
      {/* Logo */}
      <Link to="/" className="text-3xl font-black text-gray-900 mb-6">
        Tech<span className="text-yellow-500">Zone</span>
      </Link>

      <div className="bg-white rounded-lg border border-gray-300 p-6 w-full max-w-sm">
        <h1 className="text-xl font-bold text-gray-900 mb-5">Sign in</h1>

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input
              type="password" placeholder="••••••••"
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              required
            />
          </div>
          <button
            type="submit" disabled={loading}
            className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:bg-gray-200 disabled:text-gray-400 text-gray-900 font-bold py-2.5 rounded-lg transition-colors text-sm"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4 leading-relaxed">
          By signing in, you agree to TechZone's{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">Conditions of Use</span> and{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">Privacy Notice</span>.
        </p>
      </div>

      <div className="flex items-center gap-3 w-full max-w-sm my-4">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-xs text-gray-500 font-medium">New to TechZone?</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      <div className="w-full max-w-sm">
        <Link
          to="/register"
          className="block w-full bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-800 font-semibold py-2.5 rounded-lg text-center transition-colors text-sm"
        >
          Create your TechZone account
        </Link>
      </div>
    </div>
  )
}
