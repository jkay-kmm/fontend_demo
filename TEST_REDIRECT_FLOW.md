# 🧪 REDIRECT FLOW - TESTING CHECKLIST

## 📋 Pre-Testing Setup

### 1. Start Backend Server
```bash
cd backend
npm run dev
# Server should be running at http://localhost:5000
```

### 2. Start Frontend Server
```bash
cd demo
npm run dev
# Frontend should be running at http://localhost:5173
```

### 3. Seed Database (if needed)
```bash
cd backend
npm run seeder
# Creates test accounts:
# - admin@gmail.com / 123456
# - user@gmail.com / 123456
```

### 4. Clear Browser Data
- Open DevTools (F12)
- Application tab → Clear all storage
- Or use Incognito mode

---

## ✅ Test Case 1: Normal Login (No Redirect)

### Steps:
1. Navigate to `http://localhost:5173/login` directly
2. Fill in credentials:
   - Email: `user@gmail.com`
   - Password: `123456`
3. Click "Đăng nhập"

### Expected Results:
- ✅ Login successful
- ✅ Redirects to `/` (homepage)
- ✅ Header shows user name and cart icon
- ✅ No blue notice banner visible

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 2: Login from Cart (Guest User)

### Steps:
1. **Add products to cart (no login required)**
   - Go to `/books`
   - Hover over any book card
   - Click "Thêm vào giỏ" button
   - Toast: "Đã thêm ... vào giỏ hàng!"
   - Repeat for 2-3 books

2. **Navigate to Cart**
   - Click cart icon in header (should show badge with count)
   - URL: `/cart`
   - Verify cart items are displayed

3. **Try to checkout**
   - Scroll to "Tóm tắt đơn hàng" section
   - Click "Tiến hành thanh toán" button

4. **LoginRequiredModal appears**
   - Modal should slide up
   - Title: "Yêu cầu đăng nhập"
   - Message: "Bạn cần đăng nhập để tiếp tục thanh toán"
   - 3 buttons visible:
     - "Đăng nhập ngay" (primary blue)
     - "Tạo tài khoản mới" (white)
     - "Tiếp tục mua sắm" (gray)

5. **Click "Đăng nhập ngay"**
   - Modal closes
   - Redirects to `/login?redirect=/checkout`
   - URL should show: `http://localhost:5173/login?redirect=/checkout`

6. **Blue notice banner appears**
   - Banner above login form
   - Blue background
   - AlertCircle icon
   - Title: "Yêu cầu đăng nhập"
   - Message: "Bạn cần đăng nhập để tiếp tục thanh toán. Sau khi đăng nhập, bạn sẽ được chuyển về trang thanh toán."

7. **Login**
   - Fill credentials: `user@gmail.com` / `123456`
   - Click "Đăng nhập"

8. **Auto-redirect to checkout**
   - URL changes to `/checkout`
   - Checkout page loads
   - Cart items still present
   - Shipping form visible

### Expected Results:
- ✅ All cart items persist throughout flow
- ✅ Blue notice banner visible on login page
- ✅ Auto-redirect to `/checkout` after login
- ✅ Cart items displayed on checkout page
- ✅ No data loss

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

### Debug Checklist:
- [ ] Check URL parameter: `?redirect=/checkout`
- [ ] Check console logs: "🔄 Redirect URL: /checkout"
- [ ] Check localStorage: `guest_cart` key exists
- [ ] Check cart items count matches

---

## ✅ Test Case 3: Register from Cart (New User)

### Steps:
1. **Repeat steps 1-4 from Test Case 2**
   - Add products to cart
   - Go to cart
   - Click "Tiến hành thanh toán"
   - LoginRequiredModal appears

2. **Click "Tạo tài khoản mới"**
   - Modal closes
   - Redirects to `/register?redirect=/checkout`
   - URL: `http://localhost:5173/register?redirect=/checkout`

3. **Blue notice banner appears**
   - Banner above register form
   - Same style as login page
   - Message: "Tạo tài khoản để tiếp tục thanh toán..."

4. **Fill registration form**
   - Họ tên: `Test User`
   - Email: `testuser@example.com` (unique email)
   - Số điện thoại: `0987654321`
   - Mật khẩu: `123456`
   - Xác nhận mật khẩu: `123456`
   - Check "Tôi đồng ý với điều khoản"

5. **Submit registration**
   - Click "Đăng ký"
   - Loading state appears

6. **Auto-redirect to checkout**
   - Registration successful
   - Auto-login
   - Redirects to `/checkout`
   - Cart items present

### Expected Results:
- ✅ Blue notice banner on register page
- ✅ Registration successful
- ✅ Auto-login after registration
- ✅ Auto-redirect to `/checkout`
- ✅ Cart items persist

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 4: "Mua ngay" from Product Detail (Guest)

### Steps:
1. **Go to product detail**
   - Navigate to `/books`
   - Click on any book card
   - URL: `/books/:id`

2. **Try "Mua ngay" without login**
   - Select quantity (e.g., 2)
   - Click "Mua ngay" button

3. **Toast notification**
   - Toast: "Vui lòng đăng nhập để tiếp tục thanh toán"
   - Product added to cart

4. **Auto-redirect to login**
   - URL: `/login?redirect=/checkout`
   - Blue notice banner visible

5. **Login**
   - Fill credentials
   - Submit

6. **Redirect to checkout**
   - URL: `/checkout`
   - Product in cart
   - Quantity matches selection

### Expected Results:
- ✅ Product added to cart before redirect
- ✅ Toast notification shown
- ✅ Redirect to login with parameter
- ✅ After login, goes to checkout
- ✅ Product present in checkout

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 5: Logged-in User (Direct Checkout)

### Steps:
1. **Login first**
   - Go to `/login`
   - Login with `user@gmail.com` / `123456`
   - Verify logged in (header shows user name)

2. **Add products to cart**
   - Go to `/books`
   - Add 2-3 products

3. **Go to cart**
   - Click cart icon
   - URL: `/cart`

4. **Click "Tiến hành thanh toán"**
   - Button click

### Expected Results:
- ✅ NO modal appears
- ✅ Direct redirect to `/checkout`
- ✅ No login page shown
- ✅ Smooth, fast experience

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 6: "Mua ngay" from Product Detail (Logged-in)

### Steps:
1. **Ensure logged in**
   - Header shows user name

2. **Go to product detail**
   - Navigate to any book
   - URL: `/books/:id`

3. **Click "Mua ngay"**
   - Select quantity
   - Click button

### Expected Results:
- ✅ Toast: "Đã thêm X cuốn vào giỏ hàng!"
- ✅ Direct redirect to `/checkout`
- ✅ No login page
- ✅ Product in checkout

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 7: Cart Persistence Across Login

### Steps:
1. **As guest, add 3 products to cart**
   - Product A: quantity 1
   - Product B: quantity 2
   - Product C: quantity 1

2. **Note cart state**
   - Total items: 4
   - Total price: X VND

3. **Go to cart**
   - Verify all items present

4. **Click "Tiến hành thanh toán"**
   - Modal appears

5. **Login**
   - Go through login flow

6. **Verify cart on checkout page**
   - All 3 products present
   - Quantities match
   - Total price matches

### Expected Results:
- ✅ Cart items persist
- ✅ Quantities unchanged
- ✅ Total price correct
- ✅ No data loss

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 8: URL Parameter Validation

### Steps:
1. **Manually navigate to:**
   - `http://localhost:5173/login?redirect=/checkout`
   - `http://localhost:5173/login?redirect=/profile`
   - `http://localhost:5173/login?redirect=/orders`

2. **Login**

3. **Verify redirect**
   - Should go to specified URL

4. **Try invalid redirect:**
   - `http://localhost:5173/login?redirect=https://evil.com`
   - Should fallback to `/` (home)

### Expected Results:
- ✅ Valid internal paths work
- ✅ External URLs blocked
- ✅ Fallback to home for invalid

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 9: Modal "Tiếp tục mua sắm" Button

### Steps:
1. **Add products to cart (guest)**
2. **Go to cart**
3. **Click "Tiến hành thanh toán"**
4. **Modal appears**
5. **Click "Tiếp tục mua sắm"**

### Expected Results:
- ✅ Modal closes
- ✅ Stays on cart page
- ✅ Cart items still visible
- ✅ No redirect

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## ✅ Test Case 10: Mobile Responsive

### Steps:
1. **Open DevTools**
   - Press F12
   - Toggle device toolbar (Ctrl+Shift+M)
   - Select "iPhone 12 Pro"

2. **Repeat Test Case 2**
   - Add to cart
   - Go to cart
   - Click checkout
   - Modal appears
   - Login flow

### Expected Results:
- ✅ Modal full-screen on mobile
- ✅ Blue notice banner readable
- ✅ Touch targets large enough
- ✅ No horizontal scroll
- ✅ All buttons accessible

### Actual Results:
- [ ] Pass
- [ ] Fail (describe issue):

---

## 🐛 Common Issues & Solutions

### Issue 1: Redirect not working
**Symptoms:** After login, goes to home instead of checkout

**Debug:**
```javascript
// In browser console
const params = new URLSearchParams(window.location.search);
console.log('redirect:', params.get('redirect'));
```

**Solution:**
- Check URL has `?redirect=/checkout`
- Check console logs for "🔄 Redirect URL"
- Verify `searchParams.get('redirect')` is not null

---

### Issue 2: Cart items lost
**Symptoms:** Cart empty after login

**Debug:**
```javascript
// In browser console
console.log('Cart:', localStorage.getItem('guest_cart'));
```

**Solution:**
- Check localStorage has `guest_cart` key
- Verify CartContext loads from localStorage
- Check `useEffect` in CartContext runs

---

### Issue 3: Blue notice not showing
**Symptoms:** No banner on login/register page

**Debug:**
```javascript
// Check URL
console.log(window.location.search); // Should be "?redirect=/checkout"

// Check component
const [searchParams] = useSearchParams();
console.log(searchParams.get('redirect')); // Should be "/checkout"
```

**Solution:**
- Verify URL has query parameter
- Check conditional rendering: `{searchParams.get('redirect') && ...}`
- Verify `useSearchParams` imported correctly

---

### Issue 4: Modal not appearing
**Symptoms:** Clicking checkout does nothing

**Debug:**
```javascript
// In CartPage
console.log('isAuthenticated:', isAuthenticated);
console.log('showLoginModal:', showLoginModal);
```

**Solution:**
- Check `isAuthenticated` is `false`
- Verify `setShowLoginModal(true)` is called
- Check modal `isOpen` prop

---

### Issue 5: Token not saved
**Symptoms:** User logged out after refresh

**Debug:**
```javascript
// Check localStorage
console.log('Token:', localStorage.getItem('token'));
console.log('User:', localStorage.getItem('user'));
```

**Solution:**
- Verify `login()` function saves to localStorage
- Check AuthContext `useEffect` loads from storage
- Verify token format is correct

---

## 📊 Test Results Summary

| Test Case | Status | Notes |
|-----------|--------|-------|
| 1. Normal Login | ⬜ | |
| 2. Login from Cart | ⬜ | |
| 3. Register from Cart | ⬜ | |
| 4. "Mua ngay" (Guest) | ⬜ | |
| 5. Checkout (Logged-in) | ⬜ | |
| 6. "Mua ngay" (Logged-in) | ⬜ | |
| 7. Cart Persistence | ⬜ | |
| 8. URL Validation | ⬜ | |
| 9. Modal Cancel | ⬜ | |
| 10. Mobile Responsive | ⬜ | |

**Legend:**
- ⬜ Not tested
- ✅ Pass
- ❌ Fail

---

## 🎯 Success Criteria

All test cases must pass with:
- ✅ No console errors
- ✅ No data loss
- ✅ Smooth user experience
- ✅ Clear visual feedback
- ✅ Mobile responsive

---

## 📝 Testing Notes

**Tester:** _________________  
**Date:** _________________  
**Browser:** _________________  
**Screen Size:** _________________

**Additional Comments:**
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

---

**Status:** Ready for Testing ✅  
**Date:** Feb 13, 2026
