import { mockBooks } from '../data/mockBooks';
import BookCard from '../components/books/BookCard';

export default function Library() {
  const myBooks = mockBooks.slice(0, 8);

  return (
    <div className="min-h-screen bg-(--color-background) py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="heading-xl text-(--color-primary) mb-8">My Library</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {myBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}