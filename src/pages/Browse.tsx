import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { Filter, X } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import BookGrid from '../components/books/BookGrid';
import type { SortOption } from '../types';

const genres = ['Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Thriller', 'Romance', 'Self-Help', 'Biography', 'History', 'Science'];

export default function Browse() {
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(true);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  const searchQuery = searchParams.get('search') || '';

  const filteredBooks = useMemo(() => {
    let filtered = [...mockBooks];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        book =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.genre.some(g => g.toLowerCase().includes(query))
      );
    }

    // Genre filter
    if (selectedGenres.length > 0) {
      filtered = filtered.filter(book =>
        book.genre.some(g => selectedGenres.includes(g))
      );
    }

    // Price filter
    filtered = filtered.filter(book => {
      const price = book.discount
        ? book.price * (1 - book.discount / 100)
        : book.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Rating filter
    if (minRating > 0) {
      filtered = filtered.filter(book => book.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => 
          new Date(b.publishedDate || 0).getTime() - new Date(a.publishedDate || 0).getTime()
        );
        break;
    }

    return filtered;
  }, [searchQuery, selectedGenres, priceRange, minRating, sortBy]);

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setPriceRange([0, 50]);
    setMinRating(0);
    setSortBy('relevance');
  };

  const activeFilterCount = selectedGenres.length + (minRating > 0 ? 1 : 0);

  return (
    <div className="min-h-screen bg-(--color-background)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="heading-xl text-(--color-primary) mb-2">Browse Books</h1>
          {searchQuery && (
            <p className="body-base text-(--color-text-muted)">
              Search results for "{searchQuery}"
            </p>
          )}
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 bg-(--color-surface) p-4 rounded-lg shadow-sm">
          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-(--color-border) rounded-lg hover:bg-(--color-background) transition-colors whitespace-nowrap"
            >
              <Filter size={18} />
              <span className="body-base">Filters</span>
              {activeFilterCount > 0 && (
                <span className="bg-(--color-accent) text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-(--color-text-muted) hover:text-(--color-primary) body-sm whitespace-nowrap"
              >
                <X size={16} />
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <span className="body-base text-(--color-text-muted) whitespace-nowrap">
              {filteredBooks.length} books
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="flex-1 sm:flex-none px-4 py-2 border border-(--color-border) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-accent) body-base"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          {showFilters && (
            <aside className="w-64 flex-shrink-0">
              <div className="bg-(--color-surface) rounded-lg shadow-sm p-6 sticky top-20">
                {/* Genre Filter */}
                <div className="mb-6">
                  <h3 className="heading-sm text-(--color-primary) mb-3">Genre</h3>
                  <div className="space-y-2">
                    {genres.map(genre => (
                      <label key={genre} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedGenres.includes(genre)}
                          onChange={() => toggleGenre(genre)}
                          className="w-4 h-4 text-(--color-accent) border-gray-300 rounded focus:ring-(--color-accent)"
                        />
                        <span className="body-base text-(--color-text)">{genre}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h3 className="heading-sm text-(--color-primary) mb-3">Price Range</h3>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between body-sm text-(--color-text-muted)">
                      <span>$0</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <h3 className="heading-sm text-(--color-primary) mb-3">Minimum Rating</h3>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map(rating => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          checked={minRating === rating}
                          onChange={() => setMinRating(rating)}
                          className="w-4 h-4 text-(--color-accent) border-gray-300 focus:ring-(--color-accent)"
                        />
                        <span className="body-base text-(--color-text)">{rating}+ stars</span>
                      </label>
                    ))}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        checked={minRating === 0}
                        onChange={() => setMinRating(0)}
                        className="w-4 h-4 text-(--color-accent) border-gray-300 focus:ring-(--color-accent)"
                      />
                      <span className="body-base text-(--color-text)">All ratings</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Books Grid */}
          <div className="flex-1">
            <BookGrid books={filteredBooks} />
          </div>
        </div>
      </div>
    </div>
  );
}