import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, BookOpen, Menu, ChevronDown, X } from 'lucide-react';
import { useCartStore } from '../../context/cartStore';
import { useAuthStore } from '../../context/authStore';
import Button from '../common/Button';

const Header = () => {
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const { user, isAuthenticated, logout } = useAuthStore();

  const categories = [
    { id: 1, name: 'Kinh tế', slug: 'kinh-te' },
    { id: 2, name: 'Văn học', slug: 'van-hoc' },
    { id: 3, name: 'Thiếu nhi', slug: 'thieu-nhi' },
    { id: 4, name: 'Kỹ năng sống', slug: 'ky-nang-song' },
    { id: 5, name: 'Công nghệ', slug: 'cong-nghe' },
    { id: 6, name: 'Tâm lý', slug: 'tam-ly' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // TODO: Navigate to search results
      console.log('Search:', searchQuery);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 transition-shadow duration-300">
      <div className="container mx-auto px-4">
        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <BookOpen className="w-9 h-9 text-primary-500 group-hover:text-primary-600 transition" />
            <span className="text-2xl font-bold text-primary-500 group-hover:text-primary-600 transition">
              BookStore
            </span>
          </Link>

          {/* Search Bar - Large and Rounded */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-3xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm sách, tác giả, ISBN..."
                className="w-full px-6 py-3 pl-12 pr-4 border-2 border-gray-200 rounded-full focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all text-gray-700 text-base"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={22} />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            {/* Cart */}
            <Link to="/cart" className="relative group">
              <div className="p-2 hover:bg-gray-100 rounded-full transition">
                <ShoppingCart size={26} className="text-gray-700 group-hover:text-primary-500 transition" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>

            {/* User Account */}
            {isAuthenticated && user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition">
                  <div className="w-9 h-9 rounded-full bg-primary-500 text-white flex items-center justify-center font-semibold">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <ChevronDown size={16} className="text-gray-600 hidden lg:block" />
                </button>
                
                {/* User Dropdown */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Tài khoản
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Đơn hàng
                  </Link>
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
                    Đăng xuất
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login">
                <Button size="md" className="hidden md:flex items-center space-x-2">
                  <User size={18} />
                  <span>Đăng nhập</span>
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="hidden md:flex items-center space-x-8 pb-3 border-t pt-3">
          <Link to="/" className="text-gray-700 font-medium hover:text-primary-500 transition">
            Trang chủ
          </Link>
          
          {/* Categories Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setShowCategoriesDropdown(true)}
            onMouseLeave={() => setShowCategoriesDropdown(false)}
          >
            <button className="flex items-center space-x-1 text-gray-700 font-medium hover:text-primary-500 transition">
              <span>Thể loại</span>
              <ChevronDown size={16} className={`transition-transform ${showCategoriesDropdown ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Dropdown Menu */}
            {showCategoriesDropdown && (
              <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 border border-gray-100">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/category/${category.slug}`}
                    className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/bestsellers" className="text-gray-700 font-medium hover:text-primary-500 transition">
            Bán chạy
          </Link>
          <Link to="/new-arrivals" className="text-gray-700 font-medium hover:text-primary-500 transition">
            Mới ra mắt
          </Link>
          <Link to="/deals" className="text-red-500 font-semibold hover:text-red-600 transition">
            Khuyến mãi 🔥
          </Link>
        </nav>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t py-4 space-y-2">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm..."
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              </div>
            </form>

            <Link to="/" className="block py-2 text-gray-700 hover:text-primary-500">
              Trang chủ
            </Link>
            <div className="space-y-1">
              <p className="py-2 font-semibold text-gray-900">Thể loại</p>
              {categories.map((cat) => (
                <Link key={cat.id} to={`/category/${cat.slug}`} className="block py-2 pl-4 text-gray-600 hover:text-primary-500">
                  {cat.name}
                </Link>
              ))}
            </div>
            <Link to="/bestsellers" className="block py-2 text-gray-700 hover:text-primary-500">
              Bán chạy
            </Link>
            <Link to="/new-arrivals" className="block py-2 text-gray-700 hover:text-primary-500">
              Mới ra mắt
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
