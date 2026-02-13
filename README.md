# 📚 BookStore - Online Bookstore Website

Modern online bookstore built with **ReactJS (Vite)** + **Node.js Backend**.

---

## 🎯 Project Overview

**BookStore** là website bán sách trực tuyến hiện đại với giao diện đẹp mắt, UX mượt mà và tích hợp đầy đủ API Backend.

### ✨ Features

#### 🛍️ **Customer Features**
- ✅ Browse books with filters (category, price, rating)
- ✅ Search & sort books
- ✅ View book details with reviews
- ✅ Add to cart & checkout
- ✅ User authentication (login/register)
- ✅ Responsive design (mobile-first)

#### 👨‍💼 **Admin Features**
- ✅ Dashboard with statistics & charts
- ✅ Book management (CRUD)
- ✅ Order management
- ✅ Customer management

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** ReactJS 18 (Vite)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Routing:** React Router DOM v6
- **State:** Zustand (cart & auth)
- **HTTP Client:** Axios
- **Charts:** Recharts (Admin Dashboard)

### Backend (To be implemented)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB / MySQL
- **Authentication:** JWT

---

## 📂 Project Structure

```
src/
├── components/       # Reusable components (Button, Input, Card, etc.)
│   ├── common/       # Common UI components
│   └── layout/       # Layout components (Header, Footer, AdminLayout)
├── pages/            # Page components
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ProductListPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   └── admin/        # Admin pages
├── services/         # API services layer
│   ├── axios.js      # Axios config with interceptors
│   └── api.js        # 8 service modules (auth, product, order, etc.)
├── context/          # Global state management
│   ├── authStore.js  # Auth state (Zustand)
│   └── cartStore.js  # Cart state (Zustand)
├── utils/            # Utility functions
│   ├── helpers.js    # Helper functions
│   └── constants.js  # App constants
├── App.jsx           # Main app with routes
└── index.css         # Global styles
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 16
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd demo
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
```bash
# Create .env file
VITE_API_BASE_URL=http://localhost:5000/api
```

4. **Run development server**
```bash
npm run dev
```

5. **Open browser**
```
http://localhost:5173
```

---

## 📡 API Integration

### Services Available

```javascript
import { 
  authService,      // Authentication
  productService,   // Products/Books
  orderService,     // Orders
  categoryService,  // Categories
  cartService,      // Cart sync
  reviewService,    // Reviews
  userService,      // Users (Admin)
  dashboardService  // Dashboard stats
} from './services/api';
```

### Example Usage

```javascript
// Fetch books
const books = await productService.getAll({ limit: 10 });

// Login
const response = await authService.login({ email, password });

// Create order
const order = await orderService.create(orderData);
```

For detailed API documentation, see:
- `API_INTEGRATION_COMPLETE.md` - Full documentation
- `API_QUICK_START.md` - Quick guide
- `API_SUMMARY.md` - Summary

---

## 🎨 Pages

### Public Pages
- `/` - Homepage (hero, categories, best sellers)
- `/books` - Product list with filters
- `/books/:id` - Product detail with reviews
- `/cart` - Shopping cart
- `/checkout` - Checkout form
- `/login` - Login page
- `/register` - Register page

### Admin Pages
- `/admin` - Dashboard (stats & charts)
- `/admin/books` - Book management
- `/admin/orders` - Order management
- `/admin/customers` - Customer management

---

## 🔐 Authentication

- JWT token-based authentication
- Auto-attach token to all API requests
- Auto-logout on 401 errors
- Persistent login (localStorage)

---

## 📦 Key Features Detail

### 🎨 UI/UX
- Modern, clean design with primary blue color
- Smooth animations & hover effects
- Loading states for all API calls
- Error handling with friendly messages
- Empty states when no data
- Mobile-first responsive design

### 🛒 Shopping Features
- Real-time cart updates
- Cart badge with quantity
- Order summary with shipping calculation
- Multiple payment methods (COD, Bank Transfer)

### 🔍 Product Features
- Filter by category, price range, rating
- Sort by newest, price, popularity
- Pagination with next/prev controls
- Related products section
- Product reviews & ratings

### 👤 User Features
- Real-time form validation
- Password strength indicator
- Social login UI (Google, Facebook)
- Profile dropdown in header

### 📊 Admin Features
- Statistics cards (revenue, orders, users)
- Revenue charts (line & bar charts)
- Data tables with search & filter
- CRUD operations for books
- Order status management with colored badges
- Responsive sidebar navigation

---

## 🧪 Testing

### Manual Testing Checklist

#### Homepage
- [ ] Categories load from API
- [ ] Best sellers display correctly
- [ ] Hero slider auto-plays
- [ ] Navigation works

#### Authentication
- [ ] Login with valid credentials
- [ ] Register new account
- [ ] Form validation works
- [ ] Token persists after refresh

#### Products
- [ ] Books list loads with pagination
- [ ] Filters work (category, price, rating)
- [ ] Sort options work
- [ ] Product detail page loads
- [ ] Related books display

#### Shopping
- [ ] Add to cart works
- [ ] Cart quantity updates
- [ ] Checkout form validation
- [ ] Order creation succeeds

#### Admin
- [ ] Dashboard stats display
- [ ] Charts render correctly
- [ ] Book CRUD operations work
- [ ] Order list displays with filters

---

## 📚 Documentation

- `API_INTEGRATION_COMPLETE.md` - Complete API documentation
- `API_QUICK_START.md` - Quick start guide
- `API_SUMMARY.md` - Project summary
- `ADMIN_COMPLETE.txt` - Admin dashboard documentation
- `AUTH_PAGES_COMPLETE.txt` - Auth pages documentation

---

## 🔧 Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Lint
npm run lint         # Run ESLint
```

---

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 📝 TODO (Future Enhancements)

### Frontend
- [ ] Implement search functionality in header
- [ ] Add wishlist feature
- [ ] Add review submission form
- [ ] Add user profile page
- [ ] Add order history page
- [ ] Integrate Admin Dashboard with real API
- [ ] Add image zoom on product detail
- [ ] Add product image upload in Admin

### Backend
- [ ] Implement all API endpoints
- [ ] Add JWT authentication middleware
- [ ] Add input validation
- [ ] Add pagination support
- [ ] Add file upload for book images
- [ ] Add email notifications
- [ ] Add payment gateway integration

---

## 👥 Team

- **Frontend Developer:** Your Name
- **Backend Developer:** TBD
- **UI/UX Designer:** TBD

---

## 📄 License

This project is licensed under the MIT License.

---

## 📞 Contact

For questions or support, please contact:
- Email: your.email@example.com
- GitHub: @yourusername

---

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**Built with ❤️ using React & Tailwind CSS**

**Status:** ✅ Frontend Complete | ⏳ Backend In Progress

**Last Updated:** Feb 13, 2026
