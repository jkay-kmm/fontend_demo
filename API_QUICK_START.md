# 🚀 API INTEGRATION - QUICK START

## ⚡ TL;DR

Đã tích hợp đầy đủ API services vào ReactJS Frontend để connect với Node.js Backend.

---

## 📁 Files Changed

```
src/services/api.js           ✅ Viết lại hoàn toàn (8 services)
src/pages/HomePage.jsx         ✅ Fetch categories + best sellers
src/pages/LoginPage.jsx        ✅ Call login API
src/pages/ProductListPage.jsx  ✅ Fetch books with filters/pagination
src/pages/ProductDetailPage.jsx ✅ Fetch book detail + reviews + related
src/pages/CheckoutPage.jsx     ✅ Create order API
```

---

## 🎯 API Services Available

### `authService`
```javascript
import { authService } from '../services/api';
await authService.login({ email, password });
await authService.register(userData);
```

### `productService`
```javascript
import { productService } from '../services/api';
await productService.getAll({ page: 1, limit: 12 });
await productService.getById(id);
await productService.getBestSellers(8);
```

### `orderService`
```javascript
import { orderService } from '../services/api';
await orderService.create(orderData);
await orderService.getMyOrders();
```

### `categoryService`
```javascript
import { categoryService } from '../services/api';
await categoryService.getAll();
```

### `reviewService`, `cartService`, `userService`, `dashboardService`
Đều có đầy đủ trong `src/services/api.js`

---

## 🔧 Config

### .env
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Axios Instance
- Auto attach JWT token from localStorage
- Auto handle 401 errors → redirect login

---

## 📊 API Endpoints Backend cần có

```
POST   /api/auth/login
POST   /api/auth/register
GET    /api/books
GET    /api/books/:id
GET    /api/books/bestsellers
GET    /api/books/:id/related
GET    /api/categories
POST   /api/orders
GET    /api/orders/my-orders
GET    /api/books/:id/reviews
```

---

## ✅ Response Format Expected

```javascript
{
  success: true,
  data: { ... },
  message: "Success"
}
```

For pagination:
```javascript
{
  success: true,
  data: {
    books: [...],
    currentPage: 1,
    totalPages: 5,
    totalItems: 48
  }
}
```

---

## 🧪 Testing

### 1. Start Backend
```bash
cd backend
npm start  # http://localhost:5000
```

### 2. Start Frontend
```bash
cd frontend
npm run dev  # http://localhost:5173
```

### 3. Test Flow
1. ✅ Homepage → See categories + best sellers from API
2. ✅ Login → Use real credentials
3. ✅ Books page → Filter, sort, pagination
4. ✅ Book detail → See reviews, related books
5. ✅ Checkout → Create order

---

## 💡 Key Features

✅ **Loading States** - Mọi page đều có loading spinner  
✅ **Error Handling** - Catch và hiển thị lỗi từ API  
✅ **Empty States** - UI khi không có data  
✅ **Authentication** - Auto attach token, auto logout on 401  
✅ **Pagination** - Full pagination với prev/next  
✅ **Filters** - Category, price, rating filters  
✅ **Fallback** - Mock data nếu API fails  

---

## 🎨 Usage Example

### Fetch data in component
```javascript
import { productService } from '../services/api';
import Loading from '../components/common/Loading';

const [books, setBooks] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await productService.getAll({ limit: 10 });
      setBooks(response.data.books);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  fetchBooks();
}, []);

if (loading) return <Loading fullScreen />;

return (
  <div>
    {books.map(book => <div key={book.id}>{book.title}</div>)}
  </div>
);
```

---

## 🔥 Summary

**Status:** ✅ COMPLETED  
**Date:** Feb 13, 2026

Frontend đã sẵn sàng connect với Backend Node.js!

Chỉ cần Backend implement các endpoints theo đúng format là có thể chạy ngay.

---

For detailed documentation: See `API_INTEGRATION_COMPLETE.md`
