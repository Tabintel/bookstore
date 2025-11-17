import { Link } from 'react-router';
import { BookOpen, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-(--color-primary) text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-8 h-8 text-(--color-accent)" />
              <span className="heading-md">Bookstore</span>
            </div>
            <p className="body-base text-gray-300 mb-4 max-w-md">
              Discover your next great read from our curated collection of books across all genres.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-(--color-accent) transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-(--color-accent) transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-(--color-accent) transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="heading-sm mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/browse" className="body-base text-gray-300 hover:text-(--color-accent) transition-colors">
                  Browse Books
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="body-base text-gray-300 hover:text-(--color-accent) transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/library" className="body-base text-gray-300 hover:text-(--color-accent) transition-colors">
                  My Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="heading-sm mb-4">Newsletter</h3>
            <p className="body-sm text-gray-300 mb-4">
              Get the latest book recommendations delivered to your inbox.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-(--color-accent) body-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-(--color-accent) hover:bg-(--color-accent-hover) rounded-lg transition-colors"
              >
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="body-sm text-gray-400">
            © {new Date().getFullYear()} Bookstore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}