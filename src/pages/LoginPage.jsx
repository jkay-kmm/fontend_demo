import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email là bắt buộc';
    if (!emailRegex.test(email)) return 'Email không hợp lệ';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Mật khẩu là bắt buộc';
    if (password.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
    return '';
  };

  // Handle field blur for validation
  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    
    if (field === 'email') {
      const error = validateEmail(email);
      setErrors({ ...errors, email: error });
    } else if (field === 'password') {
      const error = validatePassword(password);
      setErrors({ ...errors, password: error });
    }
  };

  // Handle input change
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (touched.email) {
      setErrors({ ...errors, email: validateEmail(value) });
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (touched.password) {
      setErrors({ ...errors, password: validatePassword(value) });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all as touched
    setTouched({ email: true, password: true });
    
    // Validate all fields
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    
    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      return;
    }

    setLoading(true);
    setApiError('');
    
    try {
      // ============================================
      // BƯỚC 1: Gọi API đăng nhập
      // ============================================
      const response = await authService.login({ email, password });
      
      // ============================================
      // BƯỚC 2: Lưu token và user vào AuthContext
      // ============================================
      // AuthContext sẽ tự động lưu vào localStorage
      login(response.data.token, response.data.user);
      
      // ============================================
      // BƯỚC 3: Xử lý Redirect Logic
      // ============================================
      // Lấy redirect URL từ query parameter
      // Ví dụ: /login?redirect=/checkout → redirectUrl = '/checkout'
      const redirectUrl = searchParams.get('redirect');
      
      console.log('🔄 Redirect URL:', redirectUrl || 'None (go to home)');
      
      if (redirectUrl) {
        // Có redirect URL → Chuyển tới đó
        // Use case: User từ Cart → Login → Checkout
        console.log('✅ Redirecting to:', redirectUrl);
        navigate(redirectUrl);
      } else {
        // Không có redirect URL → Về trang chủ
        console.log('✅ Redirecting to home');
        navigate('/');
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      setApiError(error.message || 'Email hoặc mật khẩu không đúng. Vui lòng thử lại!');
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`Đăng nhập bằng ${provider} - Tính năng đang phát triển`);
  };

  // Get input border color based on validation state
  const getInputStyle = (field) => {
    if (!touched[field]) return 'border-gray-300';
    if (errors[field]) return 'border-red-500';
    return 'border-green-500';
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          <div className="max-w-md">
            {/* Book Illustration */}
            <div className="mb-8">
              <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=400&fit=crop"
                alt="Books"
                className="rounded-2xl shadow-2xl"
              />
            </div>

            {/* Quote */}
            <blockquote className="space-y-4">
              <p className="text-2xl font-serif italic leading-relaxed">
                "Một cuốn sách là một giấc mơ mà bạn cầm trong tay."
              </p>
              <footer className="text-primary-200">
                — Neil Gaiman
              </footer>
            </blockquote>

            {/* Features */}
            <div className="mt-12 space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="flex-shrink-0" />
                <span>Hàng ngàn đầu sách chất lượng</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="flex-shrink-0" />
                <span>Giao hàng nhanh toàn quốc</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="flex-shrink-0" />
                <span>Ưu đãi đặc biệt cho thành viên</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="max-w-md w-full">
          {/* Redirect Notice */}
          {searchParams.get('redirect') && (
            <div className="mb-6 bg-blue-50 border-2 border-blue-200 rounded-lg p-4 animate-fade-in">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-sm font-semibold text-blue-900 mb-1">
                    Yêu cầu đăng nhập
                  </p>
                  <p className="text-xs text-blue-700">
                    Bạn cần đăng nhập để tiếp tục thanh toán. Sau khi đăng nhập, bạn sẽ được chuyển về trang thanh toán.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Đăng nhập</h1>
            <p className="text-gray-600">Chào mừng bạn quay trở lại BookStore!</p>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => handleSocialLogin('Google')}
              className="w-full flex items-center justify-center space-x-3 px-4 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
              <span>Đăng nhập bằng Google</span>
            </button>

            <button
              onClick={() => handleSocialLogin('Facebook')}
              className="w-full flex items-center justify-center space-x-3 px-4 py-3 border-2 border-blue-600 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Đăng nhập bằng Facebook</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gray-50 text-gray-500">Hoặc đăng nhập bằng email</span>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  onBlur={() => handleBlur('email')}
                  placeholder="example@email.com"
                  className={`w-full pl-10 pr-10 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition ${getInputStyle('email')}`}
                />
                {touched.email && !errors.email && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
                )}
                {touched.email && errors.email && (
                  <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500" size={20} />
                )}
              </div>
              {touched.email && errors.email && (
                <p className="mt-1 text-sm text-red-500 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.email}
                </p>
              )}
              {touched.email && !errors.email && email && (
                <p className="mt-1 text-sm text-green-500 flex items-center">
                  <CheckCircle size={14} className="mr-1" />
                  Email hợp lệ
                </p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mật khẩu <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={handlePasswordChange}
                  onBlur={() => handleBlur('password')}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition ${getInputStyle('password')}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {touched.password && errors.password && (
                <p className="mt-1 text-sm text-red-500 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.password}
                </p>
              )}
              {touched.password && !errors.password && password && (
                <p className="mt-1 text-sm text-green-500 flex items-center">
                  <CheckCircle size={14} className="mr-1" />
                  Mật khẩu hợp lệ
                </p>
              )}
            </div>

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500" />
                <span className="ml-2 text-gray-600">Ghi nhớ đăng nhập</span>
              </label>
              <Link to="/forgot-password" className="text-primary-500 hover:text-primary-600 font-medium">
                Quên mật khẩu?
              </Link>
            </div>

            {/* Submit Error */}
            {apiError && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start">
                <AlertCircle className="flex-shrink-0 mr-2 mt-0.5" size={18} />
                <span>{apiError}</span>
              </div>
            )}

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full" 
              size="lg"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang đăng nhập...
                </span>
              ) : (
                'Đăng nhập'
              )}
            </Button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Chưa có tài khoản?{' '}
              <Link to="/register" className="text-primary-500 font-semibold hover:text-primary-600">
                Đăng ký ngay
              </Link>
            </p>
          </div>

          {/* Terms */}
          <p className="mt-6 text-center text-xs text-gray-500">
            Bằng việc đăng nhập, bạn đồng ý với{' '}
            <Link to="/terms" className="text-primary-500 hover:underline">Điều khoản dịch vụ</Link>
            {' '}và{' '}
            <Link to="/privacy" className="text-primary-500 hover:underline">Chính sách bảo mật</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
