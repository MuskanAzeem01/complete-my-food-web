import {Routes,Route} from 'react-router-dom'
import {CartProvider} from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import TrackOrder from './pages/TrackOrder'
import Login from './pages/Login'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
function App(){return <CartProvider><div className="app-shell"><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/track" element={<TrackOrder/>}/><Route path="/login" element={<Login/>}/><Route path="/contact" element={<Contact/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></div></CartProvider>}
export default App