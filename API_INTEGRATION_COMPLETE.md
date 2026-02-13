# 📘 API INTEGRATION - BOOKSTORE PROJECT

## 🎯 Tổng quan
Đã tích hợp đầy đủ API services vào các trang React để kết nối với Backend Node.js

---

## 📂 Files đã tạo/cập nhật

### 1. **src/services/api.js** - API Services Layer
✅ Đã viết lại hoàn toàn với đầy đủ các services:

#### **authService** - Quản lý Authentication
- `login(credentials)` - Đăng nhập
- `register(userData)` - Đăng ký
- `logout()` - Đăng xuất
- `getProfile()` - Lấy thông tin profile
- `updateProfile(userData)` - Cập nhật profile
- `changePassword(passwordData)` - Đổi mật khẩu
- `forgotPassword(email)` - Quên mật khẩu
- `resetPassword(token, newPassword)` - Reset mật khẩu

#### **productService** - Quản lý Sản phẩm/Sách
- `getAll(params)` - Lấy danh sách sách (có filter, sort, pagination)
- `getById(id)` - Lấy chi tiết 1 sách
- `search(query, params)` - Tìm kiếm sách
- `getByCategory(categoryId, params)` - Lấy sách theo danh mục
- `getBestSellers(limit)` - Lấy sách bán chạy
- `getNewArrivals(limit)` - Lấy sách mới
- `getFeatured(limit)` - Lấy sách featured
- `getRelated(bookId, limit)` - Lấy sách liên quan
- **Admin Only:**
  - `create(productData)` - Tạo sản phẩm mới
  - `update(id, productData)` - Cập nhật sản phẩm
  - `delete(id)` - Xóa sản phẩm
  - `uploadImage(bookId, imageFile)` - Upload ảnh

#### **orderService** - Quản lý Đơn hàng
- `create(orderData)` - Tạo đơn hàng mới
- `getMyOrders(params)` - Lấy đơn hàng của user
- `getById(id)` - Lấy chi tiết đơn hàng
- `cancel(id, reason)` - Hủy đơn hàng
- **Admin Only:**
  - `getAll(params)` - Lấy tất cả đơn hàng
  - `updateStatus(id, status)` - Cập nhật trạng thái
  - `getStats(params)` - Thống kê đơn hàng
  - `getRevenueByMonth(year)` - Doanh thu theo tháng

#### **categoryService** - Quản lý Danh mục
- `getAll()` - Lấy tất cả danh mục
- `getById(id)` - Lấy chi tiết danh mục
- `getFeatured()` - Lấy danh mục featured

#### **cartService** - Giỏ hàng (sync với server)
- `sync(cartItems)` - Đồng bộ giỏ hàng
- `get()` - Lấy giỏ hàng từ server
- `addItem(bookId, quantity)` - Thêm item
- `updateItem(bookId, quantity)` - Cập nhật số lượng
- `removeItem(bookId)` - Xóa item
- `clear()` - Xóa toàn bộ giỏ hàng

#### **reviewService** - Đánh giá
- `create(bookId, reviewData)` - Tạo review
- `getByBook(bookId, params)` - Lấy reviews của sách
- `update(reviewId, reviewData)` - Cập nhật review
- `delete(reviewId)` - Xóa review

#### **userService** - Quản lý Users (Admin)
- `getAll(params)` - Lấy tất cả users
- `getById(id)` - Lấy chi tiết user
- `getStats()` - Thống kê users
- `update(id, userData)` - Cập nhật user
- `delete(id)` - Xóa user

#### **dashboardService** - Admin Dashboard
- `getOverview()` - Tổng quan thống kê
- `getRevenueByMonth(year)` - Doanh thu theo tháng
- `getTopProducts(limit)` - Top sản phẩm bán chạy
- `getRecentOrders(limit)` - Đơn hàng gần đây

---

### 2. **src/pages/HomePage.jsx** ✅
**Đã tích hợp:**
- Fetch `categories` từ API và map với icons/colors
- Fetch `bestSellers` từ API (top 8 sách)
- Loading state với `<Loading fullScreen />`
- Fallback về mock data nếu API fails
- Empty state cho trường hợp không có sách

**API Calls:**
```javascript
categoryService.getAll()
productService.getBestSellers(8)
```

---

### 3. **src/pages/LoginPage.jsx** ✅
**Đã tích hợp:**
- Call `authService.login()` khi submit form
- Lưu `user` và `token` vào Zustand store
- Hiển thị error message từ API
- Redirect về trang chủ sau khi login thành công
- Loading state trên button

**API Call:**
```javascript
authService.login({ email, password })
```

---

### 4. **src/pages/ProductListPage.jsx** ✅
**Đã tích hợp:**
- Fetch books với filters (category, price, rating, sort)
- Fetch categories từ API
- Pagination từ API response
- Loading state
- Empty state
- Auto refetch khi filters thay đổi
- Pagination controls với prev/next buttons

**API Calls:**
```javascript
productService.getAll({
  page: currentPage,
  limit: 12,
  sort: sortBy,
  minPrice, maxPrice,
  categories, minRating
})
categoryService.getAll()
```

---

### 5. **src/pages/CheckoutPage.jsx** ✅
**Đã tích hợp:**
- Call `orderService.create()` khi đặt hàng
- Format order data theo đúng API schema
- Hiển thị success message với Order ID
- Clear cart sau khi đặt hàng thành công
- Error handling và hiển thị lỗi
- Loading state trên button

**API Call:**
```javascript
orderService.create({
  items: [{ bookId, quantity, price }],
  shippingInfo: {...},
  paymentMethod,
  subtotal, shippingFee, total
})
```

---

### 6. **src/pages/ProductDetailPage.jsx** ✅
**Đã tích hợp:**
- Fetch book details từ API
- Fetch reviews của sách
- Fetch related books
- Loading state fullscreen
- 404 redirect nếu không tìm thấy sách
- Auto refetch khi `id` thay đổi

**API Calls:**
```javascript
productService.getById(id)
reviewService.getByBook(id, { limit: 5 })
productService.getRelated(id, 6)
```

---

## 🔧 Cấu hình API

### **.env**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### **src/services/axios.js**
- Base URL: `http://localhost:5000/api`
- Auto attach JWT token từ localStorage
- Interceptors:
  - Request: Thêm `Authorization: Bearer <token>`
  - Response: Handle errors (401 → redirect login)

---

## 🎯 Response Format từ Backend

Tất cả API services đều expect response format:
```javascript
{
  success: true,
  data: { ... },      // Data chính
  message: "...",     // Message (optional)
  // For pagination:
  data: {
    books: [...],
    currentPage: 1,
    totalPages: 5,
    totalItems: 48
  }
}
```

---

## 📊 Data Flow

### Example: Homepage
```
1. User visit Homepage
2. useEffect → fetchData()
3. Call categoryService.getAll() + productService.getBestSellers()
4. Loading state → show <Loading />
5. API response → setCategories(), setBestSellers()
6. Loading complete → render data
7. If error → fallback to mock data
```

### Example: Checkout
```
1. User fill form + click "Đặt hàng"
2. Validate form data
3. Call orderService.create(orderData)
4. API success → show orderId, clear cart
5. Redirect to homepage
6. If error → show error message
```

---

## 🚀 Testing với Backend

### 1. Start Backend Server
```bash
cd backend
npm start
# Backend running on http://localhost:5000
```

### 2. Start Frontend
```bash
cd frontend
npm run dev
# Frontend running on http://localhost:5173
```

### 3. Test các tính năng:

#### ✅ Homepage
- Kiểm tra categories hiển thị từ API
- Kiểm tra best sellers load từ API
- Kiểm tra loading state

#### ✅ Login
- Test login với tài khoản thật từ backend
- Kiểm tra token được lưu vào localStorage
- Kiểm tra redirect sau login

#### ✅ Product List
- Test filters (category, price, rating)
- Test sort (newest, price asc/desc, popular)
- Test pagination
- Kiểm tra total items count

#### ✅ Product Detail
- Click vào 1 sách từ list
- Kiểm tra thông tin chi tiết
- Kiểm tra reviews
- Kiểm tra related books

#### ✅ Checkout
- Thêm sách vào giỏ hàng
- Fill form checkout
- Submit và kiểm tra API call
- Kiểm tra order được tạo trên backend

---

## 🔒 Authentication Flow

```
1. User login → authService.login()
2. Backend return { user, token }
3. Save to Zustand authStore
4. authStore persist to localStorage
5. All subsequent API calls auto include token
6. If 401 error → auto logout + redirect to login
```

---

## 📝 Error Handling Pattern

Tất cả services đều có error handling:
```javascript
try {
  const response = await axiosInstance.get(...)
  return response; // axios interceptor đã return response.data
} catch (error) {
  throw error.response?.data || error;
}
```

Component level:
```javascript
try {
  const data = await productService.getAll()
  setProducts(data.data)
} catch (error) {
  console.error('Error:', error)
  setApiError(error.message || 'Có lỗi xảy ra')
}
```

---

## 🎨 UI States

### Loading State
```jsx
{loading && <Loading fullScreen />}
```

### Empty State
```jsx
{data.length === 0 && (
  <div className="text-center py-12">
    <p className="text-gray-500">Không có dữ liệu</p>
  </div>
)}
```

### Error State
```jsx
{error && (
  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
    <AlertCircle className="inline mr-2" />
    {error}
  </div>
)}
```

---

## 🔄 Next Steps - Backend Integration

### Cần làm trên Backend:

1. **Auth APIs:**
   - POST `/api/auth/login`
   - POST `/api/auth/register`
   - POST `/api/auth/logout`
   - GET `/api/auth/profile`

2. **Books APIs:**
   - GET `/api/books` (with query params: page, limit, sort, categories, minPrice, maxPrice, minRating)
   - GET `/api/books/:id`
   - GET `/api/books/search?q=...`
   - GET `/api/books/bestsellers?limit=8`
   - GET `/api/books/:id/related?limit=6`

3. **Categories APIs:**
   - GET `/api/categories`

4. **Orders APIs:**
   - POST `/api/orders`
   - GET `/api/orders/my-orders`
   - GET `/api/orders/:id`

5. **Reviews APIs:**
   - GET `/api/books/:id/reviews?limit=5`

### Response Format chuẩn:
```javascript
{
  success: true,
  data: { ... },
  message: "Success message"
}
```

---

## 📦 Mock Data Fallback

Nếu Backend chưa sẵn sàng, Frontend vẫn hoạt động với:
- Mock data trong components
- Error được catch và fallback
- Console.error để debug

---

## ✨ Summary

✅ **Hoàn thành:**
- Viết đầy đủ 8 service modules
- Tích hợp API vào 5 pages chính
- Loading states, error handling
- Pagination, filters, sort
- Authentication flow
- Order creation flow

🎯 **Kết quả:**
- Frontend sẵn sàng kết nối Backend
- Code structure clean, maintainable
- Error handling robust
- User experience smooth

---

## 📞 Contact & Support

Nếu cần hỗ trợ thêm về:
- API endpoints format
- Response structure
- Error codes
- Authentication logic

→ Hãy tham khảo documentation của Backend hoặc liên hệ Backend team!

---

**Date:** Feb 13, 2026  
**Status:** ✅ COMPLETED
