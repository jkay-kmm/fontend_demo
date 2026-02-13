# 🔄 CONTEXT API MIGRATION STATUS

## 📊 Overview

**Goal:** Migrate from Zustand stores to React Context API  
**Status:** 🟡 In Progress (80% complete)

---

## ✅ Completed Tasks

### 1. Context Creation
- ✅ `AuthContext.jsx` - Authentication state management
- ✅ `CartContext.jsx` - Shopping cart state management
- ✅ `ToastContext.jsx` - Global toast notifications

### 2. Context Integration
- ✅ `main.jsx` - Wrapped app with providers
- ✅ `LoginPage.jsx` - Uses `useAuth()`
- ✅ `RegisterPage.jsx` - Uses `useAuth()`
- ✅ `CartPage.jsx` - Uses `useCart()`, `useAuth()`, `useToast()`
- ✅ `ProductDetailPage.jsx` - Uses `useCart()`, `useAuth()`, `useToast()`
- ✅ `ProductListPage.jsx` - API integration complete

### 3. New Components
- ✅ `ProductCard.jsx` - Uses `useCart()` and `useToast()`
- ✅ `LoginRequiredModal.jsx` - Uses `useNavigate()`
- ✅ `Toast.jsx` - Reusable toast component

### 4. Redirect Logic
- ✅ `LoginPage.jsx` - Reads `?redirect` parameter
- ✅ `RegisterPage.jsx` - Reads `?redirect` parameter
- ✅ `CartPage.jsx` - Triggers redirect with parameter
- ✅ `ProductDetailPage.jsx` - "Mua ngay" with redirect
- ✅ `LoginRequiredModal.jsx` - Navigates with parameter

---

## 🟡 Pending Tasks

### Files Still Using Old Stores

| File | Current State | Action Required |
|------|---------------|-----------------|
| `HomePage.jsx` | Uses `useCartStore` | Replace with `useCart()` |
| `CheckoutPage.jsx` | Uses `useCartStore` | Replace with `useCart()` and `useAuth()` |
| `Header.jsx` | Uses `useAuthStore`, `useCartStore` | Replace with `useAuth()` and `useCart()` |
| `AdminLayout.jsx` | Uses `useAuthStore` | Replace with `useAuth()` |
| `BookCard.jsx` | Uses `useCartStore` | Replace with `useCart()` and `useToast()` |

### Old Store Files to Delete

- ❌ `src/context/authStore.js` - Delete after migration
- ❌ `src/context/cartStore.js` - Delete after migration

---

## 📝 Migration Checklist

### Step 1: Update HomePage.jsx
```javascript
// OLD
import { useCartStore } from '../context/cartStore';
const addToCart = useCartStore((state) => state.addItem);

// NEW
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
const { addToCart } = useCart();
const { success } = useToast();

// Replace BookCard with ProductCard
<ProductCard product={book} key={book.id} />
```

**Status:** ⬜ Not started

---

### Step 2: Update CheckoutPage.jsx
```javascript
// OLD
import { useCartStore } from '../context/cartStore';
const { items, getTotal, clearCart } = useCartStore();

// NEW
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
const { cartItems, totalPrice, clearCart } = useCart();
const { user, isAuthenticated } = useAuth();
```

**Status:** ⬜ Not started

---

### Step 3: Update Header.jsx
```javascript
// OLD
import { useAuthStore } from '../context/authStore';
import { useCartStore } from '../context/cartStore';
const { user, isAuthenticated, logout } = useAuthStore();
const cartItems = useCartStore((state) => state.items);

// NEW
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
const { user, isAuthenticated, logout } = useAuth();
const { cartItems, totalItems } = useCart();
```

**Status:** ⬜ Not started

---

### Step 4: Update AdminLayout.jsx
```javascript
// OLD
import { useAuthStore } from '../context/authStore';
const { user, logout } = useAuthStore();

// NEW
import { useAuth } from '../context/AuthContext';
const { user, logout, isAdmin } = useAuth();
```

**Status:** ⬜ Not started

---

### Step 5: Update BookCard.jsx
```javascript
// OLD
import { useCartStore } from '../context/cartStore';
const addToCart = useCartStore((state) => state.addItem);

// NEW
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
const { addToCart } = useCart();
const { success } = useToast();

// Add toast notification
const handleAddToCart = () => {
  addToCart(book, 1);
  success(`Đã thêm "${book.title}" vào giỏ hàng!`);
};
```

**Status:** ⬜ Not started

---

### Step 6: Delete Old Store Files

After all files are migrated:

```bash
# Delete old Zustand stores
rm src/context/authStore.js
rm src/context/cartStore.js
```

**Status:** ⬜ Not started

---

## 🔍 Verification Steps

After migration, verify:

### 1. No Import Errors
```bash
npm run dev
# Check console for import errors
```

### 2. Search for Old Imports
```bash
# Should return no results
grep -r "useAuthStore" src/
grep -r "useCartStore" src/
```

### 3. Test All Features
- [ ] Login/Logout
- [ ] Register
- [ ] Add to cart
- [ ] Remove from cart
- [ ] Update quantity
- [ ] Checkout flow
- [ ] Cart persistence (localStorage)
- [ ] Auth persistence (localStorage)
- [ ] Toast notifications
- [ ] Redirect logic

---

## 📊 Progress Tracking

### Overall Progress: 80%

```
████████████████░░░░ 80%
```

### Breakdown:

| Category | Progress | Status |
|----------|----------|--------|
| Context Creation | 100% | ✅ Complete |
| Core Pages Migration | 60% | 🟡 In Progress |
| Components Migration | 50% | 🟡 In Progress |
| Redirect Logic | 100% | ✅ Complete |
| Documentation | 100% | ✅ Complete |
| Testing | 0% | ⬜ Not started |

---

## 🎯 Next Steps

### Priority 1: Complete Migration
1. Update `HomePage.jsx`
2. Update `CheckoutPage.jsx`
3. Update `Header.jsx`
4. Update `AdminLayout.jsx`
5. Update `BookCard.jsx`

### Priority 2: Cleanup
1. Delete `authStore.js`
2. Delete `cartStore.js`
3. Run linter
4. Fix any errors

### Priority 3: Testing
1. Run all test cases from `TEST_REDIRECT_FLOW.md`
2. Verify cart persistence
3. Verify auth persistence
4. Test mobile responsive

### Priority 4: Documentation
1. Update README.md
2. Add migration guide
3. Document breaking changes

---

## 🔧 Helper Commands

### Find all files using old stores
```bash
# Windows PowerShell
Get-ChildItem -Path src -Recurse -Filter *.jsx | Select-String -Pattern "useAuthStore|useCartStore"

# Linux/Mac
grep -r "useAuthStore\|useCartStore" src/
```

### Check for unused imports
```bash
npm run lint
```

### Test build
```bash
npm run build
```

---

## 📚 Related Documentation

- `REDIRECT_LOGIC_GUIDE.md` - Complete redirect implementation
- `REDIRECT_QUICK_REFERENCE.md` - Quick reference for developers
- `TEST_REDIRECT_FLOW.md` - Testing checklist
- `CART_PAGE_COMPLETE.md` - Cart page implementation
- `CONTEXT_API_GUIDE.md` - Context API usage guide
- `PRODUCT_COMPONENTS_GUIDE.md` - Product components guide

---

## ⚠️ Breaking Changes

### For Developers

If you have custom code using old stores:

**Before:**
```javascript
import { useAuthStore } from './context/authStore';
import { useCartStore } from './context/cartStore';

const user = useAuthStore((state) => state.user);
const addToCart = useCartStore((state) => state.addItem);
```

**After:**
```javascript
import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';

const { user } = useAuth();
const { addToCart } = useCart();
```

### API Changes

| Old API | New API | Notes |
|---------|---------|-------|
| `useAuthStore((state) => state.user)` | `useAuth().user` | Direct destructuring |
| `useAuthStore((state) => state.login)` | `useAuth().login` | Same function signature |
| `useAuthStore((state) => state.logout)` | `useAuth().logout` | Same function signature |
| `useCartStore((state) => state.items)` | `useCart().cartItems` | Renamed from `items` |
| `useCartStore((state) => state.addItem)` | `useCart().addToCart` | Renamed from `addItem` |
| `useCartStore((state) => state.removeItem)` | `useCart().removeFromCart` | Renamed from `removeItem` |
| `useCartStore((state) => state.getTotal)` | `useCart().totalPrice` | Now a state value |

---

## 🎉 Benefits of Context API

### 1. Built-in React Solution
- No external dependencies
- Better tree-shaking
- Smaller bundle size

### 2. Simpler API
- Direct destructuring
- No selector functions
- Clearer code

### 3. Better TypeScript Support
- Type inference works better
- Easier to type
- Better IDE autocomplete

### 4. Easier Testing
- Can mock context easily
- Better test isolation
- Simpler setup

### 5. More Flexible
- Can combine multiple contexts
- Easier to add middleware
- Better for SSR

---

## 📈 Performance Considerations

### Context API vs Zustand

**Context API:**
- ✅ Built-in, no extra bundle
- ✅ Simple for small apps
- ⚠️ Re-renders all consumers on change
- ⚠️ Need optimization for large apps

**Zustand:**
- ✅ Fine-grained subscriptions
- ✅ Better for large apps
- ⚠️ Extra dependency (1.5KB)
- ⚠️ More complex API

**Our Choice:** Context API
- App is small-medium size
- Re-render performance is acceptable
- Simpler code is more maintainable
- Can optimize later if needed

### Optimization Tips

If performance becomes an issue:

1. **Split contexts**
```javascript
// Instead of one large context
<AuthContext>
  <CartContext>
    <ToastContext>
      <App />
```

2. **Use React.memo**
```javascript
export default React.memo(ProductCard);
```

3. **Use useMemo for expensive calculations**
```javascript
const totalPrice = useMemo(
  () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
  [cartItems]
);
```

---

## ✅ Success Criteria

Migration is complete when:

- ✅ All files use new Context API
- ✅ No `useAuthStore` or `useCartStore` imports
- ✅ Old store files deleted
- ✅ All tests pass
- ✅ No console errors
- ✅ Cart persists across refresh
- ✅ Auth persists across refresh
- ✅ Redirect logic works
- ✅ Toast notifications work
- ✅ Mobile responsive

---

**Last Updated:** Feb 13, 2026  
**Next Review:** After completing Priority 1 tasks

🚀 **Let's complete this migration!**
