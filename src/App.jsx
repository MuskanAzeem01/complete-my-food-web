
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import TrackOrder from './pages/TrackOrder'
import Login from './pages/Login'
import VerifyOTP from './pages/VerifyOTP'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import AdminDashboard from './pages/AdminDashboard'

function HomeRedirect() {
  const token = localStorage.getItem('spicybite-token')
  const user = JSON.parse(localStorage.getItem('spicybite-user') || 'null')

  if (token && user?.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  return <Home />
}

function App() {
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')

  return (
    <CartProvider>
      <div className="app-shell">
        {!isAdminPage && <Navbar />}

        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/track" element={<ProtectedRoute><TrackOrder /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="*" element={<HomeRedirect />} />
        </Routes>

        {!isAdminPage && <Footer />}
      </div>
    </CartProvider>
  )
}

export default App
