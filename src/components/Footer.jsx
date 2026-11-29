
import { Link } from 'react-router-dom'
import { Flame, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-icon">
              <Flame size={22} />
            </span>
            Spicy<span>Bite</span>
          </Link>

          <p>
            Fresh flavours, fast delivery.
            <br />
            Good food brings people together.
          </p>

          <div className="social">
            <a href="#instagram" aria-label="Instagram">◎</a>
            <a href="#facebook" aria-label="Facebook">f</a>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/menu">Our Menu</Link>
          <Link to="/track">Track Order</Link>
          <Link to="/cart">Your Cart</Link>
        </div>

        <div>
          <h4>Help & Information</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/login">My Account</Link>
        </div>

        <div>
          <h4>Get in touch</h4>
          <p><Phone size={15} /> +92 300 0000000</p>
          <p><Mail size={15} /> hello@spicybite.example</p>
          <p><MapPin size={15} /> Karachi, Pakistan</p>
        </div>

      </div>

      <div className="container footer-bottom">
        © {new Date().getFullYear()} Spicy Bite. Frontend demo.
      </div>
    </footer>
  )
}
