import { Link, useNavigate } from 'react-router';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';

export default function Cart() {
  const { items, total, updateQuantity, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (user) {
      navigate('/checkout');
    } else {
      navigate('/login');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-(--color-background) flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-(--color-text-muted) mx-auto mb-4" />
          <h2 className="heading-xl text-(--color-primary) mb-2">Your cart is empty</h2>
          <p className="body-base text-(--color-text-muted) mb-6">
            Start adding some books to your cart!
          </p>
          <Link to="/browse">
            <Button variant="primary">Browse Books</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-(--color-background) py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="heading-xl text-(--color-primary) mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ book, quantity }) => {
              const itemPrice = book.discount
                ? book.price * (1 - book.discount / 100)
                : book.price;

              return (
                <div key={book.id} className="bg-(--color-surface) rounded-lg shadow-sm p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full sm:w-24 h-48 sm:h-36 object-cover rounded flex-shrink-0"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <Link to={`/books/${book.id}`}>
                      <h3 className="heading-sm text-(--color-primary) hover:text-(--color-accent) mb-1 break-words">
                        {book.title}
                      </h3>
                    </Link>
                    <p className="body-sm text-(--color-text-muted) mb-3 truncate">{book.author}</p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 border border-(--color-border) rounded-lg">
                        <button
                          onClick={() => updateQuantity(book.id, quantity - 1)}
                          className="p-2 hover:bg-(--color-background) transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="body-base w-8 text-center">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(book.id, quantity + 1)}
                          className="p-2 hover:bg-(--color-background) transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(book.id)}
                        className="p-2 text-(--color-error) hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right sm:text-right flex-shrink-0">
                    <p className="heading-md text-(--color-primary) whitespace-nowrap">
                      ${(itemPrice * quantity).toFixed(2)}
                    </p>
                    {book.discount && (
                      <p className="body-sm text-(--color-text-muted) line-through whitespace-nowrap">
                        ${(book.price * quantity).toFixed(2)}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-(--color-surface) rounded-lg shadow-sm p-6 sticky top-20">
              <h2 className="heading-md text-(--color-primary) mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between body-base">
                  <span className="text-(--color-text-muted)">Subtotal</span>
                  <span className="text-(--color-text)">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between body-base">
                  <span className="text-(--color-text-muted)">Shipping</span>
                  <span className="text-(--color-text)">$5.00</span>
                </div>
                <div className="flex justify-between body-base">
                  <span className="text-(--color-text-muted)">Tax</span>
                  <span className="text-(--color-text)">${(total * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t border-(--color-border) pt-3 flex justify-between">
                  <span className="heading-sm text-(--color-primary)">Total</span>
                  <span className="heading-sm text-(--color-primary)">
                    ${(total + 5 + total * 0.1).toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                variant="primary"
                className="w-full mb-3"
              >
                Proceed to Checkout
              </Button>
              
              <Link to="/browse">
                <Button variant="ghost" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}