import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * PrivateRoute Component
 * 
 * Bảo vệ các route yêu cầu authentication.
 * Nếu user chưa đăng nhập → Redirect to /login với redirect parameter
 * Nếu user đã đăng nhập → Render children
 * 
 * Usage:
 * <PrivateRoute>
 *   <CheckoutPage />
 * </PrivateRoute>
 */
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // ============================================
  // LOADING STATE
  // ============================================
  // Đợi AuthContext load xong từ localStorage
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mb-4"></div>
          <p className="text-gray-600">Đang kiểm tra xác thực...</p>
        </div>
      </div>
    );
  }

  // ============================================
  // AUTHENTICATION CHECK
  // ============================================
  if (!isAuthenticated) {
    // ❌ Chưa đăng nhập
    // → Redirect to /login với redirect parameter
    // → Sau khi login xong sẽ quay lại trang này
    
    console.log('🔒 PrivateRoute: User not authenticated');
    console.log('📍 Current location:', location.pathname);
    console.log('🔄 Redirecting to: /login?redirect=' + location.pathname);

    return (
      <Navigate 
        to={`/login?redirect=${location.pathname}`} 
        replace 
      />
    );
  }

  // ============================================
  // AUTHENTICATED - RENDER CHILDREN
  // ============================================
  // ✅ Đã đăng nhập → Render nội dung
  console.log('✅ PrivateRoute: User authenticated, rendering children');
  
  return children;
};

export default PrivateRoute;
