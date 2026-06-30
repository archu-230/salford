import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaSearch, FaHeart, FaShoppingCart, FaUser, FaBars, FaTimes,
  FaMoon, FaSun, FaChevronDown
} from 'react-icons/fa';
import { useApp } from '../context/AppContext.jsx';
import categories from '../data/categories.json';

export default function Navbar() {
  const { cartCount, wishlist, user, darkMode, setDarkMode } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(search)}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-dark-800 shadow-md transition-colors duration-300">
      <div className="bg-brand-600 text-white text-center text-xs sm:text-sm py-1.5 px-2">
        🏆 Free Delivery on Orders Above ₹999 | Cash on Delivery Available
      </div>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-lg">S</div>
          <span className="text-xl font-bold text-gray-800 dark:text-white hidden sm:block">Salford</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for sports gear, equipment, brands..."
            className="w-full px-4 py-2 rounded-l-full border border-gray-300 dark:border-dark-700 dark:bg-dark-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white px-4 rounded-r-full transition-colors">
            <FaSearch />
          </button>
        </form>

        <div className="relative hidden lg:block">
          <button
            onClick={() => setCatOpen(!catOpen)}
            onBlur={() => setTimeout(() => setCatOpen(false), 150)}
            className="flex items-center gap-1 px-3 py-2 hover:text-brand-600 transition-colors font-medium"
          >
            Categories <FaChevronDown size={12} />
          </button>
          {catOpen && (
            <div className="absolute top-full right-0 mt-1 w-56 bg-white dark:bg-dark-800 shadow-xl rounded-lg overflow-hidden border dark:border-dark-700 animate-fade-in max-h-96 overflow-y-auto">
              {categories.map((c) => (
                <Link
                  key={c.name}
                  to={`/shop?category=${encodeURIComponent(c.name)}`}
                  className="block px-4 py-2.5 hover:bg-brand-50 dark:hover:bg-dark-700 text-sm transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 sm:gap-3 ml-auto shrink-0">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon />}
          </button>
          <Link to="/wishlist" className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors">
            <FaHeart className="text-lg" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors">
            <FaShoppingCart className="text-lg" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to={user ? '/profile' : '/login'}
            className="hidden sm:flex items-center gap-1.5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
          >
            <FaUser className="text-lg" />
            <span className="text-sm font-medium">{user ? user.name.split(' ')[0] : 'Login'}</span>
          </Link>
          <button
            className="lg:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white dark:bg-dark-800 border-t dark:border-dark-700 px-4 py-4 space-y-3 animate-slide-up">
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full px-3 py-2 rounded-l-full border dark:border-dark-700 dark:bg-dark-900 dark:text-white focus:outline-none"
            />
            <button type="submit" className="bg-brand-600 text-white px-4 rounded-r-full"><FaSearch /></button>
          </form>
          <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">Home</Link>
          <Link to="/shop" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">Shop</Link>
          <Link to="/categories" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">Categories</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">About</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">Contact</Link>
          <Link to="/faq" onClick={() => setMenuOpen(false)} className="block py-2 font-medium">FAQ</Link>
          <Link to={user ? '/profile' : '/login'} onClick={() => setMenuOpen(false)} className="block py-2 font-medium">
            {user ? `My Profile (${user.name.split(' ')[0]})` : 'Login / Register'}
          </Link>
        </div>
      )}
    </header>
  );
}
