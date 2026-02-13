import React, { useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, Home, ShoppingBag } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useAuth } from '../context/AuthContext';

/**
 * OrderSuccessPage
 * 
 * Trang hiển thị sau khi đặt hàng thành công.
 * - Hiển thị thông báo thành công
 * - Hiển thị mã đơn hàng
 * - Link đến lịch sử đơn hàng
 * - Link về trang chủ
 */
const OrderSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const orderId = searchParams.get('orderId');

  // ============================================
  // REDIRECT IF NOT AUTHENTICATED
  // ============================================
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // ============================================
  // CONFETTI ANIMATION (Optional)
  // ============================================
  useEffect(() => {
    // Simple confetti effect
    console.log('🎉 Order placed successfully!');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Card */}
          <Card className="text-center shadow-2xl" padding="xl">
            {/* Success Icon */}
            <div className="mb-6 flex justify-center">
              <div className="relative">
                {/* Animated Circle */}
                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
                <div className="relative bg-green-500 rounded-full p-6">
                  <CheckCircle size={64} className="text-white" strokeWidth={2.5} />
                </div>
              </div>
            </div>

            {/* Success Message */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Đặt hàng thành công!
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              Cảm ơn bạn đã mua hàng tại <span className="font-semibold text-primary-600">BookStore</span>
            </p>

            {/* Order ID */}
            {orderId && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <Package className="text-blue-600" size={24} />
                  <p className="text-sm font-medium text-gray-700">Mã đơn hàng của bạn</p>
                </div>
                <p className="text-2xl font-bold text-blue-600 tracking-wider">
                  #{orderId}
                </p>
              </div>
            )}

            {/* Order Info */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-4 text-center">
                Đơn hàng của bạn đang được xử lý
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Đơn hàng đã được tiếp nhận</p>
                    <p className="text-sm text-gray-600">Chúng tôi đã nhận được đơn hàng của bạn</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Package size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Đang chuẩn bị hàng</p>
                    <p className="text-sm text-gray-600">Đơn hàng sẽ được đóng gói và giao đi sớm</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ShoppingBag size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Thông báo qua email</p>
                    <p className="text-sm text-gray-600">Bạn sẽ nhận được email xác nhận đơn hàng</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/orders" className="flex-1 sm:flex-initial">
                <Button variant="primary" className="w-full sm:w-auto px-8">
                  <Package size={20} className="mr-2" />
                  Xem đơn hàng
                </Button>
              </Link>

              <Link to="/" className="flex-1 sm:flex-initial">
                <Button variant="outline" className="w-full sm:w-auto px-8">
                  <Home size={20} className="mr-2" />
                  Về trang chủ
                </Button>
              </Link>
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Bạn có thể theo dõi trạng thái đơn hàng tại trang{' '}
                <Link to="/orders" className="text-primary-600 hover:text-primary-700 font-semibold underline">
                  Lịch sử đơn hàng
                </Link>
              </p>
            </div>
          </Card>

          {/* Continue Shopping */}
          <div className="mt-8 text-center">
            <Link to="/books" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
              <ShoppingBag size={20} />
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
