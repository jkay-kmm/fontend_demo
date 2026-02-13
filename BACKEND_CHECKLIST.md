# 📋 BACKEND API IMPLEMENTATION CHECKLIST

## 🎯 Mục Đích
File này giúp Backend team implement các API endpoints để tích hợp với Frontend React đã hoàn thành.

---

## ⚙️ General Requirements

### Response Format
Tất cả endpoints phải trả về JSON theo format:

#### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Success message"
}
```

#### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": {
    "field": "Error detail"
  }
}
```

#### Pagination Response
```json
{
  "success": true,
  "data": {
    "items": [...],
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 48
  }
}
```

---

## 🔐 Authentication Endpoints

Base URL: `/api/auth`

### [ ] POST /auth/login
**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "user@example.com",
      "role": "user"
    },
    "token": "jwt-token-here"
  }
}
```

---

### [ ] POST /auth/register
**Body:**
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "phone": "0123456789",
  "password": "password123"
}
```

**Response:** Same as login

---

### [ ] POST /auth/logout
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### [ ] GET /auth/profile
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com",
    "phone": "0123456789",
    "role": "user"
  }
}
```

---

### [ ] PUT /auth/profile
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "name": "John Doe Updated",
  "phone": "0987654321"
}
```

---

### [ ] PUT /auth/change-password
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "currentPassword": "oldpass",
  "newPassword": "newpass"
}
```

---

### [ ] POST /auth/forgot-password
**Body:**
```json
{
  "email": "user@example.com"
}
```

---

### [ ] POST /auth/reset-password
**Body:**
```json
{
  "token": "reset-token",
  "newPassword": "newpassword"
}
```

---

## 📚 Books/Products Endpoints

Base URL: `/api/books`

### [ ] GET /books
**Query Params:**
- `page` (default: 1)
- `limit` (default: 12)
- `sort` (newest, price-asc, price-desc, popular)
- `categories` (comma-separated IDs)
- `minPrice`, `maxPrice`
- `minRating`

**Response:**
```json
{
  "success": true,
  "data": {
    "books": [
      {
        "id": 1,
        "title": "Book Title",
        "author": "Author Name",
        "price": 85000,
        "originalPrice": 120000,
        "image": "https://...",
        "rating": 4.8,
        "reviewCount": 2341,
        "discount": 29,
        "stock": 98,
        "category": "Category Name"
      }
    ],
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 48
  }
}
```

---

### [ ] GET /books/:id
**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Book Title",
    "author": "Author Name",
    "price": 85000,
    "originalPrice": 120000,
    "discount": 29,
    "rating": 4.8,
    "reviewCount": 2341,
    "soldCount": 15234,
    "stock": 98,
    "category": "Category Name",
    "publisher": "NXB Name",
    "publishYear": 2023,
    "pages": 320,
    "format": "Bìa mềm",
    "language": "Tiếng Việt",
    "isbn": "978-604-1-08592-5",
    "weight": 350,
    "dimensions": "20.5 x 14.5 x 2cm",
    "images": ["url1", "url2", "url3"],
    "description": "Full description...",
    "features": ["Feature 1", "Feature 2"]
  }
}
```

---

### [ ] GET /books/search
**Query Params:** `q` (search query), `page`, `limit`

**Response:** Same as GET /books

---

### [ ] GET /books/category/:categoryId
**Query Params:** `page`, `limit`

**Response:** Same as GET /books

---

### [ ] GET /books/bestsellers
**Query Params:** `limit` (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Book Title",
      "author": "Author Name",
      "price": 85000,
      "originalPrice": 120000,
      "image": "https://...",
      "rating": 4.8,
      "reviewCount": 2341,
      "isBestSeller": true
    }
  ]
}
```

---

### [ ] GET /books/new-arrivals
**Query Params:** `limit` (default: 10)

**Response:** Same as bestsellers

---

### [ ] GET /books/featured
**Query Params:** `limit` (default: 10)

**Response:** Same as bestsellers

---

### [ ] GET /books/:id/related
**Query Params:** `limit` (default: 6)

**Response:** Same as bestsellers

---

### [ ] POST /books (Admin Only)
**Headers:** `Authorization: Bearer <admin-token>`

**Body:**
```json
{
  "title": "Book Title",
  "author": "Author Name",
  "price": 85000,
  "originalPrice": 120000,
  "categoryId": 1,
  "publisher": "NXB Name",
  "publishYear": 2023,
  "pages": 320,
  "stock": 100,
  "description": "...",
  "images": ["url1", "url2"]
}
```

---

### [ ] PUT /books/:id (Admin Only)
**Headers:** `Authorization: Bearer <admin-token>`

**Body:** Same as POST

---

### [ ] DELETE /books/:id (Admin Only)
**Headers:** `Authorization: Bearer <admin-token>`

---

### [ ] POST /books/:id/image (Admin Only)
**Headers:** 
- `Authorization: Bearer <admin-token>`
- `Content-Type: multipart/form-data`

**Body:** FormData with `image` file

---

## 🏷️ Categories Endpoints

Base URL: `/api/categories`

### [ ] GET /categories
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Kinh tế",
      "slug": "kinh-te",
      "description": "...",
      "productCount": 245
    }
  ]
}
```

---

### [ ] GET /categories/:id
**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Kinh tế",
    "slug": "kinh-te",
    "description": "...",
    "productCount": 245
  }
}
```

---

### [ ] GET /categories/featured
**Response:** Same as GET /categories

---

## 🛒 Orders Endpoints

Base URL: `/api/orders`

### [ ] POST /orders
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "items": [
    {
      "bookId": 1,
      "quantity": 2,
      "price": 85000
    }
  ],
  "shippingInfo": {
    "fullName": "John Doe",
    "phone": "0123456789",
    "email": "user@example.com",
    "address": "123 Street",
    "city": "Hà Nội",
    "district": "Đống Đa",
    "ward": "Phương Liên",
    "note": "Optional note"
  },
  "paymentMethod": "cod",
  "subtotal": 170000,
  "shippingFee": 30000,
  "total": 200000
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "orderId": "ORD123456",
    "status": "pending"
  },
  "message": "Order created successfully"
}
```

---

### [ ] GET /orders/my-orders
**Headers:** `Authorization: Bearer <token>`

**Query Params:** `page`, `limit`

**Response:**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": "ORD123456",
        "orderDate": "2026-02-13T10:00:00Z",
        "status": "pending",
        "total": 200000,
        "items": [...],
        "shippingInfo": {...}
      }
    ],
    "currentPage": 1,
    "totalPages": 3,
    "totalItems": 25
  }
}
```

---

### [ ] GET /orders/:id
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "ORD123456",
    "orderDate": "2026-02-13T10:00:00Z",
    "status": "pending",
    "total": 200000,
    "subtotal": 170000,
    "shippingFee": 30000,
    "paymentMethod": "cod",
    "items": [
      {
        "bookId": 1,
        "title": "Book Title",
        "quantity": 2,
        "price": 85000,
        "image": "..."
      }
    ],
    "shippingInfo": {
      "fullName": "John Doe",
      "phone": "0123456789",
      "address": "123 Street",
      "city": "Hà Nội",
      "district": "Đống Đa",
      "ward": "Phương Liên"
    }
  }
}
```

---

### [ ] PUT /orders/:id/cancel
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "reason": "Changed my mind"
}
```

---

### [ ] GET /orders (Admin Only)
**Headers:** `Authorization: Bearer <admin-token>`

**Query Params:** `page`, `limit`, `status`

**Response:** Same as my-orders

---

### [ ] PUT /orders/:id/status (Admin Only)
**Headers:** `Authorization: Bearer <admin-token>`

**Body:**
```json
{
  "status": "processing"
}
```

---

### [ ] GET /orders/stats (Admin Only)
**Headers:** `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalOrders": 1234,
    "pendingOrders": 45,
    "completedOrders": 1000,
    "totalRevenue": 50000000
  }
}
```

---

### [ ] GET /orders/revenue/monthly (Admin Only)
**Headers:** `Authorization: Bearer <admin-token>`

**Query Params:** `year` (default: current year)

**Response:**
```json
{
  "success": true,
  "data": [
    { "month": "Jan", "revenue": 5000000, "orders": 120 },
    { "month": "Feb", "revenue": 6000000, "orders": 150 },
    ...
  ]
}
```

---

## 📝 Reviews Endpoints

Base URL: `/api`

### [ ] POST /books/:bookId/reviews
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "rating": 5,
  "comment": "Great book!"
}
```

---

### [ ] GET /books/:bookId/reviews
**Query Params:** `page`, `limit`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user": {
        "name": "John Doe",
        "avatar": "..."
      },
      "rating": 5,
      "comment": "Great book!",
      "date": "2026-02-13T10:00:00Z",
      "helpful": 45
    }
  ]
}
```

---

### [ ] PUT /reviews/:id
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "rating": 4,
  "comment": "Updated review"
}
```

---

### [ ] DELETE /reviews/:id
**Headers:** `Authorization: Bearer <token>`

---

## 🛒 Cart Endpoints

Base URL: `/api/cart`

### [ ] POST /cart/sync
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "items": [
    {
      "bookId": 1,
      "quantity": 2
    }
  ]
}
```

---

### [ ] GET /cart
**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "bookId": 1,
        "title": "Book Title",
        "price": 85000,
        "quantity": 2,
        "image": "..."
      }
    ]
  }
}
```

---

### [ ] POST /cart/items
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "bookId": 1,
  "quantity": 1
}
```

---

### [ ] PUT /cart/items/:bookId
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "quantity": 3
}
```

---

### [ ] DELETE /cart/items/:bookId
**Headers:** `Authorization: Bearer <token>`

---

### [ ] DELETE /cart
**Headers:** `Authorization: Bearer <token>`

---

## 👥 Users Endpoints (Admin Only)

Base URL: `/api/users`

### [ ] GET /users
**Headers:** `Authorization: Bearer <admin-token>`

**Query Params:** `page`, `limit`, `search`

**Response:**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": 1,
        "name": "John Doe",
        "email": "user@example.com",
        "phone": "0123456789",
        "role": "user",
        "totalOrders": 5,
        "totalSpent": 500000,
        "joinDate": "2026-01-01T00:00:00Z",
        "status": "active"
      }
    ],
    "currentPage": 1,
    "totalPages": 10,
    "totalItems": 95
  }
}
```

---

### [ ] GET /users/:id
**Headers:** `Authorization: Bearer <admin-token>`

---

### [ ] GET /users/stats
**Headers:** `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 1234,
    "activeUsers": 1000,
    "newUsersThisMonth": 45
  }
}
```

---

### [ ] PUT /users/:id
**Headers:** `Authorization: Bearer <admin-token>`

**Body:**
```json
{
  "role": "admin",
  "status": "inactive"
}
```

---

### [ ] DELETE /users/:id
**Headers:** `Authorization: Bearer <admin-token>`

---

## 📊 Dashboard Endpoints (Admin Only)

Base URL: `/api/dashboard`

### [ ] GET /dashboard/overview
**Headers:** `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalRevenue": 50000000,
    "totalOrders": 1234,
    "totalUsers": 5678,
    "totalProducts": 234
  }
}
```

---

### [ ] GET /dashboard/revenue
**Headers:** `Authorization: Bearer <admin-token>`

**Query Params:** `year` (default: current year)

**Response:**
```json
{
  "success": true,
  "data": [
    { "month": "Jan", "revenue": 5000000, "orders": 120 },
    { "month": "Feb", "revenue": 6000000, "orders": 150 },
    ...
  ]
}
```

---

### [ ] GET /dashboard/top-products
**Headers:** `Authorization: Bearer <admin-token>`

**Query Params:** `limit` (default: 5)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Book Title",
      "soldCount": 234,
      "revenue": 5000000
    }
  ]
}
```

---

### [ ] GET /dashboard/recent-orders
**Headers:** `Authorization: Bearer <admin-token>`

**Query Params:** `limit` (default: 5)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ORD123456",
      "customer": "John Doe",
      "total": 200000,
      "status": "pending",
      "orderDate": "2026-02-13T10:00:00Z"
    }
  ]
}
```

---

## 🔒 Security Requirements

### [ ] JWT Authentication
- Implement JWT token generation on login/register
- Verify token on protected routes
- Token expiry: 7 days (recommended)

### [ ] Password Security
- Hash passwords with bcrypt (salt rounds: 10)
- Never return password in response

### [ ] Input Validation
- Validate all input data
- Sanitize user input to prevent SQL injection
- Use schema validation (e.g., Joi, Yup)

### [ ] Rate Limiting
- Limit login attempts (5 per 15 minutes)
- Limit API calls (100 per minute per IP)

### [ ] CORS
- Configure CORS to allow frontend domain
- Production: Only allow specific domain
- Development: Allow localhost

### [ ] Error Handling
- Don't expose stack traces in production
- Return user-friendly error messages
- Log all errors to file/service

---

## 📈 Performance Requirements

### [ ] Database Optimization
- Add indexes on frequently queried fields
- Optimize queries (use EXPLAIN)
- Use pagination for large datasets

### [ ] Caching
- Cache category list (rarely changes)
- Cache bestsellers (update hourly)
- Use Redis for session storage

### [ ] Response Time
- Average response time < 200ms
- 95th percentile < 500ms

---

## 🧪 Testing Requirements

### [ ] Unit Tests
- Test all service methods
- Test all controllers
- Test authentication middleware

### [ ] Integration Tests
- Test all API endpoints
- Test authentication flow
- Test error handling

### [ ] Load Testing
- Test with 100 concurrent users
- Test database under load

---

## 📝 Documentation

### [ ] API Documentation
- Use Swagger/OpenAPI
- Document all endpoints
- Include example requests/responses

### [ ] Setup Guide
- Database setup instructions
- Environment variables
- Installation steps

---

## ✅ Final Checklist

### [ ] All 43+ endpoints implemented
### [ ] JWT authentication working
### [ ] Input validation on all endpoints
### [ ] Error handling standardized
### [ ] CORS configured
### [ ] Rate limiting implemented
### [ ] Database optimized
### [ ] Tests written and passing
### [ ] API documentation complete
### [ ] Production deployment ready

---

## 📞 Contact

If you have questions about any endpoint, please refer to:
- `API_INTEGRATION_COMPLETE.md` - Full frontend documentation
- `API_QUICK_START.md` - Quick reference
- Frontend team for clarifications

---

**Target Completion:** Feb 20, 2026  
**Priority:** HIGH  
**Status:** ⏳ In Progress

---

**Good luck! 🚀**
