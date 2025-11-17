# Modern Bookstore App

A full-featured bookstore application built with React, TypeScript, and Tailwind CSS v4.

## Features

- 🔐 **Authentication System**: User registration, login, and protected routes
- 📚 **Book Browsing**: Browse books with filters (genre, price, rating) and search
- 🛒 **Shopping Cart**: Add books to cart, manage quantities, and checkout
- 👤 **User Dashboard**: Personalized dashboard with stats and recommendations
- 📖 **Book Details**: Detailed book information with ratings and reviews
- 💳 **Checkout Flow**: Complete checkout process with order confirmation
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS v4
- 🌐 **Routing**: React Router v7 for seamless navigation

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **Routing**: React Router v7
- **Icons**: Lucide React
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd bookstore
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
bookstore/
├── src/
│   ├── components/
│   │   ├── auth/          # Authentication components
│   │   ├── books/         # Book-related components
│   │   ├── layout/        # Layout components (Header, Footer)
│   │   └── ui/            # Reusable UI components
│   ├── contexts/          # React Context providers
│   ├── data/              # Mock data
│   ├── pages/             # Page components
│   ├── types/             # TypeScript type definitions
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
└── index.html             # HTML template
```

## Features Breakdown

### Authentication
- User registration with validation
- Login with email and password
- Protected routes for authenticated users
- User profile management

### Book Browsing
- Grid layout with responsive design
- Filter by genre, price range, and rating
- Search functionality
- Sort by relevance, price, rating, and date

### Shopping Experience
- Add books to cart
- Update quantities
- Remove items
- View cart summary with totals
- Checkout process

### User Dashboard
- Welcome message with user stats
- Personalized book recommendations
- Order history
- My library

## Design Features

- Modern, clean interface
- Responsive design (mobile-first)
- Smooth animations and transitions
- Accessible components
- Professional typography (Playfair Display + Inter)

## License

MIT

## Author

Built with ❤️ using Kombai