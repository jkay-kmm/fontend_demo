import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Tag } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import LoginRequiredModal from '../components/common/LoginRequiredModal';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, totalPrice, totalItems, updateQuantity, removeFromCart, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { success, error: showError } = useToast();
  
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [voucherCode, setVoucherCode] = useState('');

  // Shipping calculation
  const SHIPPING_FEE = 30000;
  const FREE_SHIPPING_THRESHOLD = 500000;
  const shippingFee = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const finalTotal = totalPrice + shippingFee;

  // Handle proceed to checkout
  const handleProceedToCheckout = () => {
    // Kiểm tra giỏ hàng có sản phẩm không
    if (cartItems.length === 0) {
      showError('Giỏ hàng trống. Vui lòng thêm sản phẩm!');
      return;
    }

    // Kiểm tra authentication
    if (!isAuthenticated) {
      // Chưa đăng nhập → Hiển thị modal
      setShowLoginModal(true);
    } else {
      // Đã đăng nhập → Chuyển sang checkout
      navigate('/checkout');
    }
  };

  // Handle remove item
  const handleRemoveItem = (productId, productTitle) => {
    if (window.confirm(`Bạn có chắc muốn xóa "${productTitle}" khỏi giỏ hàng?`)) {
      removeFromCart(productId);
      success('Đã xóa sản phẩm khỏi giỏ hàng');
    }
  };

  // Handle clear cart
  const handleClearCart = () => {
    if (window.confirm('Bạn có chắc muốn xóa toàn bộ giỏ hàng?')) {
      clearCart();
      success('Đã xóa toàn bộ giỏ hàng');
    }
  };

  // Handle apply voucher
  const handleApplyVoucher = () => {
    if (!voucherCode.trim()) {
      showError('Vui lòng nhập mã giảm giá');
      return;
    }
    // TODO: Call API to validate voucher
    showError('Mã giảm giá không hợp lệ hoặc đã hết hạn');
  };

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
        <Card className="text-center py-16 max-w-md mx-4" padding="lg">
          <div className="mb-6">
            <ShoppingBag size={80} className="text-gray-300 mx-auto" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Giỏ hàng trống
          </h2>
          <p className="text-gray-600 mb-8">
            Bạn chưa có sản phẩm nào trong giỏ hàng. 
            Hãy khám phá và thêm sách yêu thích của bạn!
          </p>
          <Link to="/books">
            <Button size="lg" className="px-8">
              <ShoppingBag size={20} className="mr-2" />
              Khám phá sách ngay
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-primary-500">Trang chủ</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Giỏ hàng</span>
        </div>

        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Giỏ hàng của bạn
            </h1>
            <p className="text-gray-600">
              {totalItems} sản phẩm trong giỏ hàng
            </p>
          </div>
          
          <Link to="/books">
            <Button variant="ghost" className="flex items-center gap-2">
              <ArrowLeft size={20} />
              Tiếp tục mua sắm
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items - Left Side */}
          <div className="lg:col-span-2 space-y-4">
            {/* Clear Cart Button */}
            <div className="flex justify-end">
              <button
                onClick={handleClearCart}
                className="text-sm text-red-500 hover:text-red-700 font-medium"
              >
                Xóa tất cả
              </button>
            </div>

            {/* Cart Items List */}
            {cartItems.map((item) => (
              <Card key={item.id} padding="lg" className="hover:shadow-lg transition">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <Link to={`/books/${item.id}`} className="flex-shrink-0">
                    <img
                      src={item.image || 'https://placehold.co/120x180/0056e0/white?text=No+Image'}
                      alt={item.title}
                      className="w-24 h-36 object-cover rounded-lg hover:opacity-80 transition"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link to={`/books/${item.id}`}>
                      <h3 className="font-semibold text-lg text-gray-900 mb-1 hover:text-primary-600 transition line-clamp-2">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-gray-600 text-sm mb-3">{item.author}</p>

                    {/* Price */}
                    <p className="text-red-600 font-bold text-xl mb-4">
                      {item.price.toLocaleString('vi-VN')}đ
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border-2 border-gray-300 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 transition"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={18} className={item.quantity <= 1 ? 'text-gray-300' : 'text-gray-700'} />
                        </button>
                        <span className="px-6 py-2 font-semibold text-gray-900 min-w-[60px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 transition"
                        >
                          <Plus size={18} className="text-gray-700" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveItem(item.id, item.title)}
                        className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium transition"
                      >
                        <Trash2 size={18} />
                        <span className="text-sm">Xóa</span>
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm text-gray-600 mb-1">Thành tiền</p>
                    <p className="text-xl font-bold text-gray-900">
                      {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary - Right Side (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Voucher Card */}
              <Card padding="lg">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Tag size={20} className="text-primary-500" />
                  Mã giảm giá
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    placeholder="Nhập mã giảm giá"
                    className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 transition"
                  />
                  <Button onClick={handleApplyVoucher} variant="outline">
                    Áp dụng
                  </Button>
                </div>
              </Card>

              {/* Order Summary Card */}
              <Card padding="lg">
                <h3 className="font-bold text-lg mb-4">Tóm tắt đơn hàng</h3>

                <div className="space-y-3 mb-4">
                  {/* Subtotal */}
                  <div className="flex justify-between text-gray-700">
                    <span>Tạm tính ({totalItems} sản phẩm)</span>
                    <span className="font-semibold">
                      {totalPrice.toLocaleString('vi-VN')}đ
                    </span>
                  </div>

                  {/* Shipping */}
                  <div className="flex justify-between text-gray-700">
                    <span>Phí vận chuyển</span>
                    <span className="font-semibold">
                      {shippingFee === 0 ? (
                        <span className="text-green-600">Miễn phí</span>
                      ) : (
                        `${shippingFee.toLocaleString('vi-VN')}đ`
                      )}
                    </span>
                  </div>

                  {/* Free shipping progress */}
                  {totalPrice < FREE_SHIPPING_THRESHOLD && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-xs text-blue-700 mb-2">
                        Mua thêm{' '}
                        <span className="font-bold">
                          {(FREE_SHIPPING_THRESHOLD - totalPrice).toLocaleString('vi-VN')}đ
                        </span>
                        {' '}để được miễn phí vận chuyển
                      </p>
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${(totalPrice / FREE_SHIPPING_THRESHOLD) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Divider */}
                  <div className="border-t border-gray-200 pt-3">
                    {/* Total */}
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">Tổng cộng</span>
                      <span className="text-2xl font-bold text-red-600">
                        {finalTotal.toLocaleString('vi-VN')}đ
                      </span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  onClick={handleProceedToCheckout}
                  className="w-full"
                  size="lg"
                >
                  <ShoppingBag size={20} className="mr-2" />
                  Tiến hành thanh toán
                </Button>

                {/* Security Info */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    🔒 Thanh toán an toàn & bảo mật
                  </p>
                </div>
              </Card>

              {/* Payment Methods */}
              <Card padding="lg">
                <h4 className="font-semibold text-sm text-gray-700 mb-3">
                  Phương thức thanh toán
                </h4>
                <div className="flex items-center gap-2 flex-wrap">
                  <img src="https://placehold.co/60x40/e0e0e0/666?text=COD" alt="COD" className="h-8 border rounded" />
                  <img src="https://placehold.co/60x40/e0e0e0/666?text=VISA" alt="Visa" className="h-8 border rounded" />
                  <img src="https://placehold.co/60x40/e0e0e0/666?text=ATM" alt="ATM" className="h-8 border rounded" />
                  <img src="https://placehold.co/60x40/e0e0e0/666?text=MOMO" alt="Momo" className="h-8 border rounded" />
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card padding="lg" className="text-center">
            <div className="text-primary-500 mb-3">
              <ShoppingBag size={32} className="mx-auto" />
            </div>
            <h4 className="font-semibold mb-2">Miễn phí vận chuyển</h4>
            <p className="text-sm text-gray-600">
              Cho đơn hàng từ 500.000đ
            </p>
          </Card>

          <Card padding="lg" className="text-center">
            <div className="text-primary-500 mb-3">
              <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold mb-2">Đổi trả trong 7 ngày</h4>
            <p className="text-sm text-gray-600">
              Nếu sản phẩm có vấn đề
            </p>
          </Card>

          <Card padding="lg" className="text-center">
            <div className="text-primary-500 mb-3">
              <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h4 className="font-semibold mb-2">Thanh toán an toàn</h4>
            <p className="text-sm text-gray-600">
              Bảo mật thông tin 100%
            </p>
          </Card>
        </div>
      </div>

      {/* Login Required Modal */}
      <LoginRequiredModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        redirectTo="/checkout"
      />
    </div>
  );
};

export default CartPage;
