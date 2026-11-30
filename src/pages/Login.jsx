
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Flame } from 'lucide-react'
import { registerUser, loginUser } from '../services/api'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })

  const nav = useNavigate()
  const location = useLocation()

  const redirectTo = location.state?.from

  async function submit(e) {
    e.preventDefault()

    if (loading) return

    try {
      setLoading(true)
      setMsg('')
      setError('')

      if (mode === 'signup') {
        const data = await registerUser(form)

        setMsg(data.message)

        nav('/verify-otp', {
          state: { email: form.email.trim().toLowerCase() }
        })

      } else {
        const data = await loginUser({
          email: form.email,
          password: form.password
        })

        localStorage.setItem('spicybite-token', data.token)
        localStorage.setItem('spicybite-user', JSON.stringify(data.user))

        setMsg('Login successful!')

        if (data.user.role === 'admin') {
          nav('/admin', { replace: true })
        } else {
          nav(redirectTo || '/', { replace: true })
        }
      }

    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container page-space auth-wrap">
      <div className="auth-card">

        <div className="auth-logo">
          <span className="brand-icon"><Flame /></span>
          <h1>Welcome to Spicy Bite</h1>
          <p>Sign in to make ordering a little easier.</p>
        </div>

        <div className="auth-tabs">
          <button
            className={mode === 'login' ? 'tab-active' : ''}
            onClick={() => {
              setMode('login')
              setMsg('')
              setError('')
            }}
          >
            Login
          </button>

          <button
            className={mode === 'signup' ? 'tab-active' : ''}
            onClick={() => {
              setMode('signup')
              setMsg('')
              setError('')
            }}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={submit}>

          {mode === 'signup' && (
            <label>
              Full name
              <input
                required
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                placeholder="Your full name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              required
              minLength="6"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              placeholder="At least 6 characters"
            />
          </label>

          <button className="primary-btn full-btn" disabled={loading}>
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login'
                : 'Create account'}
          </button>

          {msg && <div className="success-message">{msg}</div>}
          {error && <div className="error-message">{error}</div>}

        </form>

        <p className="auth-switch">
          {mode === 'login'
            ? "Don't have an account? "
            : 'Already have an account? '}

          <button
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login')
              setMsg('')
              setError('')
            }}
          >
            {mode === 'login' ? 'Sign up' : 'Login'}
          </button>
        </p>

      </div>
    </main>
  )
}
