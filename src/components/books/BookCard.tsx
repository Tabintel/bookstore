import { Link } from 'react-router';
import { ShoppingCart } from 'lucide-react';
import type { Book } from '../../types';
import Rating from '../ui/Rating';
import Badge from '../ui/Badge';
import { useCart } from '../../contexts/CartContext';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const { addToCart } = useCart();
  
  const discountedPrice = book.discount
    ? book.price * (1 - book.discount / 100)
    : book.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(book);
  };

  return (
    <Link
      to={`/books/${book.id}`}
      className="group block bg-(--color-surface) rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {book.isNew && <Badge variant="new">New</Badge>}
          {book.isBestseller && <Badge variant="bestseller">Bestseller</Badge>}
          {book.discount && <Badge variant="sale">{book.discount}% OFF</Badge>}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-2 right-2 p-2 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-(--color-accent) hover:text-white"
        >
          <ShoppingCart size={20} />
        </button>
      </div>

      <div className="p-4 flex flex-col h-full">
        <h3 className="heading-sm text-(--color-text) mb-1 line-clamp-2 min-h-[2.5rem] group-hover:text-(--color-accent) transition-colors">
          {book.title}
        </h3>
        <p className="body-sm text-(--color-text-muted) mb-2 truncate">{book.author}</p>
        
        <div className="flex items-center gap-1 mb-3">
          <Rating rating={book.rating} size={14} />
          <span className="body-sm text-(--color-text-muted) truncate">
            ({book.reviewCount.toLocaleString()})
          </span>
        </div>

        <div className="mt-auto">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="heading-sm text-(--color-primary) whitespace-nowrap">
              ${discountedPrice.toFixed(2)}
            </span>
            {book.discount && (
              <span className="body-sm text-(--color-text-muted) line-through whitespace-nowrap">
                ${book.price.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}