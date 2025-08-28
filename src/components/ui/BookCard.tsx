import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Book } from '../../types';
import { Button } from './Button';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface BookCardProps {
  book: Book;
  showAddToCart?: boolean;
  onView?: () => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  showAddToCart = true,
  onView,
}) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToCart(book);
  };

  const handleView = () => {
    if (onView) {
      onView();
    } else {
      navigate(`/book/${book.id}`);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-1 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
          by {book.author}
        </p>
        <p className="text-xs text-blue-600 dark:text-blue-400 mb-2">
          {book.category}
        </p>
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">
          {book.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            {formatPrice(book.price)}
          </span>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleView}
            >
              <Eye className="h-4 w-4" />
            </Button>
            {showAddToCart && (
              <Button
                size="sm"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4 mr-1" />
                Beli
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};