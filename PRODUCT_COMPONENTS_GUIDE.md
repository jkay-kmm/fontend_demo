# 📦 PRODUCT COMPONENTS - UX LOGIC GUIDE

## 🎯 Tổng quan

Hệ thống components hiển thị sản phẩm với UX logic hoàn chỉnh:
- **ProductCard** - Card sản phẩm với nút "Thêm vào giỏ"
- **ProductDetailPage** - Trang chi tiết với logic "Mua ngay"
- **Toast Notifications** - Thông báo user-friendly

---

## 🛒 ProductCard Component

### Features
✅ Hiển thị ảnh, tên, giá, rating  
✅ Badge: Discount, Best Seller, New  
✅ Nút "Thêm vào giỏ" xuất hiện khi hover  
✅ **Không cần đăng nhập** để thêm vào giỏ  
✅ Toast notification "Đã thêm thành công"  
✅ Hiển thị số lượng nếu đã có trong giỏ  
✅ Wishlist button (placeholder)  

### Usage

```javascript
import ProductCard from '../components/common/ProductCard';

function ProductList() {
  const products = [
    {
      id: 1,
      title: 'Đắc Nhân Tâm',
      author: 'Dale Carnegie',
      price: 85000,
      originalPrice: 120000,
      image: 'https://...',
      rating: 4.8,
      reviewCount: 2341,
      stock: 50,
      isBestSeller: true,
      isNew: false
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### UX Flow

1. **User hovers** → Nút "Thêm vào giỏ" xuất hiện
2. **User clicks "Thêm vào giỏ"** → 
   - Gọi `addToCart(product, 1)`
   - Hiện toast: "Đã thêm [Tên sách] vào giỏ hàng!"
   - **KHÔNG** redirect, **KHÔNG** cần login
3. **Product đã trong giỏ** → Button text: "Thêm nữa (2)"

---

## 📖 ProductDetailPage Component

### Features
✅ Hiển thị đầy đủ thông tin sách  
✅ Chọn số lượng (quantity selector)  
✅ Nút "Thêm vào giỏ hàng" - **Không cần login**  
✅ Nút "Mua ngay" - **Kiểm tra authentication**  
✅ Redirect logic với `?redirect=/checkout`  
✅ Toast notifications  
✅ Related products  
✅ Reviews section  
✅ Image gallery  

### UX Logic

#### **Nút "Thêm vào giỏ hàng"**
```javascript
const handleAddToCart = () => {
  try {
    addToCart(book, quantity);
    success(`Đã thêm ${quantity} cuốn "${book.title}" vào giỏ hàng!`);
  } catch (err) {
    showError('Không thể thêm vào giỏ hàng. Vui lòng thử lại!');
  }
};
```

**Flow:**
1. User click "Thêm vào giỏ hàng"
2. Thêm vào CartContext (localStorage)
3. Hiện toast success
4. **KHÔNG** redirect
5. **KHÔNG** cần login

---

#### **Nút "Mua ngay"**
```javascript
const handleBuyNow = () => {
  try {
    // 1. Thêm vào giỏ hàng
    addToCart(book, quantity);
    
    // 2. Kiểm tra đăng nhập
    if (!isAuthenticated) {
      // Chưa đăng nhập → Redirect to Login
      success('Vui lòng đăng nhập để tiếp tục thanh toán');
      navigate(`/login?redirect=/checkout`);
    } else {
      // Đã đăng nhập → Redirect to Checkout
      success(`Đã thêm ${quantity} cuốn vào giỏ hàng!`);
      navigate('/checkout');
    }
  } catch (err) {
    showError('Không thể thực hiện. Vui lòng thử lại!');
  }
};
```

**Flow - Chưa đăng nhập:**
1. User click "Mua ngay"
2. Thêm sản phẩm vào giỏ
3. Check `isAuthenticated` → **false**
4. Hiện toast: "Vui lòng đăng nhập để tiếp tục thanh toán"
5. Redirect: `/login?redirect=/checkout`
6. User đăng nhập thành công
7. Auto redirect về `/checkout`

**Flow - Đã đăng nhập:**
1. User click "Mua ngay"
2. Thêm sản phẩm vào giỏ
3. Check `isAuthenticated` → **true**
4. Hiện toast: "Đã thêm X cuốn vào giỏ hàng!"
5. Redirect: `/checkout`

---

## 🔔 Toast Notification System

### Features
✅ Success, Error, Info types  
✅ Auto-dismiss after 3 seconds  
✅ Manual close button  
✅ Multiple toasts support  
✅ Smooth animations  
✅ Position: Top-right  

### Usage

```javascript
import { useToast } from '../context/ToastContext';

function MyComponent() {
  const { success, error, info } = useToast();

  const handleAction = () => {
    // Success toast
    success('Thao tác thành công!');
    
    // Error toast
    error('Có lỗi xảy ra!');
    
    // Info toast
    info('Thông tin quan trọng');
    
    // Custom duration
    success('Message', 5000); // 5 seconds
  };

  return <button onClick={handleAction}>Click me</button>;
}
```

### Toast Types

| Type | Color | Icon | Use Case |
|------|-------|------|----------|
| `success` | Green | CheckCircle | Thành công |
| `error` | Red | AlertCircle | Lỗi |
| `info` | Blue | Info | Thông tin |

---

## 🔐 LoginPage - Redirect Logic

### Features
✅ Đọc `?redirect` parameter từ URL  
✅ Auto-redirect sau login thành công  
✅ Fallback về homepage nếu không có redirect  

### Implementation

```javascript
import { useSearchParams } from 'react-router-dom';

const LoginPage = () => {
  const [searchParams] = useSearchParams();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await authService.login({ email, password });
      login(response.data.token, response.data.user);
      
      // Check for redirect parameter
      const redirectUrl = searchParams.get('redirect');
      
      if (redirectUrl) {
        navigate(redirectUrl); // e.g., /checkout
      } else {
        navigate('/'); // Default: home
      }
    } catch (error) {
      setApiError(error.message);
    }
  };
};
```

### URL Examples

| URL | Behavior |
|-----|----------|
| `/login` | Login → Redirect to `/` |
| `/login?redirect=/checkout` | Login → Redirect to `/checkout` |
| `/login?redirect=/profile` | Login → Redirect to `/profile` |

---

## 🎨 UI/UX Features

### ProductCard Hover Effects
```css
/* Image zoom on hover */
group-hover:scale-110

/* Button slide up on hover */
translate-y-full group-hover:translate-y-0

/* Shadow elevation */
hover:shadow-xl
```

### Quantity Selector
```jsx
<div className="flex items-center gap-2">
  <button onClick={() => handleQuantityChange(-1)}>
    <Minus size={20} />
  </button>
  <span className="px-4 py-2 border">{quantity}</span>
  <button onClick={() => handleQuantityChange(1)}>
    <Plus size={20} />
  </button>
</div>
```

### Badges
```jsx
{/* Discount Badge */}
{discountPercent > 0 && (
  <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
    -{discountPercent}%
  </span>
)}

{/* Best Seller Badge */}
{product.isBestSeller && (
  <span className="bg-yellow-500 text-white px-2 py-1 rounded-md text-xs font-bold">
    Best Seller
  </span>
)}
```

---

## 📊 Context Integration

### Required Contexts

```javascript
// main.jsx
<AuthProvider>
  <CartProvider>
    <ToastProvider>
      <App />
    </ToastProvider>
  </CartProvider>
</AuthProvider>
```

### Context Usage in Components

**ProductCard:**
```javascript
const { addToCart, isInCart, getItemQuantity } = useCart();
const { success } = useToast();
```

**ProductDetailPage:**
```javascript
const { addToCart } = useCart();
const { isAuthenticated } = useAuth();
const { success, error } = useToast();
```

**LoginPage:**
```javascript
const { login } = useAuth();
const [searchParams] = useSearchParams();
```

---

## 🔄 Complete User Journey

### Journey 1: Guest adds to cart
```
1. User browses products (not logged in)
2. Clicks "Thêm vào giỏ" on ProductCard
3. Toast: "Đã thêm thành công"
4. Cart badge updates (e.g., 1 → 2)
5. Product saved to localStorage
6. User continues browsing
```

### Journey 2: Guest tries to buy now
```
1. User clicks "Mua ngay" on ProductDetail
2. Product added to cart
3. Check authentication → Not logged in
4. Toast: "Vui lòng đăng nhập để tiếp tục thanh toán"
5. Redirect: /login?redirect=/checkout
6. User logs in
7. Auto-redirect to /checkout
8. Cart persists (from localStorage)
```

### Journey 3: Logged-in user buys now
```
1. User clicks "Mua ngay" on ProductDetail
2. Product added to cart
3. Check authentication → Logged in
4. Toast: "Đã thêm X cuốn vào giỏ hàng!"
5. Redirect: /checkout
6. User completes purchase
```

---

## 🎯 Best Practices

### 1. Always show feedback
```javascript
// ✅ Good
addToCart(product);
success('Đã thêm vào giỏ!');

// ❌ Bad
addToCart(product);
// No feedback
```

### 2. Handle errors gracefully
```javascript
try {
  addToCart(product);
  success('Success!');
} catch (error) {
  showError('Có lỗi xảy ra!');
  console.error(error);
}
```

### 3. Check stock before adding
```javascript
if (product.stock === 0) {
  showError('Sản phẩm đã hết hàng!');
  return;
}

if (quantity > product.stock) {
  showError(`Chỉ còn ${product.stock} sản phẩm!`);
  return;
}
```

### 4. Prevent duplicate clicks
```javascript
const [loading, setLoading] = useState(false);

const handleAddToCart = async () => {
  if (loading) return;
  
  setLoading(true);
  try {
    await addToCart(product);
    success('Added!');
  } finally {
    setLoading(false);
  }
};
```

---

## 🐛 Troubleshooting

### Toast not showing
**Solution:** Make sure `ToastProvider` wraps your app in `main.jsx`

### Redirect not working after login
**Solution:** Check `searchParams.get('redirect')` returns correct URL

### Cart not persisting
**Solution:** Check localStorage key `guest_cart`

### Product images not loading
**Solution:** Add fallback image in ProductCard

---

## 📝 Files Created

```
src/
├── components/
│   └── common/
│       ├── ProductCard.jsx        ✅ NEW
│       └── Toast.jsx              ✅ NEW
├── context/
│   └── ToastContext.jsx           ✅ NEW
├── pages/
│   ├── ProductDetailPage.jsx      ✅ UPDATED
│   └── LoginPage.jsx              ✅ UPDATED
└── main.jsx                       ✅ UPDATED
```

---

## ✅ Summary

**ProductCard:**
- ✅ Thêm vào giỏ không cần login
- ✅ Toast notification
- ✅ Hover effects
- ✅ Badges (discount, bestseller)

**ProductDetailPage:**
- ✅ "Thêm vào giỏ" - No login required
- ✅ "Mua ngay" - Check authentication
- ✅ Redirect logic với `?redirect`
- ✅ Quantity selector

**Toast System:**
- ✅ Success, Error, Info types
- ✅ Auto-dismiss
- ✅ Multiple toasts
- ✅ Smooth animations

**LoginPage:**
- ✅ Read `?redirect` parameter
- ✅ Auto-redirect after login
- ✅ Fallback to home

---

**Date:** Feb 13, 2026  
**Status:** ✅ COMPLETED

🚀 **Happy Shopping!**
