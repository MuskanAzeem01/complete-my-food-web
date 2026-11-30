
import { Link, NavLink } from 'react-router-dom'
import {
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Flame,
  UserRound,
  ArrowUpRight
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function Navbar() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  const isLoggedIn = !!localStorage.getItem('spicybite-token')

  const nav = [
    ['Home', '/'],
    ['Menu', '/menu'],
    ...(isLoggedIn ? [['Track Order', '/track']] : []),
    ['Contact', '/contact']
  ]

  return (
    <header className="nav-wrap modern-nav">
      <nav className="navbar container">

        {/* Logo */}
        <Link
          to="/"
          className="brand nav-brand"
          onClick={() => setOpen(false)}
        >
          <span className="brand-icon nav-logo-icon">
            <Flame size={22} />
          </span>
          Spicy<span>Bite</span>
        </Link>

        {/* Navigation links */}
        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          {nav.map(([name, path], index) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${index * 70}ms` }}
              className={({ isActive }) =>
                `modern-nav-link ${isActive ? 'nav-active' : ''}`
              }
            >
              {name}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="nav-actions modern-nav-actions">

          {!isLoggedIn && (
            <Link
              className="login-link modern-login"
              to="/login"
              onClick={() => setOpen(false)}
            >
              <UserRound size={17} />
              <span>Login</span>
              <ArrowUpRight size={14} className="login-arrow" />
            </Link>
          )}

          {isLoggedIn && (
            <button
              className="login-link modern-login"
              onClick={() => {
                localStorage.removeItem('spicybite-token')
                localStorage.removeItem('spicybite-user')
                window.location.reload()
              }}
            >
              <UserRound size={17} />
              <span>Logout</span>
            </button>
          )}

          <Link
            className="cart-button modern-cart"
            to="/cart"
            onClick={() => setOpen(false)}
          >
            <ShoppingBag size={18} />
            <span>Cart</span>
            <span className="cart-count">{count}</span>
          </Link>

          {/* Mobile menu button */}
          <button
            className={`mobile-toggle modern-toggle ${open ? 'toggle-open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={21} /> : <MenuIcon size={21} />}
          </button>

        </div>
      </nav>
    </header>
  )
}
