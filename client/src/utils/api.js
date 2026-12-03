const API_BASE = 'http://localhost:5000/api';

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(data.error || 'Something went wrong', response.status);
    }

    return data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError('Network error. Please check your connection.', 0);
  }
}

export const api = {
  // Auth
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (name, email, password) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  getProfile: () => request('/auth/me'),

  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products?${query}`);
  },
  getProduct: (id) => request(`/products/${id}`),
  getFeaturedProducts: () => request('/products/featured'),

  // Categories
  getCategories: () => request('/categories'),

  // Cart
  getCart: () => request('/cart'),
  addToCart: (product_id, quantity = 1) =>
    request('/cart', {
      method: 'POST',
      body: JSON.stringify({ product_id, quantity }),
    }),
  updateCartItem: (id, quantity) =>
    request(`/cart/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    }),
  removeFromCart: (id) =>
    request(`/cart/${id}`, { method: 'DELETE' }),

  // Orders
  placeOrder: (shippingData) =>
    request('/orders', {
      method: 'POST',
      body: JSON.stringify(shippingData),
    }),
  getOrders: () => request('/orders'),
  getOrder: (id) => request(`/orders/${id}`),
};

export default api;
