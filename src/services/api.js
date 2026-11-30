
const API_URL = 'https://complete-my-food-web-bkhp.vercel.app/api'

// Admin authorization headers
const getAdminHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('spicybite-token')}`
})

// Register
export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Registration failed')
  }

  return data
}

// Verify OTP
export const verifyOTP = async (email, otp) => {
  const response = await fetch(`${API_URL}/auth/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'OTP verification failed')
  }

  return data
}

// Resend OTP
export const resendOTP = async (email) => {
  const response = await fetch(`${API_URL}/auth/resend-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  })

  const data = await response.json()

  if (!response.ok) {
    const error = new Error(data.message || 'Failed to resend OTP')
    error.resendAvailableIn = data.resendAvailableIn
    throw error
  }

  return data
}

// Login
export const loginUser = async (credentials) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data
}

// Get all foods
export const getFoods = async () => {
  try {
    const response = await fetch(`${API_URL}/foods`)

    if (!response.ok) {
      throw new Error('Failed to fetch foods')
    }

    return await response.json()
  } catch (error) {
    console.error('Get Foods Error:', error)
    throw error
  }
}

// Admin: Add new food
export const addFood = async (foodData) => {
  const response = await fetch(`${API_URL}/foods`, {
    method: 'POST',
    headers: getAdminHeaders(),
    body: JSON.stringify(foodData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to add food')
  }

  return data
}

// Admin: Update food
export const updateFood = async (id, foodData) => {
  const response = await fetch(`${API_URL}/foods/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: getAdminHeaders(),
    body: JSON.stringify(foodData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update food')
  }

  return data
}

// Admin: Delete food
export const deleteFood = async (id) => {
  const response = await fetch(`${API_URL}/foods/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: getAdminHeaders()
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to delete food')
  }

  return data
}

// Create new order
export const createOrder = async (orderData) => {
  try {
    const token = localStorage.getItem('spicybite-token')

    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to place order')
    }

    return data
  } catch (error) {
    console.error('Create Order Error:', error)
    throw error
  }
}

// Get order by ID
export const getOrder = async (id) => {
  try {
    const token = localStorage.getItem('spicybite-token')

    const response = await fetch(
      `${API_URL}/orders/${encodeURIComponent(id)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Order not found')
    }

    return data
  } catch (error) {
    console.error('Get Order Error:', error)
    throw error
  }
}

// Admin: Get dashboard statistics
export const getDashboardStats = async () => {
  const response = await fetch(`${API_URL}/admin/stats`, {
    headers: getAdminHeaders()
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch dashboard statistics')
  }

  return data
}

// Admin: Get all users
export const getAllUsers = async () => {
  const response = await fetch(`${API_URL}/auth/users`, {
    headers: getAdminHeaders()
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch users')
  }

  return data
}

// Admin: Get all orders
export const getAllOrders = async () => {
  const response = await fetch(`${API_URL}/orders/admin/all`, {
    headers: getAdminHeaders()
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch orders')
  }

  return data
}

// Admin: Update order status
export const updateOrderStatus = async (id, status) => {
  const response = await fetch(
    `${API_URL}/orders/admin/${encodeURIComponent(id)}/status`,
    {
      method: 'PUT',
      headers: getAdminHeaders(),
      body: JSON.stringify({ status })
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update order status')
  }

  return data
}
