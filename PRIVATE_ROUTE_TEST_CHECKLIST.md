# ✅ PRIVATE ROUTE & CHECKOUT - TEST CHECKLIST

## 🎯 Quick Verification (10 minutes)

### Test 1: Guest User Checkout Flow
```
⬜ 1. Clear localStorage (F12 → Application → Clear all)
⬜ 2. Go to /books
⬜ 3. Add 2-3 products to cart
⬜ 4. Click cart icon → Go to /cart
⬜ 5. Click "Tiến hành thanh toán"
⬜ 6. Modal appears: "Yêu cầu đăng nhập"
⬜ 7. Click "Đăng nhập ngay"
⬜ 8. URL: /login?redirect=/checkout
⬜ 9. Blue banner appears
⬜ 10. Login: user@gmail.com / 123456
⬜ 11. Auto-redirects to /checkout
⬜ 12. Form auto-fills: name, phone, email ✓
⬜ 13. Fill: address, city, district, ward
⬜ 14. Select payment method
⬜ 15. Click "Đặt hàng"
⬜ 16. Toast: "Đặt hàng thành công!"
⬜ 17. Redirects to /order-success?orderId=...
⬜ 18. Success page displays with order ID
⬜ 19. Cart is empty (check cart icon badge)

✅ PASS  ❌ FAIL
```

---

### Test 2: Direct Checkout Access (Not Logged In)
```
⬜ 1. Logout (if logged in)
⬜ 2. Navigate directly to /checkout
⬜ 3. PrivateRoute loading spinner appears briefly
⬜ 4. Redirects to /login?redirect=/checkout
⬜ 5. Console log: "🔒 PrivateRoute: User not authenticated"
⬜ 6. Console log: "📍 Current location: /checkout"
⬜ 7. Login
⬜ 8. Auto-redirects to /checkout
⬜ 9. CheckoutPage renders

✅ PASS  ❌ FAIL
```

---

### Test 3: Logged-in User Checkout
```
⬜ 1. Login first
⬜ 2. Add products to cart
⬜ 3. Go to /cart
⬜ 4. Click "Tiến hành thanh toán"
⬜ 5. NO modal appears
⬜ 6. Direct redirect to /checkout
⬜ 7. Form auto-filled with user info
⬜ 8. Fill shipping address
⬜ 9. Submit order
⬜ 10. Success page displays

✅ PASS  ❌ FAIL
```

---

### Test 4: Order Success Page Protection
```
⬜ 1. Logout
⬜ 2. Navigate to /order-success?orderId=123
⬜ 3. PrivateRoute blocks access
⬜ 4. Redirects to /login
⬜ 5. Login
⬜ 6. Manually go to /order-success?orderId=123
⬜ 7. Page displays with order ID

✅ PASS  ❌ FAIL
```

---

## 🔍 Detailed Tests

### Test 5: Form Auto-fill
```
⬜ 1. Login as user@gmail.com
⬜ 2. Go to /checkout
⬜ 3. Check form fields:
   ⬜ Full name: Auto-filled ✓
   ⬜ Phone: Auto-filled ✓
   ⬜ Email: Auto-filled ✓
   ⬜ Address: Empty (as expected)
   ⬜ City: Empty (as expected)

✅ PASS  ❌ FAIL
```

---

### Test 6: Form Validation
```
⬜ 1. Go to /checkout (logged in)
⬜ 2. Leave all fields empty
⬜ 3. Click "Đặt hàng"
⬜ 4. Error messages appear:
   ⬜ "Vui lòng nhập địa chỉ"
   ⬜ "Vui lòng chọn Tỉnh/Thành phố"
   ⬜ "Vui lòng nhập Quận/Huyện"
   ⬜ "Vui lòng nhập Phường/Xã"
⬜ 5. Toast: "Vui lòng điền đầy đủ thông tin!"

✅ PASS  ❌ FAIL
```

---

### Test 7: Empty Cart Checkout
```
⬜ 1. Clear cart
⬜ 2. Go to /checkout directly
⬜ 3. PrivateRoute allows access (logged in)
⬜ 4. CheckoutPage shows empty cart message
⬜ 5. "Giỏ hàng trống" card displays
⬜ 6. "Tiếp tục mua sắm" button visible

✅ PASS  ❌ FAIL
```

---

### Test 8: Order Creation API
```
⬜ 1. Open DevTools → Network tab
⬜ 2. Go to /checkout (with items in cart)
⬜ 3. Fill form
⬜ 4. Click "Đặt hàng"
⬜ 5. Check Network:
   ⬜ POST /api/orders
   ⬜ Status: 201 Created
   ⬜ Request headers: Authorization: Bearer ...
   ⬜ Response: { orderId: "...", ... }
⬜ 6. Console logs:
   ⬜ "📦 Creating order..."
   ⬜ "📤 Order data: {...}"
   ⬜ "✅ Order created successfully: {...}"

✅ PASS  ❌ FAIL
```

---

### Test 9: Cart Cleared After Order
```
⬜ 1. Add 3 products to cart
⬜ 2. Note cart badge count (e.g., "3")
⬜ 3. Go to checkout
⬜ 4. Submit order
⬜ 5. Success page displays
⬜ 6. Check cart icon badge: "0" or hidden
⬜ 7. Go to /cart
⬜ 8. Empty cart message displays

✅ PASS  ❌ FAIL
```

---

### Test 10: Success Page Animation
```
⬜ 1. Complete an order
⬜ 2. On success page, check:
   ⬜ Green checkmark icon visible
   ⬜ Ping animation (pulsing circle)
   ⬜ Order ID displayed: #ABC123
   ⬜ Order status timeline:
      ⬜ "Đơn hàng đã được tiếp nhận" (green check)
      ⬜ "Đang chuẩn bị hàng" (blue icon)
      ⬜ "Thông báo qua email" (gray icon)
   ⬜ "Xem đơn hàng" button
   ⬜ "Về trang chủ" button
   ⬜ "Tiếp tục mua sắm" link

✅ PASS  ❌ FAIL
```

---

## 🐛 Debug Checks

### Console Logs

**PrivateRoute:**
```javascript
// When not authenticated:
"🔒 PrivateRoute: User not authenticated"
"📍 Current location: /checkout"
"🔄 Redirecting to: /login?redirect=/checkout"

// When authenticated:
"✅ PrivateRoute: User authenticated, rendering children"
```

**CheckoutPage:**
```javascript
// On submit:
"📦 Creating order..."
"📤 Order data: {...}"
"✅ Order created successfully: {...}"

// On error:
"❌ Order error: {...}"
```

---

### localStorage Check

```javascript
// In browser console
console.log('Token:', localStorage.getItem('token'));
console.log('User:', JSON.parse(localStorage.getItem('user')));
console.log('Cart:', localStorage.getItem('guest_cart'));
```

---

### Network Check

**Order Creation Request:**
```
POST http://localhost:5000/api/orders
Headers:
  Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  Content-Type: application/json
Body:
  {
    "items": [...],
    "shippingInfo": {...},
    "paymentMethod": "cod",
    "total": 220000
  }
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "orderId": "ABC123",
    "_id": "507f1f77bcf86cd799439011",
    "status": "Processing"
  }
}
```

---

## 📱 Mobile Tests

### Test 11: Mobile Checkout
```
⬜ 1. Open DevTools (F12)
⬜ 2. Toggle device toolbar (Ctrl+Shift+M)
⬜ 3. Select "iPhone 12 Pro"
⬜ 4. Repeat Test 1 (Guest User Checkout)
⬜ 5. Check:
   ⬜ Form fields stack vertically
   ⬜ Buttons full-width on mobile
   ⬜ Order summary sticky on mobile
   ⬜ No horizontal scroll
   ⬜ Touch targets large enough

✅ PASS  ❌ FAIL
```

---

### Test 12: Mobile Success Page
```
⬜ 1. Mobile view (iPhone 12 Pro)
⬜ 2. Complete order
⬜ 3. Success page displays
⬜ 4. Check:
   ⬜ Animation visible
   ⬜ Order ID readable
   ⬜ Timeline stacks vertically
   ⬜ Buttons stack vertically
   ⬜ No layout issues

✅ PASS  ❌ FAIL
```

---

## ⚠️ Common Issues

### Issue 1: Redirect not working
```
❌ Symptom: After login, stays on login page
✅ Check: URL has ?redirect parameter
✅ Check: searchParams.get('redirect') returns value
✅ Check: navigate() is called with correct path
✅ Solution: Verify LoginPage redirect logic
```

---

### Issue 2: Form not auto-filling
```
❌ Symptom: Form fields empty after login
✅ Check: user object in AuthContext
✅ Check: useEffect dependency array
✅ Check: user.name, user.phone, user.email exist
✅ Solution: Verify AuthContext returns user data
```

---

### Issue 3: Order creation fails
```
❌ Symptom: Error when clicking "Đặt hàng"
✅ Check: Token in localStorage
✅ Check: Network request has Authorization header
✅ Check: Backend is running
✅ Check: API endpoint correct
✅ Solution: Verify token and backend connection
```

---

### Issue 4: Cart not cleared
```
❌ Symptom: Cart still has items after order
✅ Check: clearCart() is called
✅ Check: CartContext clearCart function
✅ Check: localStorage guest_cart removed
✅ Solution: Verify clearCart implementation
```

---

### Issue 5: Success page not showing order ID
```
❌ Symptom: Order ID is "undefined"
✅ Check: URL has ?orderId parameter
✅ Check: searchParams.get('orderId')
✅ Check: API response has orderId field
✅ Solution: Verify API response structure
```

---

## 📊 Test Results Summary

| Test Case | Status | Notes |
|-----------|--------|-------|
| 1. Guest User Checkout | ⬜ | |
| 2. Direct Checkout Access | ⬜ | |
| 3. Logged-in User Checkout | ⬜ | |
| 4. Success Page Protection | ⬜ | |
| 5. Form Auto-fill | ⬜ | |
| 6. Form Validation | ⬜ | |
| 7. Empty Cart Checkout | ⬜ | |
| 8. Order Creation API | ⬜ | |
| 9. Cart Cleared | ⬜ | |
| 10. Success Page Animation | ⬜ | |
| 11. Mobile Checkout | ⬜ | |
| 12. Mobile Success Page | ⬜ | |

**Legend:**
- ⬜ Not tested
- ✅ Pass
- ❌ Fail

---

## ✅ Success Criteria

All items must pass:

```
⬜ All 12 test cases pass
⬜ No console errors
⬜ No network errors
⬜ Cart persists across login
⬜ Form auto-fills correctly
⬜ Order created successfully
⬜ Cart cleared after order
⬜ Success page displays
⬜ Mobile responsive
⬜ PrivateRoute blocks unauthorized access
⬜ Redirect flow works smoothly
⬜ Toast notifications work
```

---

## 🎉 Final Verification

```
⬜ All tests pass
⬜ All debug checks pass
⬜ Mobile works
⬜ No errors
⬜ Documentation reviewed

✅ PRIVATE ROUTE & CHECKOUT VERIFIED!
```

---

**Date:** _____________  
**Tester:** _____________  
**Status:** ⬜ PASS  ⬜ FAIL

**Notes:**
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________
