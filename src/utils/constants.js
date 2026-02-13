/**
 * Constants for the application
 */

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/profile',
  },
  BOOKS: {
    GET_ALL: '/books',
    GET_BY_ID: (id) => `/books/${id}`,
    SEARCH: '/books/search',
    BESTSELLERS: '/books/bestsellers',
    NEW_ARRIVALS: '/books/new-arrivals',
  },
  CATEGORIES: {
    GET_ALL: '/categories',
    GET_BY_ID: (id) => `/categories/${id}`,
  },
  ORDERS: {
    CREATE: '/orders',
    GET_ALL: '/orders',
    GET_BY_ID: (id) => `/orders/${id}`,
  },
};

// Local Storage Keys
export const STORAGE_KEYS = {
  CART: 'cart-storage',
  AUTH: 'auth-storage',
  THEME: 'theme',
};

// App Routes
export const ROUTES = {
  HOME: '/',
  BOOKS: '/books',
  BOOK_DETAIL: (id) => `/books/${id}`,
  CATEGORIES: '/categories',
  CART: '/cart',
  CHECKOUT: '/checkout',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  ORDERS: '/orders',
  ORDER_DETAIL: (id) => `/orders/${id}`,
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

// Payment Methods
export const PAYMENT_METHODS = {
  COD: 'cod',
  BANKING: 'banking',
  MOMO: 'momo',
  VNPAY: 'vnpay',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  BOOKS_PER_PAGE: 12,
};

// Toast Messages
export const TOAST_MESSAGES = {
  ADD_TO_CART_SUCCESS: 'Đã thêm vào giỏ hàng',
  REMOVE_FROM_CART_SUCCESS: 'Đã xóa khỏi giỏ hàng',
  LOGIN_SUCCESS: 'Đăng nhập thành công',
  LOGOUT_SUCCESS: 'Đăng xuất thành công',
  ORDER_SUCCESS: 'Đặt hàng thành công',
  ERROR: 'Có lỗi xảy ra. Vui lòng thử lại!',
};

// Shipping Fee
export const SHIPPING_FEE = 30000;
export const FREE_SHIPPING_THRESHOLD = 500000;
