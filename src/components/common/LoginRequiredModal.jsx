import React from 'react';
import { X, Lock, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const LoginRequiredModal = ({ isOpen, onClose, redirectTo = '/checkout' }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogin = () => {
    // Redirect to login với parameter redirect
    navigate(`/login?redirect=${redirectTo}`);
  };

  const handleRegister = () => {
    // Redirect to register với parameter redirect
    navigate(`/register?redirect=${redirectTo}`);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scale-up">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X size={20} className="text-gray-600" />
          </button>

          {/* Content */}
          <div className="p-8 text-center">
            {/* Icon */}
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
                  <Lock size={40} className="text-primary-500" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                  <ShoppingCart size={20} className="text-white" />
                </div>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Yêu cầu đăng nhập
            </h2>

            {/* Description */}
            <p className="text-gray-600 mb-6">
              Bạn cần đăng nhập để tiếp tục thanh toán. 
              Giỏ hàng của bạn sẽ được giữ nguyên sau khi đăng nhập.
            </p>

            {/* Benefits */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Lợi ích khi đăng nhập:
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Theo dõi đơn hàng dễ dàng</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Lưu địa chỉ giao hàng</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Nhận ưu đãi độc quyền</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Giỏ hàng được đồng bộ</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleLogin}
                className="w-full"
                size="lg"
              >
                Đăng nhập ngay
              </Button>

              <Button
                onClick={handleRegister}
                variant="outline"
                className="w-full"
                size="lg"
              >
                Tạo tài khoản mới
              </Button>

              <button
                onClick={onClose}
                className="w-full text-sm text-gray-600 hover:text-gray-800 py-2"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginRequiredModal;
