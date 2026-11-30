import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  DollarSign,
  RefreshCw,
  LogOut,
  Menu,
  X,
  Flame,
  Plus,
  Pencil,
  Trash2,
  Search,
  Save,
  PackagePlus
} from 'lucide-react'

import {
  getDashboardStats,
  getFoods,
  addFood,
  updateFood,
  deleteFood,
  getAllOrders,
  updateOrderStatus,
  getAllUsers
} from '../services/api'

const emptyForm = {
  name: '',
  category: '',
  price: '',
  description: '',
  image: '',
  badge: '',
  isAvailable: true
}

const orderStatuses = [
  'Order received',
  'Preparing',
  'Ready for Delivery',
  'Out for Delivery',
  'Delivered',
  'Cancelled'
]

const adminSections = ['Dashboard', 'Products', 'Orders', 'Users']

const normalizeStatus = (status) => {
  if (status === 'Out for delivery') return 'Out for Delivery'
  return orderStatuses.includes(status) ? status : 'Order received'
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalFoods: 0,
    totalRevenue: 0
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [activeSection, setActiveSection] = useState(() => {
    const savedSection = localStorage.getItem('spicybite-admin-section')

    return adminSections.includes(savedSection)
      ? savedSection
      : 'Dashboard'
  })

  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Products states
  const [foods, setFoods] = useState([])
  const [productsLoading, setProductsLoading] = useState(false)
  const [productsError, setProductsError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [productMessage, setProductMessage] = useState('')

  // Orders states
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [ordersError, setOrdersError] = useState('')
  const [ordersMessage, setOrdersMessage] = useState('')
  const [updatingOrderId, setUpdatingOrderId] = useState(null)
  const [orderSearch, setOrderSearch] = useState('')

  // Users states
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [usersError, setUsersError] = useState('')
  const [userSearch, setUserSearch] = useState('')

  const fetchStats = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getDashboardStats()
      setStats(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchProducts = async () => {
    try {
      setProductsLoading(true)
      setProductsError('')

      const data = await getFoods()
      setFoods(data)
    } catch (err) {
      setProductsError(err.message)
    } finally {
      setProductsLoading(false)
    }
  }

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true)
      setOrdersError('')

      const data = await getAllOrders()
      setOrders(data)
    } catch (err) {
      setOrdersError(err.message)
    } finally {
      setOrdersLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      setUsersLoading(true)
      setUsersError('')

      const data = await getAllUsers()
      setUsers(data)
    } catch (err) {
      setUsersError(err.message)
    } finally {
      setUsersLoading(false)
    }
  }

  // Fetch dashboard stats
  useEffect(() => {
    fetchStats()
  }, [])

  // Save selected admin section for refresh persistence
  useEffect(() => {
    localStorage.setItem('spicybite-admin-section', activeSection)
  }, [activeSection])

  // Fetch data for the selected section
  useEffect(() => {
    if (activeSection === 'Products') {
      fetchProducts()
    }

    if (activeSection === 'Orders') {
      fetchOrders()
    }

    if (activeSection === 'Users') {
      fetchUsers()
    }
  }, [activeSection])

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Products', icon: UtensilsCrossed },
    { name: 'Orders', icon: ShoppingBag },
    { name: 'Users', icon: Users }
  ]

  const cards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingBag
    },
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users
    },
    {
      title: 'Total Products',
      value: stats.totalFoods,
      icon: UtensilsCrossed
    },
    {
      title: 'Total Revenue',
      value: `Rs. ${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign
    }
  ]

  const handleLogout = () => {
    localStorage.removeItem('spicybite-token')
    localStorage.removeItem('spicybite-user')
    localStorage.removeItem('spicybite-admin-section')

    window.location.href = '/login'
  }

  const selectSection = (section) => {
    setActiveSection(section)
    setSidebarOpen(false)
    setProductMessage('')
    setOrdersMessage('')
  }

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const openAddForm = () => {
    setEditingId(null)
    setFormData(emptyForm)
    setProductMessage('')
    setProductsError('')
    setShowForm(true)
  }

  const openEditForm = (food) => {
    setEditingId(food._id)

    setFormData({
      name: food.name || '',
      category: food.category || '',
      price: food.price ?? '',
      description: food.description || '',
      image: food.image || '',
      badge: food.badge || '',
      isAvailable: food.isAvailable !== false
    })

    setProductMessage('')
    setProductsError('')
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData(emptyForm)
  }

  const handleProductSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)
      setProductsError('')
      setProductMessage('')

      const foodData = {
        name: formData.name.trim(),
        category: formData.category.trim(),
        price: Number(formData.price),
        description: formData.description.trim(),
        image: formData.image.trim(),
        badge: formData.badge.trim(),
        isAvailable: formData.isAvailable
      }

      if (editingId) {
        await updateFood(editingId, foodData)
        setProductMessage('Product updated successfully!')
      } else {
        await addFood(foodData)
        setProductMessage('Product added successfully!')
      }

      closeForm()
      await fetchProducts()
      await fetchStats()
    } catch (err) {
      setProductsError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteProduct = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmed) return

    try {
      setProductsError('')
      setProductMessage('')

      await deleteFood(id)

      setProductMessage('Product deleted successfully!')
      await fetchProducts()
      await fetchStats()
    } catch (err) {
      setProductsError(err.message)
    }
  }

  const handleAvailability = async (food) => {
    try {
      setProductsError('')
      setProductMessage('')

      await updateFood(food._id, {
        isAvailable: food.isAvailable === false
      })

      setProductMessage('Product availability updated!')
      await fetchProducts()
    } catch (err) {
      setProductsError(err.message)
    }
  }

  const handleOrderStatus = async (orderId, status) => {
    try {
      setUpdatingOrderId(orderId)
      setOrdersError('')
      setOrdersMessage('')

      await updateOrderStatus(orderId, status)

      setOrdersMessage(`Order ${orderId} status updated successfully!`)
      await fetchOrders()
      await fetchStats()
    } catch (err) {
      setOrdersError(err.message)
    } finally {
      setUpdatingOrderId(null)
    }
  }

  const filteredFoods = foods.filter((food) => {
    const search = searchTerm.toLowerCase()

    return (
      food.name.toLowerCase().includes(search) ||
      food.category.toLowerCase().includes(search)
    )
  })

  const filteredOrders = orders.filter((order) => {
    const search = orderSearch.toLowerCase()

    return (
      String(order.id || '').toLowerCase().includes(search) ||
      String(order.customer?.name || '').toLowerCase().includes(search) ||
      String(order.customer?.phone || '').toLowerCase().includes(search)
    )
  })

  const filteredUsers = users.filter((user) => {
    const search = userSearch.toLowerCase()

    return (
      String(user.name || '').toLowerCase().includes(search) ||
      String(user.email || '').toLowerCase().includes(search)
    )
  })

  return (
    <div className="admin-layout">

      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar-open' : ''}`}>

        <div className="admin-brand">
          <span className="admin-brand-icon">
            <Flame size={25} />
          </span>

          <span>Spicy<span>Bite</span></span>

          <button
            className="admin-close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="admin-sidebar-label">MAIN MENU</div>

        <nav className="admin-nav">
          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                className={`admin-nav-link ${
                  activeSection === item.name ? 'admin-nav-active' : ''
                }`}
                onClick={() => selectSection(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <button className="admin-logout" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      <main className="admin-main">

        <header className="admin-topbar">
          <button
            className="admin-menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={23} />
          </button>

          <div>
            <p className="admin-topbar-label">SPICY BITE / ADMIN</p>
            <h2>{activeSection}</h2>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-status-dot"></span>
            <span>Administrator</span>
          </div>
        </header>

        <section className="admin-content">

          {activeSection === 'Dashboard' && (
            <>
              <div className="admin-welcome">
                <div>
                  <p className="admin-eyebrow">OVERVIEW</p>
                  <h1>Dashboard</h1>
                  <p>Welcome back! Here's what's happening with your store.</p>
                </div>

                <button
                  className="admin-refresh-btn"
                  onClick={fetchStats}
                  disabled={loading}
                >
                  <RefreshCw size={17} />
                  Refresh
                </button>
              </div>

              {error && <p className="form-error">{error}</p>}

              {loading ? (
                <p className="admin-loading">Loading dashboard...</p>
              ) : (
                <div className="admin-stats-grid">
                  {cards.map((card) => {
                    const Icon = card.icon

                    return (
                      <div className="admin-stat-card" key={card.title}>
                        <div className="admin-stat-top">
                          <div className="admin-stat-icon">
                            <Icon size={23} />
                          </div>
                        </div>

                        <p>{card.title}</p>
                        <h2>{card.value}</h2>
                      </div>
                    )
                  })}
                </div>
              )}

              <div className="admin-welcome-card">
                <div>
                  <h2>Manage Your Restaurant</h2>
                  <p>
                    Use the sidebar to manage products, orders and customers
                    from one place.
                  </p>
                </div>

                <Flame size={55} />
              </div>
            </>
          )}

          {activeSection === 'Products' && (
            <div className="admin-products">

              <div className="admin-products-heading">
                <div>
                  <p className="admin-eyebrow">INVENTORY</p>
                  <h1>Product Management</h1>
                  <p>Manage your restaurant food items.</p>
                </div>

                <button
                  className="admin-add-product-btn"
                  onClick={openAddForm}
                >
                  <Plus size={18} />
                  Add Product
                </button>
              </div>

              {productMessage && (
                <p className="admin-product-success">{productMessage}</p>
              )}

              {productsError && (
                <p className="form-error">{productsError}</p>
              )}

              {showForm && (
                <form
                  className="admin-product-form"
                  onSubmit={handleProductSubmit}
                >
                  <div className="admin-product-form-heading">
                    <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>

                    <button
                      type="button"
                      onClick={closeForm}
                      className="admin-product-close"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="admin-product-form-grid">

                    <label>
                      Product Name
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="e.g. Zinger Burger"
                        required
                      />
                    </label>

                    <label>
                      Category
                      <input
                        name="category"
                        value={formData.category}
                        onChange={handleFormChange}
                        placeholder="e.g. Burgers"
                        required
                      />
                    </label>

                    <label>
                      Price (Rs.)
                      <input
                        name="price"
                        type="number"
                        min="1"
                        value={formData.price}
                        onChange={handleFormChange}
                        placeholder="e.g. 650"
                        required
                      />
                    </label>

                    <label>
                      Badge (Optional)
                      <input
                        name="badge"
                        value={formData.badge}
                        onChange={handleFormChange}
                        placeholder="e.g. Bestseller"
                      />
                    </label>

                    <label className="admin-product-full">
                      Image URL
                      <input
                        name="image"
                        type="url"
                        value={formData.image}
                        onChange={handleFormChange}
                        placeholder="https://example.com/image.jpg"
                        required
                      />
                    </label>

                    <label className="admin-product-full">
                      Description
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleFormChange}
                        placeholder="Describe this food item..."
                        rows="3"
                        required
                      />
                    </label>

                    <label className="admin-product-availability">
                      <input
                        type="checkbox"
                        name="isAvailable"
                        checked={formData.isAvailable}
                        onChange={handleFormChange}
                      />
                      Available for customers
                    </label>

                  </div>

                  <div className="admin-product-form-actions">
                    <button
                      type="button"
                      className="admin-product-cancel"
                      onClick={closeForm}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="admin-add-product-btn"
                      disabled={saving}
                    >
                      <Save size={17} />
                      {saving
                        ? 'Saving...'
                        : editingId
                          ? 'Update Product'
                          : 'Save Product'}
                    </button>
                  </div>
                </form>
              )}

              <div className="admin-products-toolbar">
                <div className="admin-products-count">
                  <strong>{foods.length}</strong> Products
                </div>

                <div className="admin-product-search">
                  <Search size={18} />

                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <button
                  className="admin-refresh-btn"
                  onClick={fetchProducts}
                  disabled={productsLoading}
                >
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>

              {productsLoading ? (
                <p className="admin-loading">Loading products...</p>
              ) : filteredFoods.length === 0 ? (
                <div className="admin-section-placeholder">
                  <PackagePlus size={35} />
                  <h2>No Products Found</h2>
                  <p>
                    {searchTerm
                      ? 'Try another search term.'
                      : 'Add your first product to get started.'}
                  </p>
                </div>
              ) : (
                <div className="admin-products-grid">
                  {filteredFoods.map((food) => (
                    <div className="admin-product-card" key={food._id}>

                      <div className="admin-product-image">
                        <img
                          src={food.image}
                          alt={food.name}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />

                        {food.badge && (
                          <span className="admin-product-badge">
                            {food.badge}
                          </span>
                        )}
                      </div>

                      <div className="admin-product-details">
                        <div className="admin-product-title-row">
                          <h3>{food.name}</h3>
                          <strong>Rs. {food.price.toLocaleString()}</strong>
                        </div>

                        <p className="admin-product-category">
                          {food.category}
                        </p>

                        <p className="admin-product-description">
                          {food.description}
                        </p>

                        <div className="admin-product-card-bottom">
                          <button
                            className={`admin-availability-btn ${
                              food.isAvailable === false
                                ? 'admin-unavailable'
                                : ''
                            }`}
                            onClick={() => handleAvailability(food)}
                          >
                            {food.isAvailable === false
                              ? 'Unavailable'
                              : 'Available'}
                          </button>

                          <div className="admin-product-actions">
                            <button
                              onClick={() => openEditForm(food)}
                              aria-label="Edit product"
                              title="Edit product"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              onClick={() => handleDeleteProduct(food._id)}
                              aria-label="Delete product"
                              title="Delete product"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {activeSection === 'Orders' && (
            <div className="admin-orders">

              <div className="admin-orders-heading">
                <div>
                  <p className="admin-eyebrow">ORDER MANAGEMENT</p>
                  <h1>All Orders</h1>
                  <p>View customer orders and manage their progress.</p>
                </div>

                <button
                  className="admin-refresh-btn"
                  onClick={fetchOrders}
                  disabled={ordersLoading}
                >
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>

              {ordersMessage && (
                <p className="admin-product-success">{ordersMessage}</p>
              )}

              {ordersError && (
                <p className="form-error">{ordersError}</p>
              )}

              <div className="admin-orders-toolbar">
                <div className="admin-products-count">
                  <strong>{orders.length}</strong> Orders
                </div>

                <div className="admin-product-search">
                  <Search size={18} />

                  <input
                    type="text"
                    placeholder="Search by order ID, name or phone..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                </div>
              </div>

              {ordersLoading ? (
                <p className="admin-loading">Loading orders...</p>
              ) : filteredOrders.length === 0 ? (
                <div className="admin-section-placeholder">
                  <ShoppingBag size={35} />
                  <h2>No Orders Found</h2>
                  <p>
                    {orderSearch
                      ? 'Try another search term.'
                      : 'Customer orders will appear here.'}
                  </p>
                </div>
              ) : (
                <div className="admin-orders-list">
                  {filteredOrders.map((order) => (
                    <div className="admin-order-card" key={order._id}>

                      <div className="admin-order-top">
                        <div>
                          <span className="admin-order-label">ORDER ID</span>
                          <h3>#{order.id}</h3>
                        </div>

                        <span className={`admin-order-status ${
                          normalizeStatus(order.status) === 'Delivered'
                            ? 'status-delivered'
                            : normalizeStatus(order.status) === 'Cancelled'
                              ? 'status-cancelled'
                              : 'status-active'
                        }`}>
                          {normalizeStatus(order.status)}
                        </span>
                      </div>

                      <div className="admin-order-info">
                        <div>
                          <span>Customer</span>
                          <strong>{order.customer?.name || 'N/A'}</strong>
                        </div>

                        <div>
                          <span>Phone</span>
                          <strong>{order.customer?.phone || 'N/A'}</strong>
                        </div>

                        <div>
                          <span>Payment</span>
                          <strong>{order.customer?.payment || 'N/A'}</strong>
                        </div>

                        <div>
                          <span>Total</span>
                          <strong>
                            Rs. {(order.total || 0).toLocaleString()}
                          </strong>
                        </div>
                      </div>

                      <div className="admin-order-address">
                        <span>Delivery Address</span>
                        <p>{order.customer?.address || 'N/A'}</p>
                      </div>

                      <div className="admin-order-items">
                        <span>Ordered Items</span>

                        {order.items?.map((item, index) => (
                          <div
                            className="admin-order-item"
                            key={`${item.id || item.name}-${index}`}
                          >
                            <span>{item.name || 'Food item'}</span>
                            <span>
                              x{item.quantity || item.qty || 1}
                            </span>
                            <strong>
                              Rs. {(
                                (item.price || 0) *
                                (item.quantity || item.qty || 1)
                              ).toLocaleString()}
                            </strong>
                          </div>
                        ))}
                      </div>

                      <div className="admin-order-bottom">
                        <div className="admin-order-date">
                          {order.date || 'Date unavailable'}
                        </div>

                        <label className="admin-order-status-control">
                          Update Status

                          <select
                            value={normalizeStatus(order.status)}
                            onChange={(e) =>
                              handleOrderStatus(order.id, e.target.value)
                            }
                            disabled={updatingOrderId === order.id}
                          >
                            {orderStatuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </label>

                        {updatingOrderId === order.id && (
                          <span className="admin-order-updating">
                            Updating...
                          </span>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {activeSection === 'Users' && (
            <div className="admin-users">

              <div className="admin-orders-heading">
                <div>
                  <p className="admin-eyebrow">CUSTOMER MANAGEMENT</p>
                  <h1>Registered Customers</h1>
                  <p>View registered customer accounts.</p>
                </div>

                <button
                  className="admin-refresh-btn"
                  onClick={fetchUsers}
                  disabled={usersLoading}
                >
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>

              {usersError && (
                <p className="form-error">{usersError}</p>
              )}

              <div className="admin-orders-toolbar">
                <div className="admin-products-count">
                  <strong>{users.length}</strong> Users
                </div>

                <div className="admin-product-search">
                  <Search size={18} />

                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                  />
                </div>
              </div>

              {usersLoading ? (
                <p className="admin-loading">Loading customers...</p>
              ) : filteredUsers.length === 0 ? (
                <div className="admin-section-placeholder">
                  <Users size={35} />
                  <h2>No Customers Found</h2>
                  <p>
                    {userSearch
                      ? 'Try another search term.'
                      : 'Registered customers will appear here.'}
                  </p>
                </div>
              ) : (
                <div className="admin-users-list">
                  {filteredUsers.map((user) => (
                    <div className="admin-user-card" key={user._id}>

                      <div className="admin-user-avatar">
                        {(user.name || 'U').charAt(0).toUpperCase()}
                      </div>

                      <div className="admin-user-details">
                        <h3>{user.name}</h3>
                        <p>{user.email}</p>

                        <span>
                          Joined:{' '}
                          {user.createdAt
                            ? new Date(user.createdAt).toLocaleDateString()
                            : 'N/A'}
                        </span>
                      </div>

                      <div className="admin-user-badges">
                        <span className="admin-user-role">
                          {user.role}
                        </span>

                        <span className={
                          user.isEmailVerified
                            ? 'admin-user-verified'
                            : 'admin-user-unverified'
                        }>
                          {user.isEmailVerified ? 'Verified' : 'Unverified'}
                        </span>
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

        </section>
      </main>
    </div>
  )
}