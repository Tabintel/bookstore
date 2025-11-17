import { Link } from 'react-router';
import { ArrowRight, BookOpen, TrendingUp, Award } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import BookCard from '../components/books/BookCard';
import Button from '../components/ui/Button';

export default function Landing() {
  const featuredBooks = mockBooks.filter(book => book.isBestseller).slice(0, 5);
  const newBooks = mockBooks.filter(book => book.isNew).slice(0, 5);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-(--color-primary) via-slate-800 to-(--color-primary-light) text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-hero mb-6">
                Discover Your Next
                <span className="block text-(--color-accent)">Great Read</span>
              </h1>
              <p className="body-lg text-gray-300 mb-8 max-w-lg">
                Explore thousands of books across all genres. From bestsellers to hidden gems, find your perfect story today.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/browse">
                  <Button size="lg" variant="secondary">
                    Browse Books <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="lg" variant="ghost" className="border-2 border-white hover:bg-white hover:text-(--color-primary)">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-(--color-accent) rounded-full blur-3xl opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=800&fit=crop"
                alt="Books"
                className="relative rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-(--color-surface)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-(--color-accent)/10 rounded-full mb-4">
                <BookOpen className="w-8 h-8 text-(--color-accent)" />
              </div>
              <h3 className="heading-md mb-2">Vast Collection</h3>
              <p className="body-base text-(--color-text-muted)">
                Access thousands of books across all genres and categories
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-(--color-accent)/10 rounded-full mb-4">
                <TrendingUp className="w-8 h-8 text-(--color-accent)" />
              </div>
              <h3 className="heading-md mb-2">Curated Picks</h3>
              <p className="body-base text-(--color-text-muted)">
                Discover handpicked recommendations tailored to your taste
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-(--color-accent)/10 rounded-full mb-4">
                <Award className="w-8 h-8 text-(--color-accent)" />
              </div>
              <h3 className="heading-md mb-2">Best Prices</h3>
              <p className="body-base text-(--color-text-muted)">
                Competitive pricing with regular discounts and special offers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-16 bg-(--color-background)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="heading-xl text-(--color-primary)">Bestsellers</h2>
            <Link to="/browse?filter=bestseller">
              <Button variant="ghost">
                View All <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-(--color-surface)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="heading-xl text-(--color-primary)">New Arrivals</h2>
            <Link to="/browse?filter=new">
              <Button variant="ghost">
                View All <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {newBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-(--color-primary) to-(--color-primary-light) text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-xl mb-4">Start Your Reading Journey Today</h2>
          <p className="body-lg text-gray-300 mb-8">
            Join thousands of readers discovering their next favorite book
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}