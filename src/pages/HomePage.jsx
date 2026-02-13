import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star, TrendingUp, Heart, Zap } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { useCartStore } from '../context/cartStore';
import { productService, categoryService } from '../services/api';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredBook, setHoveredBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bestSellers, setBestSellers] = useState([]);
  const [categories, setCategories] = useState([]);
  const addToCart = useCartStore((state) => state.addItem);

  // Hero Slides Data
  const heroSlides = [
    {
      id: 1,
      title: 'Khám Phá Tri Thức Mới',
      subtitle: 'Hàng ngàn đầu sách chất lượng với ưu đãi đặc biệt',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&h=500&fit=crop',
      cta: 'Khám phá ngay',
      link: '/books',
      bgColor: 'from-blue-600 to-blue-800'
    },
    {
      id: 2,
      title: 'Sale Sốc 50% Tất Cả Sách',
      subtitle: 'Cơ hội vàng để sở hữu sách yêu thích',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=500&fit=crop',
      cta: 'Mua ngay',
      link: '/deals',
      bgColor: 'from-red-600 to-red-800'
    },
    {
      id: 3,
      title: 'Sách Mới 2026',
      subtitle: 'Cập nhật những đầu sách mới nhất',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&h=500&fit=crop',
      cta: 'Xem ngay',
      link: '/new-arrivals',
      bgColor: 'from-green-600 to-green-800'
    }
  ];

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch categories và best sellers song song
        const [categoriesData, bestSellersData] = await Promise.all([
          categoryService.getAll(),
          productService.getBestSellers(8)
        ]);

        // Map categories với icons và colors
        const categoryIcons = ['💼', '📚', '🎨', '🎯', '💻', '🧠', '🔬', '🍳'];
        const categoryColors = [
          'bg-blue-100 text-blue-600',
          'bg-purple-100 text-purple-600',
          'bg-pink-100 text-pink-600',
          'bg-green-100 text-green-600',
          'bg-indigo-100 text-indigo-600',
          'bg-orange-100 text-orange-600',
          'bg-cyan-100 text-cyan-600',
          'bg-yellow-100 text-yellow-600'
        ];

        const formattedCategories = categoriesData.data?.map((cat, index) => ({
          ...cat,
          icon: categoryIcons[index % categoryIcons.length],
          color: categoryColors[index % categoryColors.length]
        })) || [];

        setCategories(formattedCategories);
        setBestSellers(bestSellersData.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback to mock data if API fails
        setCategories([
          { id: 1, name: 'Kinh tế', icon: '💼', slug: 'kinh-te', color: 'bg-blue-100 text-blue-600' },
          { id: 2, name: 'Văn học', icon: '📚', slug: 'van-hoc', color: 'bg-purple-100 text-purple-600' },
          { id: 3, name: 'Thiếu nhi', icon: '🎨', slug: 'thieu-nhi', color: 'bg-pink-100 text-pink-600' },
          { id: 4, name: 'Kỹ năng sống', icon: '🎯', slug: 'ky-nang-song', color: 'bg-green-100 text-green-600' },
          { id: 5, name: 'Công nghệ', icon: '💻', slug: 'cong-nghe', color: 'bg-indigo-100 text-indigo-600' },
          { id: 6, name: 'Tâm lý', icon: '🧠', slug: 'tam-ly', color: 'bg-orange-100 text-orange-600' },
        ]);
        setBestSellers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (book) => {
    addToCart(book);
    // TODO: Show toast notification
    alert(`Đã thêm "${book.title}" vào giỏ hàng!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Loading State */}
      {loading && <Loading fullScreen />}

      {/* Hero Section - Slider */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden bg-gray-900">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor} opacity-90`} />
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl text-white">
                  <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 text-gray-100">
                    {slide.subtitle}
                  </p>
                  <Link to={slide.link}>
                    <Button size="lg" variant="secondary" className="text-lg px-8 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
                      {slide.cta} →
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-sm p-3 rounded-full transition"
        >
          <ChevronLeft size={28} className="text-white" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-sm p-3 rounded-full transition"
        >
          <ChevronRight size={28} className="text-white" />
        </button>

        {/* Slider Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
            Khám Phá Theo Thể Loại
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group"
              >
                <div className={`${category.color} rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer`}>
                  <div className="text-4xl mb-2">{category.icon}</div>
                  <p className="font-semibold text-sm">{category.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-8 h-8 text-primary-500" />
              <h2 className="text-3xl font-bold text-gray-900">Sách Bán Chạy</h2>
            </div>
            <Link to="/bestsellers">
              <Button variant="ghost" className="text-primary-500 font-semibold">
                Xem tất cả →
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bestSellers.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">Không có sản phẩm nào</p>
              </div>
            ) : (
              bestSellers.map((book) => (
              <div
                key={book.id}
                className="group relative"
                onMouseEnter={() => setHoveredBook(book.id)}
                onMouseLeave={() => setHoveredBook(null)}
              >
                <Card 
                  padding="none" 
                  className="overflow-hidden transition-all duration-300 hover:shadow-2xl"
                >
                  {/* Book Image */}
                  <div className="relative overflow-hidden aspect-[2/3] bg-gray-100">
                    <img 
                      src={book.image} 
                      alt={book.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-2 left-2 space-y-2">
                      {book.discount && (
                        <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold shadow-lg">
                          -{book.discount}%
                        </span>
                      )}
                      {book.isBestSeller && (
                        <span className="bg-yellow-500 text-white px-2 py-1 rounded-md text-xs font-bold shadow-lg flex items-center space-x-1">
                          <Zap size={12} />
                          <span>Best</span>
                        </span>
                      )}
                    </div>

                    {/* Wishlist Button */}
                    <button className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50">
                      <Heart size={18} className="text-gray-600 hover:text-red-500 transition" />
                    </button>

                    {/* Add to Cart Button - Hiện khi hover */}
                    <div className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300 ${
                      hoveredBook === book.id ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                    }`}>
                      <Button 
                        onClick={() => handleAddToCart(book)}
                        className="w-full bg-primary-500 hover:bg-primary-600 text-white shadow-lg"
                        size="sm"
                      >
                        Thêm vào giỏ
                      </Button>
                    </div>
                  </div>

                  {/* Book Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-base mb-1 line-clamp-2 group-hover:text-primary-600 transition h-12">
                      {book.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-2 line-clamp-1">
                      {book.author}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={14} 
                            className={`${i < Math.floor(book.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-600">
                        {book.rating} ({book.reviewCount})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div>
                        {book.originalPrice && (
                          <span className="text-gray-400 line-through text-sm mr-2">
                            {book.originalPrice.toLocaleString('vi-VN')}đ
                          </span>
                        )}
                        <div className="text-red-600 font-bold text-lg">
                          {book.price.toLocaleString('vi-VN')}đ
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))
            )}
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-primary-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Đăng ký nhận ưu đãi đặc biệt
          </h2>
          <p className="text-xl mb-8 text-primary-50">
            Nhận ngay voucher 100K cho đơn hàng đầu tiên
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Email của bạn"
              className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button size="lg" variant="secondary" className="px-8 rounded-full shadow-xl">
              Đăng ký
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
