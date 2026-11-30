
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, remove, changeQty, total } = useCart()
  const nav = useNavigate()
  const delivery = cart.length ? 150 : 0

  return (
    <main className="container page-space">
      <h1 className="page-heading">Your Cart</h1>

      {!cart.length ? (
        <div className="empty-state">
          <ShoppingBag size={44} />
          <h2>Your cart is empty</h2>
          <p>Add something delicious to get started.</p>
          <Link className="primary-btn" to="/menu">
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <strong>Rs. {Number(item.price).toLocaleString()}</strong>

                  <div className="qty-control">
                    <button
                      onClick={() => changeQty(item.id, item.qty - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => changeQty(item.id, item.qty + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => remove(item.id)}
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <aside className="summary-card">
            <h2>Order Summary</h2>

            <div className="summary-line">
              <span>Subtotal</span>
              <span>Rs. {Number(total).toLocaleString()}</span>
            </div>

            <div className="summary-line">
              <span>Delivery fee</span>
              <span>Rs. {delivery}</span>
            </div>

            <div className="summary-line total-line">
              <strong>Total</strong>
              <strong>
                Rs. {(Number(total) + delivery).toLocaleString()}
              </strong>
            </div>

            <button
              className="primary-btn full-btn"
              onClick={() => nav('/checkout')}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>

            <Link to="/menu" className="text-link">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  )
}
