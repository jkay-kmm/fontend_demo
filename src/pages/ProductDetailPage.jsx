import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { Star, Heart, Share2, Minus, Plus, ShoppingCart, Zap, Check, Truck, Shield, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { productService, reviewService } from '../services/api';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedBooks, setRelatedBooks] = useState([]);
  
  // Context hooks
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { success, error: showError } = useToast();

  // Fetch book details
  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        setLoading(true);
        
        // Fetch book details, reviews, and related books
        const [bookData, reviewsData, relatedData] = await Promise.all([
          productService.getById(id),
          reviewService.getByBook(id, { limit: 5 }),
          productService.getRelated(id, 6)
        ]);

        setBook(bookData.data);
        setReviews(reviewsData.data || []);
        setRelatedBooks(relatedData.data || []);
      } catch (error) {
        console.error('Error fetching book details:', error);
        // Nếu không tìm thấy sách, redirect về trang danh sách
        if (error.response?.status === 404) {
          alert('Không tìm thấy sản phẩm');
          navigate('/books');
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBookDetails();
    }
  }, [id, navigate]);

  // Show loading state
  if (loading) {
    return <Loading fullScreen />;
  }

  // Show not found if book is null
  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Không tìm thấy sản phẩm</h2>
          <Link to="/books">
            <Button>Quay lại danh sách</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= (book.stock || 99)) {
      setQuantity(newQuantity);
    }
  };

  // Add to Cart - Không cần đăng nhập
  const handleAddToCart = () => {
    try {
      addToCart(book, quantity);
      success(`Đã thêm ${quantity} cuốn "${book.title}" vào giỏ hàng!`);
    } catch (err) {
      showError('Không thể thêm vào giỏ hàng. Vui lòng thử lại!');
      console.error('Error adding to cart:', err);
    }
  };

  // Buy Now - Cần kiểm tra đăng nhập
  const handleBuyNow = () => {
    try {
      // Thêm vào giỏ hàng trước
      addToCart(book, quantity);
      
      // Kiểm tra đăng nhập
      if (!isAuthenticated) {
        // Chưa đăng nhập → Redirect to Login với param redirect
        success('Vui lòng đăng nhập để tiếp tục thanh toán');
        navigate(`/login?redirect=/checkout`);
      } else {
        // Đã đăng nhập → Redirect to Checkout
        success(`Đã thêm ${quantity} cuốn vào giỏ hàng!`);
        navigate('/checkout');
      }
    } catch (err) {
      showError('Không thể thực hiện. Vui lòng thử lại!');
      console.error('Error in buy now:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-primary-500">Trang chủ</Link>
          <span className="mx-2">/</span>
          <Link to="/books" className="hover:text-primary-500">Sách</Link>
          <span className="mx-2">/</span>
          <Link to={`/category/${book.category}`} className="hover:text-primary-500">{book.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">{book.title}</span>
        </div>

        {/* Main Product Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Images */}
            <div>
              {/* Main Image */}
              <div className="mb-4 relative group">
                <div className="aspect-[2/3] overflow-hidden rounded-lg bg-gray-100">
                  <img
                    src={book.images[selectedImage]}
                    alt={book.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Discount Badge */}
                {book.discount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-lg font-bold shadow-lg">
                    -{book.discount}%
                  </div>
                )}

                {/* Wishlist & Share */}
                <div className="absolute top-4 right-4 space-y-2">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`p-3 rounded-full shadow-lg backdrop-blur-sm transition ${
                      isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-red-50'
                    }`}
                  >
                    <Heart size={20} className={isWishlisted ? 'fill-current' : ''} />
                  </button>
                  <button className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-gray-100 transition">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-3">
                {book.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-[2/3] overflow-hidden rounded-lg border-2 transition ${
                      selectedImage === index
                        ? 'border-primary-500 ring-2 ring-primary-200'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={image} alt={`${book.title} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Info */}
            <div>
              {/* Title & Author */}
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <Link to={`/author/${book.author}`} className="text-primary-500 hover:text-primary-600">
                  Tác giả: <span className="font-semibold">{book.author}</span>
                </Link>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">Đã bán: <strong>{book.soldCount.toLocaleString()}</strong></span>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6 pb-6 border-b">
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-gray-900 mr-2">{book.rating}</span>
                  <div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={`${i < Math.floor(book.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-600">{book.reviewCount} đánh giá</p>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6 bg-gray-50 p-4 rounded-lg">
                <div className="flex items-baseline space-x-3 mb-2">
                  <span className="text-4xl font-bold text-red-600">
                    {book.price.toLocaleString('vi-VN')}đ
                  </span>
                  {book.originalPrice && (
                    <span className="text-xl text-gray-400 line-through">
                      {book.originalPrice.toLocaleString('vi-VN')}đ
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">
                  Tiết kiệm: <strong className="text-red-600">{(book.originalPrice - book.price).toLocaleString('vi-VN')}đ</strong>
                </p>
              </div>

              {/* Short Description */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                {book.shortDescription}
              </p>

              {/* Features */}
              <div className="mb-6 space-y-2">
                {book.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Check size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Quantity & Actions */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Số lượng:</label>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="p-3 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Minus size={18} />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(book.stock, parseInt(e.target.value) || 1)))}
                      className="w-16 text-center font-semibold focus:outline-none"
                      min="1"
                      max={book.stock}
                    />
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= book.stock}
                      className="p-3 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <span className="text-sm text-gray-600">
                    Còn lại: <strong className="text-red-600">{book.stock}</strong> sản phẩm
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  variant="outline"
                  className="text-primary-500 border-2 border-primary-500 hover:bg-primary-50 flex items-center justify-center space-x-2"
                >
                  <ShoppingCart size={20} />
                  <span>Thêm vào giỏ</span>
                </Button>
                <Button
                  onClick={handleBuyNow}
                  size="lg"
                  className="bg-primary-500 hover:bg-primary-600 flex items-center justify-center space-x-2"
                >
                  <Zap size={20} />
                  <span>Mua ngay</span>
                </Button>
              </div>

              {/* Policies */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg">
                  <Truck size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">Miễn phí vận chuyển</p>
                    <p className="text-gray-600 text-xs">Đơn từ 300K</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2 p-3 bg-green-50 rounded-lg">
                  <Shield size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">Chính hãng 100%</p>
                    <p className="text-gray-600 text-xs">Cam kết</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2 p-3 bg-orange-50 rounded-lg">
                  <RotateCcw size={18} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">Đổi trả trong 7 ngày</p>
                    <p className="text-gray-600 text-xs">Miễn phí</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2 p-3 bg-purple-50 rounded-lg">
                  <Check size={18} className="text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">Hàng có sẵn</p>
                    <p className="text-gray-600 text-xs">Giao nhanh 2-3 ngày</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          {/* Tab Headers */}
          <div className="border-b">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('description')}
                className={`py-4 font-semibold transition relative ${
                  activeTab === 'description'
                    ? 'text-primary-500 border-b-2 border-primary-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Mô tả chi tiết
              </button>
              <button
                onClick={() => setActiveTab('specifications')}
                className={`py-4 font-semibold transition relative ${
                  activeTab === 'specifications'
                    ? 'text-primary-500 border-b-2 border-primary-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Thông tin kỹ thuật
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-4 font-semibold transition relative ${
                  activeTab === 'reviews'
                    ? 'text-primary-500 border-b-2 border-primary-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Đánh giá ({book.reviewCount})
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                  {book.description}
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Tác giả:</span>
                    <span className="text-gray-700">{book.author}</span>
                  </div>
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Nhà xuất bản:</span>
                    <span className="text-gray-700">{book.publisher}</span>
                  </div>
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Năm xuất bản:</span>
                    <span className="text-gray-700">{book.publishYear}</span>
                  </div>
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Số trang:</span>
                    <span className="text-gray-700">{book.pages} trang</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Định dạng:</span>
                    <span className="text-gray-700">{book.format}</span>
                  </div>
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Ngôn ngữ:</span>
                    <span className="text-gray-700">{book.language}</span>
                  </div>
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Mã ISBN:</span>
                    <span className="text-gray-700">{book.isbn}</span>
                  </div>
                  <div className="flex border-b py-2">
                    <span className="font-semibold w-40">Kích thước:</span>
                    <span className="text-gray-700">{book.dimensions}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                {/* Rating Summary */}
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-gray-900 mb-2">{book.rating}</div>
                      <div className="flex items-center justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={20}
                            className={`${i < Math.floor(book.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">{book.reviewCount} đánh giá</p>
                    </div>
                    <div className="flex-1 w-full">
                      {[5, 4, 3, 2, 1].map(star => (
                        <div key={star} className="flex items-center space-x-3 mb-2">
                          <span className="text-sm w-8">{star} sao</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-yellow-400 h-2 rounded-full"
                              style={{ width: `${(star / 5) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600 w-12 text-right">
                            {Math.floor((star / 5) * book.reviewCount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-6">
                  {reviews.map(review => (
                    <div key={review.id} className="border-b pb-6">
                      <div className="flex items-start space-x-4">
                        <img src={review.avatar} alt={review.user} className="w-10 h-10 rounded-full" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold text-gray-900">{review.user}</p>
                              <p className="text-xs text-gray-500">{review.date}</p>
                            </div>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={14}
                                  className={`${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-700 mb-3">{review.comment}</p>
                          <button className="text-sm text-gray-500 hover:text-primary-500">
                            👍 Hữu ích ({review.helpful})
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Write Review Button */}
                <div className="mt-6 text-center">
                  <Button variant="outline">Viết đánh giá của bạn</Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Books */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Sách Cùng Thể Loại</h2>
          <div className="relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedBooks.map(relatedBook => (
                <Link key={relatedBook.id} to={`/books/${relatedBook.id}`}>
                  <Card hover padding="none" className="overflow-hidden">
                    <div className="aspect-[2/3] overflow-hidden">
                      <img
                        src={relatedBook.image}
                        alt={relatedBook.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">{relatedBook.title}</h3>
                      <p className="text-gray-600 text-xs mb-2 line-clamp-1">{relatedBook.author}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-red-600 font-bold">
                          {relatedBook.price.toLocaleString('vi-VN')}đ
                        </span>
                        <div className="flex items-center text-xs">
                          <Star size={12} className="fill-yellow-400 text-yellow-400" />
                          <span className="ml-1">{relatedBook.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;