import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // Increased to 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add session ID
api.interceptors.request.use((config) => {
  const sessionId = localStorage.getItem('sessionId') || generateSessionId();
  localStorage.setItem('sessionId', sessionId);
  config.headers['x-session-id'] = sessionId;
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Generate session ID
function generateSessionId(): string {
  return 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

// Product API
export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id: string) => api.get(`/products/${id}`),
};

// Cart API
export const cartAPI = {
  get: () => api.get('/cart'),
  addItem: (productId: string, quantity: number) => 
    api.post('/cart', { productId, quantity }),
  updateItem: (productId: string, quantity: number) => 
    api.put(`/cart/${productId}`, { quantity }),
  removeItem: (productId: string) => 
    api.delete(`/cart/${productId}`),
  clear: () => api.delete('/cart'),
};

// Checkout API
export const checkoutAPI = {
  process: (
    customer: { name: string; email: string }, 
    cartItems: any[], 
    paymentMethod?: string,
    paymentDetails?: any
  ) => 
    api.post('/checkout', { customer, cartItems, paymentMethod, paymentDetails }),
  getOrders: (email: string) => 
    api.get(`/checkout/orders?email=${encodeURIComponent(email)}`),
  getOrder: (orderId: string) => 
    api.get(`/checkout/orders/${orderId}`),
};

export default api;
