import { useAuth } from '../contexts/AuthContext';
import { BookOpen, ShoppingBag, Star } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import BookCard from '../components/books/BookCard';

export default function Dashboard() {
  const { user } = useAuth();
  const recommendations = mockBooks.slice(0, 5);

  return (
    <div className="min-h-screen bg-(--color-background) py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-(--color-primary) to-(--color-primary-light) text-white rounded-xl p-6 sm:p-8 mb-8">
          <h1 className="heading-xl mb-2 break-words">Welcome back, {user?.name}!</h1>
          <p className="body-lg text-gray-200">
            Ready to discover your next great read?
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
          <div className="bg-(--color-surface) rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="body-sm text-(--color-text-muted) mb-1">Books Owned</p>
                <p className="heading-lg text-(--color-primary)">12</p>
              </div>
              <BookOpen className="w-12 h-12 text-(--color-accent)" />
            </div>
          </div>

          <div className="bg-(--color-surface) rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="body-sm text-(--color-text-muted) mb-1">Total Orders</p>
                <p className="heading-lg text-(--color-primary)">8</p>
              </div>
              <ShoppingBag className="w-12 h-12 text-(--color-accent)" />
            </div>
          </div>

          <div className="bg-(--color-surface) rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="body-sm text-(--color-text-muted) mb-1">Reviews Written</p>
                <p className="heading-lg text-(--color-primary)">5</p>
              </div>
              <Star className="w-12 h-12 text-(--color-accent)" />
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <h2 className="heading-xl text-(--color-primary) mb-6">Recommended for You</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {recommendations.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}