import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Filter, X, ChevronDown, Star } from 'lucide-react';
import { BookCard } from '../components/common';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { productService, categoryService } from '../services/api';

const ProductListPage = () => {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500000 });
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0
  });

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Build params từ filters
        const params = {
          page: pagination.currentPage,
          limit: 12,
          sort: sortBy,
          minPrice: priceRange.min,
          maxPrice: priceRange.max,
        };

        if (selectedCategories.length > 0) {
          params.categories = selectedCategories.join(',');
        }

        if (selectedRating > 0) {
          params.minRating = selectedRating;
        }

        // Fetch books và categories song song
        const [booksData, categoriesData] = await Promise.all([
          productService.getAll(params),
          categoryService.getAll()
        ]);

        setBooks(booksData.data?.books || []);
        setPagination({
          currentPage: booksData.data?.currentPage || 1,
          totalPages: booksData.data?.totalPages || 1,
          totalItems: booksData.data?.totalItems || 0
        });

        // Format categories với count
        const formattedCategories = categoriesData.data?.map(cat => ({
          ...cat,
          count: cat.productCount || 0
        })) || [];
        setCategories(formattedCategories);

      } catch (error) {
        console.error('Error fetching products:', error);
        setBooks([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCategories, priceRange, selectedRating, sortBy, pagination.currentPage]);

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
    setPagination(prev => ({ ...prev, currentPage: 1 })); // Reset về trang 1
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange({ min: 0, max: 500000 });
    setSelectedRating(0);
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center justify-between">
          <span>Danh Mục</span>
          {selectedCategories.length > 0 && (
            <button
              onClick={() => setSelectedCategories([])}
              className="text-sm text-red-500 hover:text-red-600"
            >
              Xóa
            </button>
          )}
        </h3>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {categories.map(category => (
            <label
              key={category.id}
              className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category.id)}
                onChange={() => handleCategoryToggle(category.id)}
                className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
              />
              <span className="flex-1 text-sm text-gray-700">{category.name}</span>
              <span className="text-xs text-gray-500">({category.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t pt-6">
        <h3 className="font-bold text-lg mb-4">Khoảng Giá</h3>
        <div className="space-y-4">
          {/* Price Slider */}
          <div>
            <input
              type="range"
              min="0"
              max="500000"
              step="10000"
              value={priceRange.max}
              onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
          </div>

          {/* Min-Max Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-600 mb-1 block">Từ</label>
              <input
                type="number"
                value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="0đ"
              />
            </div>
            <div>
              <label className="text-xs text-gray-600 mb-1 block">Đến</label>
              <input
                type="number"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="500,000đ"
              />
            </div>
          </div>

          {/* Quick Price Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setPriceRange({ min: 0, max: 50000 })}
              className="px-3 py-1 text-xs border border-gray-300 rounded-full hover:bg-primary-50 hover:border-primary-500 transition"
            >
              Dưới 50K
            </button>
            <button
              onClick={() => setPriceRange({ min: 50000, max: 100000 })}
              className="px-3 py-1 text-xs border border-gray-300 rounded-full hover:bg-primary-50 hover:border-primary-500 transition"
            >
              50K - 100K
            </button>
            <button
              onClick={() => setPriceRange({ min: 100000, max: 200000 })}
              className="px-3 py-1 text-xs border border-gray-300 rounded-full hover:bg-primary-50 hover:border-primary-500 transition"
            >
              100K - 200K
            </button>
            <button
              onClick={() => setPriceRange({ min: 200000, max: 500000 })}
              className="px-3 py-1 text-xs border border-gray-300 rounded-full hover:bg-primary-50 hover:border-primary-500 transition"
            >
              Trên 200K
            </button>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="border-t pt-6">
        <h3 className="font-bold text-lg mb-4">Đánh Giá</h3>
        <div className="space-y-2">
          {[5, 4, 3].map(rating => (
            <button
              key={rating}
              onClick={() => setSelectedRating(rating)}
              className={`w-full flex items-center space-x-2 p-2 rounded-lg transition ${
                selectedRating === rating
                  ? 'bg-primary-50 border-2 border-primary-500'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-700">từ {rating} sao</span>
            </button>
          ))}
        </div>
      </div>

      {/* Clear All Button */}
      <button
        onClick={clearFilters}
        className="w-full py-2 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition font-medium"
      >
        Xóa tất cả bộ lọc
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {loading && <Loading fullScreen />}
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-primary-500">Trang chủ</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Tất cả sách</span>
        </div>

        {/* Page Title & Stats */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tất Cả Sách</h1>
          <p className="text-gray-600">Tìm thấy {pagination.totalItems} sản phẩm</p>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-4">
          <Button
            onClick={() => setShowMobileFilters(true)}
            variant="outline"
            className="w-full"
          >
            <Filter size={18} className="mr-2" />
            Bộ lọc & Sắp xếp
          </Button>
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-xl flex items-center">
                  <Filter size={20} className="mr-2" />
                  Bộ Lọc
                </h2>
              </div>
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile Filter Modal */}
          {showMobileFilters && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
              <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl overflow-y-auto">
                <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
                  <h2 className="font-bold text-xl">Bộ Lọc</h2>
                  <button onClick={() => setShowMobileFilters(false)}>
                    <X size={24} />
                  </button>
                </div>
                <div className="p-6">
                  <FilterSidebar />
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1">
            {/* Sort Bar */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span className="font-medium">Sắp xếp:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSortBy('newest')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    sortBy === 'newest'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Mới nhất
                </button>
                <button
                  onClick={() => setSortBy('price-asc')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    sortBy === 'price-asc'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Giá: Thấp → Cao
                </button>
                <button
                  onClick={() => setSortBy('price-desc')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    sortBy === 'price-desc'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Giá: Cao → Thấp
                </button>
                <button
                  onClick={() => setSortBy('popular')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    sortBy === 'popular'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Bán chạy
                </button>
              </div>
            </div>

            {/* Books Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {books.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm nào</p>
                </div>
              ) : (
                books.map(book => (
                  <Link key={book.id} to={`/books/${book.id}`}>
                    <BookCard book={book} />
                  </Link>
                ))
              )}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setPagination(prev => ({ ...prev, currentPage: Math.max(1, prev.currentPage - 1) }))}
                    disabled={pagination.currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Trước
                  </button>
                  {[...Array(pagination.totalPages)].map((_, index) => {
                    const page = index + 1;
                    // Show first 5 pages or pages around current
                    if (page <= 5 || Math.abs(page - pagination.currentPage) <= 1 || page === pagination.totalPages) {
                      return (
                        <button
                          key={page}
                          onClick={() => setPagination(prev => ({ ...prev, currentPage: page }))}
                          className={`px-4 py-2 rounded-lg transition ${
                            page === pagination.currentPage
                              ? 'bg-primary-500 text-white'
                              : 'border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (page === 6 && pagination.currentPage > 7) {
                      return <span key={page} className="px-2">...</span>;
                    }
                    return null;
                  })}
                  <button 
                    onClick={() => setPagination(prev => ({ ...prev, currentPage: Math.min(prev.totalPages, prev.currentPage + 1) }))}
                    disabled={pagination.currentPage === pagination.totalPages}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Sau
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;