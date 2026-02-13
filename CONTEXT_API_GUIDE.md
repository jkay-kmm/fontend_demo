# 📚 CONTEXT API - STATE MANAGEMENT GUIDE

## 🎯 Tổng quan

Dự án sử dụng **React Context API** để quản lý state toàn cục với 2 Context chính:

1. **AuthContext** - Quản lý authentication
2. **CartContext** - Quản lý giỏ hàng (Guest Cart support)

---

## 🔐 AuthContext

### Features
- ✅ Quản lý user, token, isAuthenticated
- ✅ Auto-load token từ localStorage khi F5
- ✅ Login/Logout functions
- ✅ Update user info
- ✅ Check admin role

### Usage

#### 1. Import Hook
```javascript
import { useAuth } from '../context/AuthContext';
```

#### 2. Use in Component
```javascript
function MyComponent() {
  const { 
    user,              // User object
    token,             // JWT token
    isAuthenticated,   // Boolean
    loading,           // Loading state
    login,             // Function
    logout,            // Function
    updateUser,        // Function
    isAdmin            // Function
  } = useAuth();

  // Example: Check if logged in
  if (!isAuthenticated) {
    return <p>Please login</p>;
  }

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### API Reference

#### `login(token, userData)`
Đăng nhập user và lưu vào localStorage

```javascript
const handleLogin = async () => {
  try {
    const response = await authService.login({ email, password });
    login(response.data.token, response.data.user);
    navigate('/');
  } catch (error) {
    console.error(error);
  }
};
```

#### `logout()`
Đăng xuất và redirect về trang chủ

```javascript
const handleLogout = () => {
  logout(); // Auto redirect to '/'
};
```

#### `updateUser(updatedData)`
Cập nhật thông tin user

```javascript
const handleUpdateProfile = () => {
  updateUser({ name: 'New Name', phone: '0123456789' });
};
```

#### `isAdmin()`
Kiểm tra user có phải admin không

```javascript
if (isAdmin()) {
  // Show admin features
}
```

---

## 🛒 CartContext

### Features
- ✅ Quản lý cartItems array
- ✅ Guest Cart - Lưu vào localStorage
- ✅ Auto-save khi thay đổi
- ✅ Auto-calculate totalPrice & totalItems
- ✅ Xử lý trùng lặp (cộng dồn số lượng)
- ✅ Update/Remove items

### Usage

#### 1. Import Hook
```javascript
import { useCart } from '../context/CartContext';
```

#### 2. Use in Component
```javascript
function MyComponent() {
  const {
    cartItems,         // Array of cart items
    totalPrice,        // Total price (auto-calculated)
    totalItems,        // Total quantity (auto-calculated)
    addToCart,         // Function
    removeFromCart,    // Function
    updateQuantity,    // Function
    clearCart,         // Function
    getItemQuantity,   // Function
    isInCart,          // Function
    getItemTotal       // Function
  } = useCart();

  return (
    <div>
      <p>Cart: {totalItems} items</p>
      <p>Total: {totalPrice.toLocaleString('vi-VN')}đ</p>
    </div>
  );
}
```

### API Reference

#### `addToCart(product, quantity)`
Thêm sản phẩm vào giỏ (tự động cộng dồn nếu trùng)

```javascript
const handleAddToCart = () => {
  const product = {
    id: 1,
    title: 'Book Title',
    author: 'Author Name',
    price: 85000,
    image: 'https://...'
  };
  
  addToCart(product, 2); // Add 2 items
};
```

#### `removeFromCart(productId)`
Xóa sản phẩm khỏi giỏ

```javascript
const handleRemove = (productId) => {
  removeFromCart(productId);
};
```

#### `updateQuantity(productId, newQuantity)`
Cập nhật số lượng (set to 0 sẽ xóa)

```javascript
const handleUpdateQty = (productId, qty) => {
  updateQuantity(productId, qty);
};
```

#### `clearCart()`
Xóa toàn bộ giỏ hàng

```javascript
const handleClearCart = () => {
  if (confirm('Clear all items?')) {
    clearCart();
  }
};
```

#### `getItemQuantity(productId)`
Lấy số lượng của sản phẩm trong giỏ

```javascript
const qty = getItemQuantity(productId);
console.log(`Quantity: ${qty}`);
```

#### `isInCart(productId)`
Kiểm tra sản phẩm có trong giỏ không

```javascript
if (isInCart(productId)) {
  console.log('Already in cart');
}
```

#### `getItemTotal(productId)`
Lấy tổng giá của sản phẩm (price × quantity)

```javascript
const itemTotal = getItemTotal(productId);
console.log(`Item total: ${itemTotal}đ`);
```

---

## 📝 Complete Example: Product Card

```javascript
import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function ProductCard({ product }) {
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    addToCart(product, 1);
    alert(`Added "${product.title}" to cart!`);
  };

  const inCart = isInCart(product.id);
  const quantity = getItemQuantity(product.id);

  return (
    <div className="border rounded-lg p-4">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.author}</p>
      <p className="text-red-600 font-bold">
        {product.price.toLocaleString('vi-VN')}đ
      </p>

      {inCart && (
        <p className="text-green-600">
          In cart: {quantity} items
        </p>
      )}

      <button 
        onClick={handleAddToCart}
        className="bg-primary-500 text-white px-4 py-2 rounded"
      >
        {inCart ? 'Add More' : 'Add to Cart'}
      </button>
    </div>
  );
}

export default ProductCard;
```

---

## 📝 Complete Example: Cart Page

```javascript
import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

function CartPage() {
  const {
    cartItems,
    totalPrice,
    totalItems,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/books')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart ({totalItems} items)
      </h1>

      {/* Cart Items */}
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center gap-4 border p-4">
            <img 
              src={item.image} 
              alt={item.title}
              className="w-20 h-20 object-cover"
            />
            
            <div className="flex-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-600">{item.author}</p>
              <p className="text-red-600 font-bold">
                {item.price.toLocaleString('vi-VN')}đ
              </p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="px-2 py-1 border"
              >
                -
              </button>
              <span className="px-4">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="px-2 py-1 border"
              >
                +
              </button>
            </div>

            {/* Item Total */}
            <div className="text-right">
              <p className="font-bold">
                {(item.price * item.quantity).toLocaleString('vi-VN')}đ
              </p>
            </div>

            {/* Remove Button */}
            <button 
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="mt-8 border-t pt-4">
        <div className="flex justify-between text-xl font-bold">
          <span>Total:</span>
          <span className="text-red-600">
            {totalPrice.toLocaleString('vi-VN')}đ
          </span>
        </div>

        <div className="mt-4 flex gap-4">
          <button 
            onClick={clearCart}
            className="px-6 py-2 border border-red-500 text-red-500"
          >
            Clear Cart
          </button>
          <button 
            onClick={() => navigate('/checkout')}
            className="flex-1 px-6 py-2 bg-primary-500 text-white"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
```

---

## 📝 Complete Example: Header with Cart Badge

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-primary-500">
          BookStore
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link to="/books">Books</Link>
          
          {/* Cart Icon with Badge */}
          <Link to="/cart" className="relative">
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* User Menu */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <User size={20} />
              <span>{user.name}</span>
              <button 
                onClick={logout}
                className="text-red-500"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-primary-500">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
```

---

## 🔄 Migration from Zustand

Nếu bạn đang migrate từ Zustand, đây là mapping:

### Zustand → Context API

**Old (Zustand):**
```javascript
import { useAuthStore } from '../context/authStore';
const { user, login, logout } = useAuthStore();
```

**New (Context):**
```javascript
import { useAuth } from '../context/AuthContext';
const { user, login, logout } = useAuth();
```

**Old (Zustand):**
```javascript
import { useCartStore } from '../context/cartStore';
const { items, addItem, removeItem } = useCartStore();
```

**New (Context):**
```javascript
import { useCart } from '../context/CartContext';
const { cartItems, addToCart, removeFromCart } = useCart();
```

---

## 🎯 Best Practices

### 1. Always use hooks inside components
```javascript
// ✅ Good
function MyComponent() {
  const { user } = useAuth();
  return <div>{user.name}</div>;
}

// ❌ Bad - Outside component
const { user } = useAuth(); // Error!
```

### 2. Check authentication before accessing user
```javascript
const { isAuthenticated, user } = useAuth();

if (isAuthenticated) {
  console.log(user.name); // Safe
}
```

### 3. Handle loading state
```javascript
const { loading, isAuthenticated } = useAuth();

if (loading) {
  return <Loading />;
}
```

### 4. Use try-catch for cart operations
```javascript
try {
  addToCart(product, quantity);
  alert('Added to cart!');
} catch (error) {
  alert('Failed to add to cart');
}
```

---

## 🐛 Troubleshooting

### Error: "useAuth must be used within AuthProvider"
**Solution:** Make sure `main.jsx` wraps App with `<AuthProvider>`

### Cart not persisting after refresh
**Solution:** Check browser localStorage - key: `guest_cart`

### Token expired after refresh
**Solution:** Implement token refresh logic in AuthContext

---

## 📊 localStorage Keys

| Key | Purpose | Format |
|-----|---------|--------|
| `token` | JWT token | String |
| `user` | User object | JSON string |
| `guest_cart` | Cart items | JSON array |

---

## ✅ Summary

**AuthContext:**
- ✅ Auto-load from localStorage
- ✅ Login/Logout functions
- ✅ User info management
- ✅ Admin role check

**CartContext:**
- ✅ Guest Cart support
- ✅ Auto-save to localStorage
- ✅ Auto-calculate totals
- ✅ Duplicate handling
- ✅ Full CRUD operations

**Setup:**
```javascript
// main.jsx
<AuthProvider>
  <CartProvider>
    <App />
  </CartProvider>
</AuthProvider>
```

---

**Date:** Feb 13, 2026  
**Status:** ✅ COMPLETED

🚀 **Happy Coding!**
