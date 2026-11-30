
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { verifyOTP, resendOTP } from '../services/api'
import { Flame } from 'lucide-react'

export default function VerifyOTP() {
  const location = useLocation()
  const nav = useNavigate()

  const email = location.state?.email || ''

  const [otp, setOtp] = useState('')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [countdown, setCountdown] = useState(60)

  useEffect(() => {
    if (countdown <= 0) return

    const timer = setTimeout(() => {
      setCountdown(prev => Math.max(0, prev - 1))
    }, 1000)

    return () => clearTimeout(timer)
  }, [countdown])

  async function submit(e) {
    e.preventDefault()

    if (loading || resending) return

    if (otp.length !== 6) {
      setError('Please enter the complete 6-digit OTP.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setMsg('')

      await verifyOTP(email, otp)

      setMsg('Email verified successfully! Redirecting to login...')

      setTimeout(() => nav('/login'), 1200)

    } catch (err) {
      setError(err.message || 'OTP verification failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleResend() {
    if (resending || loading || countdown > 0) return

    try {
      setResending(true)
      setError('')
      setMsg('')

      const data = await resendOTP(email)

      setOtp('')
      setCountdown(60)
      setMsg(data.message || 'A new OTP has been sent to your email.')

    } catch (err) {
      setError(err.message || 'Unable to resend OTP.')

      if (err.resendAvailableIn) {
        setCountdown(err.resendAvailableIn)
      }
    } finally {
      setResending(false)
    }
  }

  if (!email) {
    return (
      <main className="container page-space auth-wrap">
        <div className="auth-card">
          <h2>No verification email found</h2>
          <Link to="/login">Go to Login</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="container page-space auth-wrap">
      <div className="auth-card">

        <div className="auth-logo">
          <span className="brand-icon"><Flame /></span>
          <h1>Verify Your Email</h1>
          <p>Enter the 6-digit code sent to {email}</p>
        </div>

        <form onSubmit={submit}>
          <label>
            Verification Code
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength="6"
              required
              value={otp}
              onChange={e => {
                setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                setError('')
              }}
              placeholder="Enter 6-digit OTP"
            />
          </label>

          <button
            type="submit"
            className="primary-btn full-btn"
            disabled={loading || resending}
          >
            {loading ? 'Verifying...' : 'Verify Email'}
          </button>

          {msg && <div className="success-message">{msg}</div>}
          {error && <div className="error-message">{error}</div>}
        </form>

        <div className="otp-resend">
          <p>Didn't receive the code?</p>

          <button
            type="button"
            className="otp-resend-btn"
            onClick={handleResend}
            disabled={loading || resending || countdown > 0}
          >
            {resending
              ? 'Sending...'
              : countdown > 0
                ? `Resend OTP in ${countdown}s`
                : 'Resend OTP'}
          </button>
        </div>

        <p className="auth-switch">
          Already verified? <Link to="/login">Login</Link>
        </p>

      </div>
    </main>
  )
}
