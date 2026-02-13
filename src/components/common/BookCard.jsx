import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import Button from './Button';
import { useCartStore } from '../../context/cartStore';
import { formatPrice } from '../../utils/helpers';

const BookCard = ({ book, className = '' }) => {
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addItem(book);
    // TODO: Show toast notification
  };

  const handleClick = () => {
    navigate(`/books/${book.id}`);
  };

  return (
    <Card 
      hover 
      padding="none" 
      className={`overflow-hidden cursor-pointer ${className}`}
      onClick={handleClick}
    >
      {/* Book Image */}
      <div className="relative">
        <img 
          src={book.image || 'https://placehold.co/200x300/0056e0/white?text=Book'} 
          alt={book.title}
          className="w-full h-64 object-cover"
        />
        
        {/* Badge for discount or new */}
        {book.discount && (
          <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
            -{book.discount}%
          </span>
        )}
        
        {book.isNew && (
          <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-semibold">
            Mới
          </span>
        )}
      </div>

      {/* Book Info */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-2 hover:text-primary-500 transition">
          {book.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-2 line-clamp-1">
          {book.author}
        </p>

        {/* Rating */}
        {book.rating && (
          <div className="flex items-center gap-1 mb-3">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{book.rating}</span>
            {book.reviewCount && (
              <span className="text-sm text-gray-500">({book.reviewCount})</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <div>
            {book.originalPrice && book.originalPrice > book.price ? (
              <>
                <span className="text-gray-400 line-through text-sm mr-2">
                  {formatPrice(book.originalPrice)}
                </span>
                <span className="text-primary-500 font-bold text-lg">
                  {formatPrice(book.price)}
                </span>
              </>
            ) : (
              <span className="text-primary-500 font-bold text-lg">
                {formatPrice(book.price)}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button 
          className="w-full" 
          size="sm"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={16} className="mr-2" />
          Thêm vào giỏ
        </Button>

        {/* Stock Status */}
        {book.stock !== undefined && (
          <p className={`text-xs mt-2 ${book.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {book.stock > 0 ? `Còn ${book.stock} sản phẩm` : 'Hết hàng'}
          </p>
        )}
      </div>
    </Card>
  );
};

export default BookCard;
