
import { useEffect, useState } from 'react'
import {
  PackageCheck,
  CheckCircle2,
  Circle,
  RefreshCw,
  XCircle
} from 'lucide-react'
import { getOrder } from '../services/api'

const orderStages = [
  { title: 'Order received', description: 'Your order has been received successfully.' },
  { title: 'Preparing', description: 'Your food is being freshly prepared.' },
  { title: 'Ready for Delivery', description: 'Your order is ready for delivery.' },
  { title: 'Out for Delivery', description: 'Your order is on its way to you.' },
  { title: 'Delivered', description: 'Your order has been delivered. Enjoy your meal!' }
]

export default function TrackOrder() {
  const savedOrder = JSON.parse(
    localStorage.getItem('spicybite-last-order') || 'null'
  )

  const [id, setId] = useState(savedOrder?.id || '')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  const fetchOrder = async (orderId, showLoader = true) => {
    try {
      if (showLoader) setLoading(true)
      setError('')

      const order = await getOrder(orderId.trim())
      setResult(order)
    } catch (err) {
      if (showLoader) {
        setResult(null)
        setError(err.message || 'No matching order found.')
      }
    } finally {
      if (showLoader) setLoading(false)
    }
  }

  async function search(e) {
    e.preventDefault()
    if (!id.trim()) return
    await fetchOrder(id, true)
  }

  const refreshOrder = async () => {
    if (!result?.id) return
    setRefreshing(true)
    await fetchOrder(result.id, false)
    setRefreshing(false)
  }

  useEffect(() => {
    if (
      !result?.id ||
      result.status === 'Delivered' ||
      result.status === 'Cancelled'
    ) return

    const interval = setInterval(() => {
      fetchOrder(result.id, false)
    }, 10000)

    return () => clearInterval(interval)
  }, [result?.id, result?.status])

  const currentStatus =
    result?.status === 'Out for delivery'
      ? 'Out for Delivery'
      : result?.status

  const currentStage = orderStages.findIndex(
    stage => stage.title === currentStatus
  )

  return (
    <main className="container page-space narrow">

      <div className={`section-title ${result ? 'track-title-compact' : ''}`}>
        <span className="eyebrow">ORDER STATUS</span>
        <h2>Track your order</h2>
        {!result && (
          <p>Enter your order ID to view its current status.</p>
        )}
      </div>

      <form
        className={`form-card track-form ${result ? 'track-form-compact' : ''}`}
        onSubmit={search}
      >
        <label>
          Order ID
          <input
            value={id}
            onChange={e => setId(e.target.value)}
            placeholder="e.g. SB-123456"
            required
          />
        </label>

        <button className="primary-btn full-btn" disabled={loading}>
          {loading ? 'Searching...' : result ? 'Track Another' : 'Track Order'}
        </button>
      </form>

      {error && (
        <div className="empty-state compact">{error}</div>
      )}

      {result && (
        <div className="tracking-card">

          <div className="tracking-header">
            <div className="tracking-icon">
              <PackageCheck size={25} />
            </div>

            <div>
              <h2>{currentStatus || 'Order received'}</h2>
              <p className="muted">Order #{result.id}</p>
            </div>
          </div>

          {currentStatus === 'Cancelled' ? (
            <div className="tracking-cancelled">
              <XCircle size={25} />
              <div>
                <strong>Order Cancelled</strong>
                <p>Your order has been cancelled.</p>
              </div>
            </div>
          ) : (
            <>
              <div className="tracking-progress">
                <h3>Order Progress</h3>

                {orderStages.map((stage, index) => {
                  const completed = currentStage >= index
                  const active = currentStage === index

                  return (
                    <div
                      className={`tracking-progress-step ${
                        completed ? 'tracking-completed' : ''
                      } ${active ? 'tracking-current' : ''}`}
                      key={stage.title}
                    >
                      <div className="tracking-progress-icon">
                        {completed
                          ? <CheckCircle2 size={21} />
                          : <Circle size={21} />}
                      </div>

                      <div className="tracking-progress-content">
                        <strong>{stage.title}</strong>
                        <p>{stage.description}</p>
                      </div>

                      {active && (
                        <span className="tracking-active-label">
                          Current
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="tracking-refresh">
                <span>
                  <span className="tracking-live-dot"></span>
                  Auto updates every 10 seconds
                </span>

                <button
                  type="button"
                  onClick={refreshOrder}
                  disabled={refreshing}
                >
                  <RefreshCw
                    size={15}
                    className={refreshing ? 'tracking-spinning' : ''}
                  />
                  Refresh
                </button>
              </div>
            </>
          )}

          <div className="tracking-details">
            <div className="tracking-detail">
              <span>Customer</span>
              <strong>{result.customer?.name || 'N/A'}</strong>
            </div>

            <div className="tracking-detail">
              <span>Total</span>
              <strong>Rs. {Number(result.total || 0).toLocaleString()}</strong>
            </div>

            <div className="tracking-detail">
              <span>Order Date</span>
              <strong>{result.date || 'N/A'}</strong>
            </div>
          </div>

        </div>
      )}
    </main>
  )
}
