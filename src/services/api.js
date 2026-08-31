import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token to every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('shopsphere_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Interceptor for 401 response handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const isAuthEndpoint = error.config.url.includes('/auth/login') || error.config.url.includes('/auth/register');
      if (!isAuthEndpoint) {
        localStorage.removeItem('shopsphere_token');
        localStorage.removeItem('shopsphere_user');
      }
    }
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  getCurrentUser: () => API.get('/auth/me'),
};

// Product Services
export const productService = {
  getProducts: (params) => API.get('/products', { params }),
  getFeaturedProducts: () => API.get('/products/featured'),
  getProductById: (id) => API.get(`/products/${id}`),
  createProduct: (data) => API.post('/products', data),
  updateProduct: (id, data) => API.put(`/products/${id}`, data),
  deleteProduct: (id) => API.delete(`/products/${id}`),
};

// Category Services
export const categoryService = {
  getCategories: () => API.get('/categories'),
  getCategoryById: (id) => API.get(`/categories/${id}`),
  createCategory: (data) => API.post('/categories', data),
  updateCategory: (id, data) => API.put(`/categories/${id}`, data),
  deleteCategory: (id) => API.delete(`/categories/${id}`),
};

// Cart Services
export const cartService = {
  getCart: () => API.get('/cart'),
  addToCart: (productId, quantity = 1) => API.post('/cart/items', { productId, quantity }),
  updateCartItem: (itemId, quantity) => API.put(`/cart/items/${itemId}?quantity=${quantity}`),
  removeCartItem: (itemId) => API.delete(`/cart/items/${itemId}`),
};

// Wishlist Services
export const wishlistService = {
  getWishlist: () => API.get('/wishlist'),
  addToWishlist: (productId) => API.post(`/wishlist?productId=${productId}`),
  removeFromWishlist: (productId) => API.delete(`/wishlist/${productId}`),
};

// Address Services
export const addressService = {
  getAddresses: () => API.get('/addresses'),
  addAddress: (data) => API.post('/addresses', data),
  updateAddress: (id, data) => API.put(`/addresses/${id}`, data),
  setDefaultAddress: (id) => API.put(`/addresses/${id}/default`),
  deleteAddress: (id) => API.delete(`/addresses/${id}`),
};

// Order Services
export const orderService = {
  createOrder: (orderData) => API.post('/orders', orderData),
  getUserOrders: () => API.get('/orders'),
  getOrderById: (id) => API.get(`/orders/${id}`),
  getAllOrders: () => API.get('/admin/orders'),
  updateOrderStatus: (id, orderStatus) => API.put(`/admin/orders/${id}/status`, { orderStatus }),
};

// Payment Services (Razorpay)
export const paymentService = {
  createRazorpayOrder: (orderId) => API.post('/payments/create-order', { orderId }),
  verifyRazorpayPayment: (data) => API.post('/payments/verify', data),
};

// Delivery & Location Tracking Services
export const deliveryService = {
  getAssignedDeliveries: () => API.get('/delivery/orders'),
  updateDeliveryStatus: (deliveryId, deliveryStatus) => API.put(`/delivery/orders/${deliveryId}/status`, { deliveryStatus }),
  recordLocation: (deliveryId, latitude, longitude) => API.post(`/delivery/${deliveryId}/location`, { latitude, longitude }),
  getLatestLocation: (orderId) => API.get(`/orders/${orderId}/location`),
  getDeliveryByOrderId: (orderId) => API.get(`/orders/${orderId}/delivery`),
  assignDeliveryPartner: (orderId, deliveryPartnerId) => API.post('/admin/delivery/assign', { orderId, deliveryPartnerId }),
  getAllDeliveries: () => API.get('/admin/delivery/all'),
};

// Review Services
export const reviewService = {
  getReviews: (productId) => API.get(`/products/${productId}/reviews`),
  addReview: (productId, data) => API.post(`/products/${productId}/reviews`, data),
};

// Admin Services
export const adminService = {
  getDashboardStats: () => API.get('/admin/dashboard'),
  getCustomers: () => API.get('/admin/customers'),
  getUsers: () => API.get('/admin/users'),
  getDeliveryPartners: () => API.get('/admin/delivery-partners'),
  toggleUserStatus: (userId) => API.put(`/admin/users/${userId}/toggle-status`),
  createDeliveryPartner: (data) => API.post('/admin/users/delivery-partner', data),
  getAllPayments: () => API.get('/admin/payments'),
};

export default API;
