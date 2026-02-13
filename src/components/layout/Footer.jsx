import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Send, BookOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="w-8 h-8 text-primary-400" />
              <span className="text-2xl font-bold text-white">BookStore</span>
            </div>
            <p className="text-sm mb-6 text-gray-400 leading-relaxed">
              Cửa hàng sách trực tuyến hàng đầu Việt Nam với hàng ngàn đầu sách chất lượng. 
              Mang tri thức đến mọi người, mọi lúc, mọi nơi.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary-500 rounded-lg transition-all duration-300 group">
                <Facebook size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary-500 rounded-lg transition-all duration-300 group">
                <Twitter size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary-500 rounded-lg transition-all duration-300 group">
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-primary-500 rounded-lg transition-all duration-300 group">
                <Youtube size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Danh Mục</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/category/kinh-te" className="hover:text-primary-400 transition flex items-center group">
                  <span className="mr-2 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Kinh tế
                </Link>
              </li>
              <li>
                <Link to="/category/van-hoc" className="hover:text-primary-400 transition flex items-center group">
                  <span className="mr-2 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Văn học
                </Link>
              </li>
              <li>
                <Link to="/category/thieu-nhi" className="hover:text-primary-400 transition flex items-center group">
                  <span className="mr-2 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Thiếu nhi
                </Link>
              </li>
              <li>
                <Link to="/category/ky-nang-song" className="hover:text-primary-400 transition flex items-center group">
                  <span className="mr-2 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Kỹ năng sống
                </Link>
              </li>
              <li>
                <Link to="/category/cong-nghe" className="hover:text-primary-400 transition flex items-center group">
                  <span className="mr-2 text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  Công nghệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Hỗ Trợ</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="hover:text-primary-400 transition">
                  Về chúng tôi
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-primary-400 transition">
                  Chính sách giao hàng
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-primary-400 transition">
                  Chính sách đổi trả
                </Link>
              </li>
              <li>
                <Link to="/payment" className="hover:text-primary-400 transition">
                  Phương thức thanh toán
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary-400 transition">
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary-400 transition">
                  Câu hỏi thường gặp
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Liên Hệ</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-primary-400" />
                <span>123 Đường ABC, Quận 1, TP.HCM, Việt Nam</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0 text-primary-400" />
                <a href="tel:1900123456" className="hover:text-primary-400 transition">
                  1900 1234
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="flex-shrink-0 text-primary-400" />
                <a href="mailto:support@bookstore.vn" className="hover:text-primary-400 transition">
                  support@bookstore.vn
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3">Nhận tin mới</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email của bạn"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-primary-500 text-sm"
                />
                <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-r-lg transition">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-400">
              <span className="font-semibold text-white">Phương thức thanh toán:</span>
              <div className="flex items-center gap-3 mt-2">
                <div className="bg-white px-3 py-1 rounded text-xs font-bold text-gray-800">VISA</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-bold text-gray-800">MASTERCARD</div>
                <div className="bg-red-600 px-3 py-1 rounded text-xs font-bold text-white">MOMO</div>
                <div className="bg-blue-600 px-3 py-1 rounded text-xs font-bold text-white">VNPAY</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-bold text-gray-800">COD</div>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              <span className="font-semibold text-white">Vận chuyển:</span>
              <div className="flex items-center gap-3 mt-2">
                <div className="bg-orange-500 px-3 py-1 rounded text-xs font-bold text-white">GHTK</div>
                <div className="bg-red-500 px-3 py-1 rounded text-xs font-bold text-white">GHN</div>
                <div className="bg-blue-500 px-3 py-1 rounded text-xs font-bold text-white">Viettel Post</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>&copy; 2026 BookStore. All rights reserved. Made with ❤️ in Vietnam.</p>
            <div className="flex items-center gap-6">
              <Link to="/terms" className="hover:text-primary-400 transition">
                Điều khoản
              </Link>
              <Link to="/privacy" className="hover:text-primary-400 transition">
                Bảo mật
              </Link>
              <Link to="/sitemap" className="hover:text-primary-400 transition">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
