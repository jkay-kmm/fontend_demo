import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { success } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigation when clicking button
    e.stopPropagation();
    
    try {
      addToCart(product, 1);
      success(`Đã thêm "${product.title}" vào giỏ hàng!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const inCart = isInCart(product.id);
  const quantity = getItemQuantity(product.id);

  // Calculate discount percentage
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/books/${product.id}`}>
      <div className="group relative bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
          <img
            src={product.image || 'https://placehold.co/300x450/0056e0/white?text=No+Image'}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 space-y-2">
            {discountPercent > 0 && (
              <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold shadow-lg">
                -{discountPercent}%
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-yellow-500 text-white px-2 py-1 rounded-md text-xs font-bold shadow-lg block">
                Best Seller
              </span>
            )}
            {product.isNew && (
              <span className="bg-green-500 text-white px-2 py-1 rounded-md text-xs font-bold shadow-lg block">
                New
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button 
            className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // TODO: Add to wishlist
            }}
          >
            <Heart size={18} className="text-gray-600 hover:text-red-500 transition" />
          </button>

          {/* Add to Cart Button - Appears on hover */}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300 translate-y-full group-hover:translate-y-0">
            <button
              onClick={handleAddToCart}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2 shadow-lg transition"
            >
              <ShoppingCart size={18} />
              {inCart ? `Thêm nữa (${quantity})` : 'Thêm vào giỏ'}
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-base mb-1 line-clamp-2 group-hover:text-primary-600 transition h-12">
            {product.title}
          </h3>

          {/* Author */}
          <p className="text-gray-600 text-sm mb-2 line-clamp-1">
            {product.author}
          </p>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={`${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-600">
                {product.rating} {product.reviewCount && `(${product.reviewCount})`}
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-sm mr-2">
                  {product.originalPrice.toLocaleString('vi-VN')}đ
                </span>
              )}
              <div className="text-red-600 font-bold text-lg">
                {product.price.toLocaleString('vi-VN')}đ
              </div>
            </div>
          </div>

          {/* Stock Status */}
          {product.stock !== undefined && (
            <div className="mt-2">
              {product.stock > 0 ? (
                <span className="text-xs text-green-600">
                  Còn {product.stock} sản phẩm
                </span>
              ) : (
                <span className="text-xs text-red-600">Hết hàng</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
