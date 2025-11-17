import { useParams, useNavigate } from 'react-router';
import { ShoppingCart, Heart, Share2, ArrowLeft } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import { useCart } from '../contexts/CartContext';
import Rating from '../components/ui/Rating';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const book = mockBooks.find(b => b.id === id);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="heading-xl text-(--color-primary) mb-4">Book Not Found</h2>
          <Button onClick={() => navigate('/browse')}>Browse Books</Button>
        </div>
      </div>
    );
  }

  const discountedPrice = book.discount
    ? book.price * (1 - book.discount / 100)
    : book.price;

  const handleAddToCart = () => {
    addToCart(book);
  };

  return (
    <div className="min-h-screen bg-(--color-background) py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-(--color-text-muted) hover:text-(--color-primary) mb-6 body-base"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="grid md:grid-cols-2 gap-12 bg-(--color-surface) rounded-xl shadow-lg p-8">
          {/* Book Cover */}
          <div>
            <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-xl">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {book.isNew && <Badge variant="new">New</Badge>}
                {book.isBestseller && <Badge variant="bestseller">Bestseller</Badge>}
                {book.discount && <Badge variant="sale">{book.discount}% OFF</Badge>}
              </div>
            </div>
          </div>

          {/* Book Info */}
          <div>
            <h1 className="heading-xl text-(--color-primary) mb-2">{book.title}</h1>
            <p className="body-lg text-(--color-text-muted) mb-4">by {book.author}</p>

            <div className="flex items-center gap-4 mb-6">
              <Rating rating={book.rating} size={20} showValue />
              <span className="body-base text-(--color-text-muted)">
                ({book.reviewCount.toLocaleString()} reviews)
              </span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="heading-lg text-(--color-primary)">
                ${discountedPrice.toFixed(2)}
              </span>
              {book.discount && (
                <span className="body-lg text-(--color-text-muted) line-through">
                  ${book.price.toFixed(2)}
                </span>
              )}
            </div>

            <p className="body-base text-(--color-text) mb-6 leading-relaxed">
              {book.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-(--color-background) rounded-lg">
              <div>
                <p className="body-sm text-(--color-text-muted) mb-1">Genre</p>
                <p className="body-base text-(--color-text)">{book.genre.join(', ')}</p>
              </div>
              <div>
                <p className="body-sm text-(--color-text-muted) mb-1">Pages</p>
                <p className="body-base text-(--color-text)">{book.pages}</p>
              </div>
              <div>
                <p className="body-sm text-(--color-text-muted) mb-1">ISBN</p>
                <p className="body-base text-(--color-text)">{book.isbn}</p>
              </div>
              <div>
                <p className="body-sm text-(--color-text-muted) mb-1">Published</p>
                <p className="body-base text-(--color-text)">
                  {new Date(book.publishedDate || '').toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                className="flex-1"
              >
                <ShoppingCart className="mr-2" size={20} />
                Add to Cart
              </Button>
              <Button variant="ghost" size="lg">
                <Heart size={20} />
              </Button>
              <Button variant="ghost" size="lg">
                <Share2 size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}