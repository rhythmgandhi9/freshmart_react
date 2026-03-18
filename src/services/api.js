const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Helper function to create headers
const getHeaders = (includeAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
};

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: getHeaders(options.includeAuth !== false),
    ...options,
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  signup: (userData) => apiRequest('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(userData),
    includeAuth: false
  }),

  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
    includeAuth: false
  }),

  getProfile: () => apiRequest('/auth/profile'),

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

// Products API
export const productsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/products?${queryString}`, { includeAuth: false });
  },

  getById: (id) => apiRequest(`/products/${id}`, { includeAuth: false }),

  create: (productData) => apiRequest('/products', {
    method: 'POST',
    body: JSON.stringify(productData)
  }),

  update: (id, productData) => apiRequest(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productData)
  }),

  delete: (id) => apiRequest(`/products/${id}`, {
    method: 'DELETE'
  })
};

// Cart API
export const cartAPI = {
  getCart: () => apiRequest('/cart'),

  addToCart: (productId, quantity = 1) => apiRequest('/cart/add', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity })
  }),

  updateQuantity: (productId, quantity) => apiRequest('/cart/update', {
    method: 'PUT',
    body: JSON.stringify({ productId, quantity })
  }),

  removeFromCart: (productId) => apiRequest(`/cart/remove/${productId}`, {
    method: 'DELETE'
  }),

  clearCart: () => apiRequest('/cart/clear', {
    method: 'DELETE'
  })
};

// Orders API
export const ordersAPI = {
  createOrder: (orderData) => apiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData)
  }),

  getOrders: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/orders?${queryString}`);
  },

  getOrderById: (id) => apiRequest(`/orders/${id}`),

  cancelOrder: (id) => apiRequest(`/orders/${id}/cancel`, {
    method: 'PUT'
  })
};

// Health check
export const healthAPI = {
  check: () => apiRequest('/health', { includeAuth: false })
};
