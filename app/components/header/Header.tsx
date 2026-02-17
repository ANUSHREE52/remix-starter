import { Link } from '@remix-run/react';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import { SearchBar } from './SearchBar';

type HeaderProps = {
  onCartIconClick: () => void;
  cartQuantity: number;
};

export default function Header({ onCartIconClick, cartQuantity }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center">
  <div className="h-14 w-14 rounded-full overflow-hidden bg-white/10 backdrop-blur-md flex items-center justify-center shadow-md">
    <img
       src="/logo.webp"
      alt="Japam Logo"
      className="h-10 w-10 object-contain"
    />
  </div>
</Link>


        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-10 text-white text-sm tracking-wide">
          <Link to="/" className="hover:text-[#C6A75E] transition duration-300">
            Rudraksha
          </Link>
          <Link to="/" className="hover:text-[#C6A75E] transition duration-300">
            Chakra Jewelry
          </Link>
          <Link to="/" className="hover:text-[#C6A75E] transition duration-300">
            Meditation
          </Link>
          <Link to="/" className="hover:text-[#C6A75E] transition duration-300">
            Shop
          </Link>
          <Link to="/" className="hover:text-[#C6A75E] transition duration-300">
            About
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center space-x-6">

          {/* Search */}
          <div className="hidden md:block w-56">
            <SearchBar />
          </div>

          {/* Cart */}
          <button
            onClick={onCartIconClick}
            className="relative text-white hover:text-[#C6A75E] transition duration-300"
          >
            <ShoppingBagIcon className="w-6 h-6" />
            {cartQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C6A75E] text-black text-xs px-2 py-0.5 rounded-full">
                {cartQuantity}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
}
