import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { MapPin, Phone, User, Mail, CreditCard, Truck, Check, AlertCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { orderService } from '../services/api';

const CheckoutPage = () => {
  const navigate = useNavigate();
  
  // ============================================
  // CONTEXT HOOKS
  // ============================================
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { success, error: showError } = useToast();
  
  // ============================================
  // FORM STATE
  // ============================================
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: '',
    city: '',
    district: '',
    ward: '',
    note: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ============================================
  // PRICING CALCULATIONS
  // ============================================
  const SHIPPING_FEE = 30000;
  const FREE_SHIPPING_THRESHOLD = 500000;
  const subtotal = totalPrice;
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shippingFee;

  // ============================================
  // AUTO-FILL USER INFO
  // ============================================
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || prev.fullName,
        phone: user.phone || prev.phone,
        email: user.email || prev.email,
      }));
    }
  }, [user]);

  // Vietnamese cities
  const cities = [
    'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ',
    'An Giang', 'Bà Rịa - Vũng Tàu', 'Bắc Giang', 'Bắc Kạn', 'Bạc Liêu',
    'Bắc Ninh', 'Bến Tre', 'Bình Định', 'Bình Dương', 'Bình Phước',
    'Bình Thuận', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Đắk Nông',
  ];

  // ============================================
  // EMPTY CART CHECK
  // ============================================
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
        <Card className="text-center py-12 max-w-md mx-4" padding="lg">
          <AlertCircle size={64} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Giỏ hàng trống</h2>
          <p className="text-gray-600 mb-6">
            Bạn cần thêm sản phẩm vào giỏ hàng trước khi thanh toán
          </p>
          <Link to="/books">
            <Button>Tiếp tục mua sắm</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Vui lòng nhập họ tên';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Vui lòng nhập số điện thoại';
    } else if (!/^[0-9]{10,11}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Vui lòng nhập địa chỉ';
    }

    if (!formData.city) {
      newErrors.city = 'Vui lòng chọn Tỉnh/Thành phố';
    }

    if (!formData.district.trim()) {
      newErrors.district = 'Vui lòng nhập Quận/Huyện';
    }

    if (!formData.ward.trim()) {
      newErrors.ward = 'Vui lòng nhập Phường/Xã';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ============================================
  // HANDLE ORDER SUBMISSION
  // ============================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      showError('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    // Check authentication (double check)
    if (!isAuthenticated) {
      showError('Bạn cần đăng nhập để đặt hàng!');
      navigate('/login?redirect=/checkout');
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('📦 Creating order...');
      
      // ============================================
      // PREPARE ORDER DATA
      // ============================================
      const orderData = {
        items: cartItems.map(item => ({
          bookId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        shippingInfo: {
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          district: formData.district,
          ward: formData.ward,
          note: formData.note
        },
        paymentMethod: paymentMethod,
        subtotal: subtotal,
        shippingFee: shippingFee,
        total: total
      };

      console.log('📤 Order data:', orderData);

      // ============================================
      // CALL API TO CREATE ORDER
      // ============================================
      // Token will be automatically added by axios interceptor
      const response = await orderService.create(orderData);
      
      console.log('✅ Order created successfully:', response.data);

      // ============================================
      // CLEAR CART
      // ============================================
      clearCart();

      // ============================================
      // SHOW SUCCESS & REDIRECT
      // ============================================
      success('Đặt hàng thành công! Cảm ơn bạn đã mua hàng.');
      
      // Redirect to order success page with order ID
      const orderId = response.data?.orderId || response.data?._id;
      navigate(`/order-success?orderId=${orderId}`);
      
    } catch (error) {
      console.error('❌ Order error:', error);
      showError(error.message || 'Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-primary-500">Trang chủ</Link>
          <span className="mx-2">/</span>
          <Link to="/cart" className="hover:text-primary-500">Giỏ hàng</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Thanh toán</span>
        </div>

        {/* Page Title */}
        <h1 className="text-3xl font-bold mb-8 text-gray-900">Thanh toán</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side - Shipping & Payment Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Information */}
              <Card padding="lg">
                <div className="flex items-center space-x-2 mb-6">
                  <Truck className="text-primary-500" size={24} />
                  <h2 className="text-xl font-bold text-gray-900">Thông tin giao hàng</h2>
                </div>

                <div className="space-y-4">
                  {/* Full Name & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Họ và tên"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Nguyễn Văn A"
                      icon={User}
                      error={errors.fullName}
                      required
                    />
                    <Input
                      label="Số điện thoại"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="0912345678"
                      icon={Phone}
                      error={errors.phone}
                      required
                    />
                  </div>

                  {/* Email */}
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="example@email.com"
                    icon={Mail}
                    error={errors.email}
                    required
                  />

                  {/* Address */}
                  <Input
                    label="Địa chỉ"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Số nhà, tên đường"
                    icon={MapPin}
                    error={errors.address}
                    required
                  />

                  {/* City, District, Ward */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tỉnh/Thành phố <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.city ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Chọn Tỉnh/TP</option>
                        {cities.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                      {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
                    </div>

                    <Input
                      label="Quận/Huyện"
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      placeholder="Quận/Huyện"
                      error={errors.district}
                      required
                    />

                    <Input
                      label="Phường/Xã"
                      name="ward"
                      value={formData.ward}
                      onChange={handleInputChange}
                      placeholder="Phường/Xã"
                      error={errors.ward}
                      required
                    />
                  </div>

                  {/* Note */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ghi chú (tùy chọn)
                    </label>
                    <textarea
                      name="note"
                      value={formData.note}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                  </div>
                </div>
              </Card>

              {/* Payment Method */}
              <Card padding="lg">
                <div className="flex items-center space-x-2 mb-6">
                  <CreditCard className="text-primary-500" size={24} />
                  <h2 className="text-xl font-bold text-gray-900">Phương thức thanh toán</h2>
                </div>

                <div className="space-y-3">
                  {/* COD */}
                  <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition ${
                    paymentMethod === 'cod' ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 text-primary-500 focus:ring-primary-500"
                    />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900">Thanh toán khi nhận hàng (COD)</span>
                        {paymentMethod === 'cod' && <Check className="text-primary-500" size={20} />}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        Thanh toán bằng tiền mặt khi nhận hàng
                      </p>
                    </div>
                  </label>

                  {/* Bank Transfer */}
                  <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition ${
                    paymentMethod === 'bank' ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={paymentMethod === 'bank'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 text-primary-500 focus:ring-primary-500"
                    />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900">Chuyển khoản ngân hàng</span>
                        {paymentMethod === 'bank' && <Check className="text-primary-500" size={20} />}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        Chuyển khoản qua QR Code hoặc số tài khoản
                      </p>
                    </div>
                  </label>

                  {/* Bank Transfer Details */}
                  {paymentMethod === 'bank' && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h3 className="font-semibold text-gray-900 mb-3">Thông tin chuyển khoản:</h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        {/* Bank Info */}
                        <div className="space-y-2 text-sm">
                          <p><strong>Ngân hàng:</strong> Vietcombank</p>
                          <p><strong>Số tài khoản:</strong> 1234567890</p>
                          <p><strong>Chủ tài khoản:</strong> BOOKSTORE COMPANY</p>
                          <p><strong>Nội dung:</strong> <span className="text-primary-600 font-semibold">BOOKSTORE {Date.now()}</span></p>
                          <p><strong>Số tiền:</strong> <span className="text-red-600 font-bold">{total.toLocaleString('vi-VN')}đ</span></p>
                        </div>

                        {/* QR Code */}
                        <div className="flex flex-col items-center justify-center bg-white p-4 rounded-lg">
                          <img
                            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=VietcomBank|1234567890|BOOKSTORE"
                            alt="QR Code"
                            className="w-48 h-48 mb-2"
                          />
                          <p className="text-xs text-gray-600 text-center">Quét mã QR để thanh toán</p>
                        </div>
                      </div>

                      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800">
                          ⚠️ <strong>Lưu ý:</strong> Đơn hàng sẽ được xử lý sau khi chúng tôi xác nhận thanh toán thành công.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Right Side - Order Summary */}
            <div>
              <div className="sticky top-24">
                <Card padding="lg" className="shadow-lg">
                  <h2 className="text-xl font-bold mb-6 text-gray-900">Đơn hàng của bạn</h2>

                  {/* Items List */}
                  <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <img
                          src={item.image || 'https://placehold.co/60x90/0056e0/white?text=Book'}
                          alt={item.title}
                          className="w-12 h-16 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.title}</p>
                          <p className="text-xs text-gray-600">x{item.quantity}</p>
                          <p className="text-sm font-semibold text-primary-500">
                            {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="space-y-3 pt-4 border-t">
                    <div className="flex justify-between text-gray-700">
                      <span>Tạm tính:</span>
                      <span className="font-semibold">{subtotal.toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Phí vận chuyển:</span>
                      <span className="font-semibold">
                        {shippingFee === 0 ? (
                          <span className="text-green-600">Miễn phí</span>
                        ) : (
                          `${shippingFee.toLocaleString('vi-VN')}đ`
                        )}
                      </span>
                    </div>
                    <div className="border-t-2 pt-3 flex justify-between items-center">
                      <span className="font-bold text-lg">Tổng cộng:</span>
                      <span className="font-bold text-2xl text-primary-500">
                        {total.toLocaleString('vi-VN')}đ
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full mt-6"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span>Đang xử lý...</span>
                    ) : (
                      <span>Đặt hàng</span>
                    )}
                  </Button>

                  {/* Back to Cart */}
                  <Link to="/cart">
                    <Button variant="outline" className="w-full mt-3">
                      ← Quay lại giỏ hàng
                    </Button>
                  </Link>

                  {/* Security Note */}
                  <div className="mt-6 pt-6 border-t text-center">
                    <p className="text-xs text-gray-600">
                      Thông tin của bạn được bảo mật<br />
                      Đặt hàng đồng nghĩa với việc bạn đồng ý với điều khoản sử dụng
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;