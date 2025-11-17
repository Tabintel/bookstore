export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences?: {
    favoriteGenres?: string[];
    newsletter?: boolean;
  };
}

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  coverUrl: string;
  rating: number;
  reviewCount: number;
  genre: string[];
  description: string;
  isbn?: string;
  publishedDate?: string;
  pages?: number;
  isBestseller?: boolean;
  isNew?: boolean;
  discount?: number;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippingAddress: Address;
  paymentMethod: string;
}

export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

export interface Filters {
  genres?: string[];
  priceRange?: [number, number];
  rating?: number;
  search?: string;
}

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}