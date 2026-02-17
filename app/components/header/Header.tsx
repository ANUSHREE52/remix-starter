import { Link } from '@remix-run/react';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { SearchBar } from './SearchBar';

type HeaderProps = {
  onCartIconClick: () => void;
  cartQuantity: number;
};

export default function Header({ onCartIconClick, cartQuantity }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="h-12 w-auto flex items-center">
              <img
                src="/logo.webp"
                alt="Japam Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-[#8B6B3E] font-medium transition duration-300 tracking-wide"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Home
            </Link>
            <Link 
              to="/collections" 
              className="text-gray-700 hover:text-[#8B6B3E] font-medium transition duration-300 tracking-wide"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Shop
            </Link>
            <Link 
              to="/collections" 
              className="text-gray-700 hover:text-[#8B6B3E] font-medium transition duration-300 tracking-wide"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Collections
            </Link>
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-[#8B6B3E] font-medium transition duration-300 tracking-wide"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-700 hover:text-[#8B6B3E] font-medium transition duration-300 tracking-wide"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Contact
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            
            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-700 hover:text-[#8B6B3E] transition duration-300"
            >
              <MagnifyingGlassIcon className="w-6 h-6" />
            </button>

            {/* Cart */}
            <button
              onClick={onCartIconClick}
              className="relative text-gray-700 hover:text-[#8B6B3E] transition duration-300"
            >
              <ShoppingBagIcon className="w-6 h-6" />
              {cartQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#8B6B3E] text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  {cartQuantity}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="lg:hidden mt-4 pb-4">
            <SearchBar />
          </div>
        )}
      </div>
    </header>
  );
}
