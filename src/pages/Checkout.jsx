
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate, Link } from 'react-router-dom'
import { createOrder } from '../services/api'

export default function Checkout() {
  const { cart, total, clear } = useCart()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'Cash on Delivery'
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const nav = useNavigate()
  const delivery = 150

  async function submit(e) {
    e.preventDefault()

    if (!cart.length || loading) return

    try {
      setLoading(true)
      setError('')

      const order = {
        id: 'SB-' + Math.floor(100000 + Math.random() * 900000),
        customer: form,
        items: cart,
        total: Number(total) + delivery,
        status: 'Order received',
        date: new Date().toLocaleString()
      }

      const savedOrder = await createOrder(order)

      localStorage.setItem(
        'spicybite-last-order',
        JSON.stringify(savedOrder)
      )

      clear()
      nav('/track', { state: { order: savedOrder } })

    } catch (err) {
      setError(err.message || 'Unable to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!cart.length) {
    return (
      <main className="container page-space empty-state">
        <h2>Nothing to checkout</h2>
        <Link to="/menu" className="primary-btn">
          Browse Menu
        </Link>
      </main>
    )
  }

  return (
    <main className="container page-space narrow">
      <h1 className="page-heading">Checkout</h1>

      <form className="form-card" onSubmit={submit}>
        <h2>Delivery details</h2>

        <label>
          Full name
          <input
            required
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />
        </label>

        <label>
          Phone number
          <input
            required
            type="tel"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            placeholder="03XX XXXXXXX"
          />
        </label>

        <label>
          Delivery address
          <textarea
            required
            rows="3"
            value={form.address}
            onChange={e => setForm({ ...form, address: e.target.value })}
            placeholder="House, street, area..."
          />
        </label>

        <label>
          Payment method
          <select
            value={form.payment}
            onChange={e => setForm({ ...form, payment: e.target.value })}
          >
            <option>Cash on Delivery</option>
            <option disabled>Online payment (coming soon)</option>
          </select>
        </label>

        <div className="checkout-total">
          <strong>Total (incl. delivery)</strong>
          <strong>Rs. {(Number(total) + delivery).toLocaleString()}</strong>
        </div>

        {error && <p className="form-note">{error}</p>}

        <button
          className="primary-btn full-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>

        <p className="form-note">
          Payment method: Cash on Delivery. No online payment is collected.
        </p>
      </form>
    </main>
  )
}
