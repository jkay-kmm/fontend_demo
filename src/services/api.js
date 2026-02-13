import axiosInstance from './axios';

// ═══════════════════════════════════════════════════════════
// AUTH SERVICE - Xác thực & Quản lý tài khoản
// ═══════════════════════════════════════════════════════════

export const authService = {
  // Đăng nhập
  login: async (credentials) => {
    try {
      const response = await axiosInstance.post('/auth/login', credentials);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Đăng ký
  register: async (userData) => {
    try {
      const response = await axiosInstance.post('/auth/register', userData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Đăng xuất
  logout: async () => {
    try {
      const response = await axiosInstance.post('/auth/logout');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy thông tin profile
  getProfile: async () => {
    try {
      const response = await axiosInstance.get('/auth/profile');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Cập nhật profile
  updateProfile: async (userData) => {
    try {
      const response = await axiosInstance.put('/auth/profile', userData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Đổi mật khẩu
  changePassword: async (passwordData) => {
    try {
      const response = await axiosInstance.put('/auth/change-password', passwordData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Quên mật khẩu
  forgotPassword: async (email) => {
    try {
      const response = await axiosInstance.post('/auth/forgot-password', { email });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Reset mật khẩu
  resetPassword: async (token, newPassword) => {
    try {
      const response = await axiosInstance.post('/auth/reset-password', { token, newPassword });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// PRODUCT SERVICE - Quản lý sản phẩm/sách
// ═══════════════════════════════════════════════════════════

export const productService = {
  // Lấy tất cả sản phẩm (với filter, sort, pagination)
  getAll: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/books', { params });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy chi tiết 1 sản phẩm
  getById: async (id) => {
    try {
      const response = await axiosInstance.get(`/books/${id}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Tìm kiếm sản phẩm
  search: async (query, params = {}) => {
    try {
      const response = await axiosInstance.get('/books/search', {
        params: { q: query, ...params }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy sản phẩm theo danh mục
  getByCategory: async (categoryId, params = {}) => {
    try {
      const response = await axiosInstance.get(`/books/category/${categoryId}`, { params });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy sách bán chạy
  getBestSellers: async (limit = 10) => {
    try {
      const response = await axiosInstance.get('/books/bestsellers', {
        params: { limit }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy sách mới
  getNewArrivals: async (limit = 10) => {
    try {
      const response = await axiosInstance.get('/books/new-arrivals', {
        params: { limit }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy sách featured
  getFeatured: async (limit = 10) => {
    try {
      const response = await axiosInstance.get('/books/featured', {
        params: { limit }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy sách liên quan
  getRelated: async (bookId, limit = 6) => {
    try {
      const response = await axiosInstance.get(`/books/${bookId}/related`, {
        params: { limit }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // ===== ADMIN ONLY =====

  // Tạo sản phẩm mới
  create: async (productData) => {
    try {
      const response = await axiosInstance.post('/books', productData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Cập nhật sản phẩm
  update: async (id, productData) => {
    try {
      const response = await axiosInstance.put(`/books/${id}`, productData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Xóa sản phẩm
  delete: async (id) => {
    try {
      const response = await axiosInstance.delete(`/books/${id}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Upload ảnh sản phẩm
  uploadImage: async (bookId, imageFile) => {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      const response = await axiosInstance.post(`/books/${bookId}/image`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// ORDER SERVICE - Quản lý đơn hàng
// ═══════════════════════════════════════════════════════════

export const orderService = {
  // Tạo đơn hàng mới
  create: async (orderData) => {
    try {
      const response = await axiosInstance.post('/orders', orderData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy tất cả đơn hàng của user
  getMyOrders: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/orders/my-orders', { params });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy chi tiết đơn hàng
  getById: async (id) => {
    try {
      const response = await axiosInstance.get(`/orders/${id}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Hủy đơn hàng
  cancel: async (id, reason = '') => {
    try {
      const response = await axiosInstance.put(`/orders/${id}/cancel`, { reason });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // ===== ADMIN ONLY =====

  // Lấy tất cả đơn hàng (Admin)
  getAll: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/orders', { params });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Cập nhật trạng thái đơn hàng
  updateStatus: async (id, status) => {
    try {
      const response = await axiosInstance.put(`/orders/${id}/status`, { status });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy thống kê đơn hàng
  getStats: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/orders/stats', { params });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy doanh thu theo tháng
  getRevenueByMonth: async (year) => {
    try {
      const response = await axiosInstance.get('/orders/revenue/monthly', {
        params: { year }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// CATEGORY SERVICE - Quản lý danh mục
// ═══════════════════════════════════════════════════════════

export const categoryService = {
  // Lấy tất cả danh mục
  getAll: async () => {
    try {
      const response = await axiosInstance.get('/categories');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy chi tiết danh mục
  getById: async (id) => {
    try {
      const response = await axiosInstance.get(`/categories/${id}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy danh mục featured
  getFeatured: async () => {
    try {
      const response = await axiosInstance.get('/categories/featured');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// CART SERVICE - Giỏ hàng (sync với server)
// ═══════════════════════════════════════════════════════════

export const cartService = {
  // Đồng bộ giỏ hàng với server
  sync: async (cartItems) => {
    try {
      const response = await axiosInstance.post('/cart/sync', { items: cartItems });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy giỏ hàng từ server
  get: async () => {
    try {
      const response = await axiosInstance.get('/cart');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Thêm item vào giỏ
  addItem: async (bookId, quantity = 1) => {
    try {
      const response = await axiosInstance.post('/cart/items', { bookId, quantity });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Cập nhật số lượng
  updateItem: async (bookId, quantity) => {
    try {
      const response = await axiosInstance.put(`/cart/items/${bookId}`, { quantity });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Xóa item
  removeItem: async (bookId) => {
    try {
      const response = await axiosInstance.delete(`/cart/items/${bookId}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Xóa toàn bộ giỏ hàng
  clear: async () => {
    try {
      const response = await axiosInstance.delete('/cart');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// REVIEW SERVICE - Đánh giá & Review
// ═══════════════════════════════════════════════════════════

export const reviewService = {
  // Tạo review mới
  create: async (bookId, reviewData) => {
    try {
      const response = await axiosInstance.post(`/books/${bookId}/reviews`, reviewData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy reviews của sách
  getByBook: async (bookId, params = {}) => {
    try {
      const response = await axiosInstance.get(`/books/${bookId}/reviews`, { params });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Cập nhật review
  update: async (reviewId, reviewData) => {
    try {
      const response = await axiosInstance.put(`/reviews/${reviewId}`, reviewData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Xóa review
  delete: async (reviewId) => {
    try {
      const response = await axiosInstance.delete(`/reviews/${reviewId}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// USER SERVICE - Quản lý người dùng (Admin)
// ═══════════════════════════════════════════════════════════

export const userService = {
  // Lấy tất cả users (Admin)
  getAll: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/users', { params });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy chi tiết user
  getById: async (id) => {
    try {
      const response = await axiosInstance.get(`/users/${id}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy thống kê users
  getStats: async () => {
    try {
      const response = await axiosInstance.get('/users/stats');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Cập nhật user (Admin)
  update: async (id, userData) => {
    try {
      const response = await axiosInstance.put(`/users/${id}`, userData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Xóa user (Admin)
  delete: async (id) => {
    try {
      const response = await axiosInstance.delete(`/users/${id}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// DASHBOARD SERVICE - Admin Dashboard Statistics
// ═══════════════════════════════════════════════════════════

export const dashboardService = {
  // Lấy tổng quan thống kê
  getOverview: async () => {
    try {
      const response = await axiosInstance.get('/dashboard/overview');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy doanh thu theo tháng
  getRevenueByMonth: async (year = new Date().getFullYear()) => {
    try {
      const response = await axiosInstance.get('/dashboard/revenue', {
        params: { year }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy top sản phẩm bán chạy
  getTopProducts: async (limit = 5) => {
    try {
      const response = await axiosInstance.get('/dashboard/top-products', {
        params: { limit }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Lấy đơn hàng gần đây
  getRecentOrders: async (limit = 5) => {
    try {
      const response = await axiosInstance.get('/dashboard/recent-orders', {
        params: { limit }
      });
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

// ═══════════════════════════════════════════════════════════
// Export tất cả services
// ═══════════════════════════════════════════════════════════

export default {
  auth: authService,
  product: productService,
  order: orderService,
  category: categoryService,
  cart: cartService,
  review: reviewService,
  user: userService,
  dashboard: dashboardService,
};