import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaShoppingCart } from 'react-icons/fa';
import { useApp } from '../context/AppContext.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import EmptyState from '../components/EmptyState.jsx';
import StarRating from '../components/StarRating.jsx';

export default function Wishlist() {
  const { wishlist, toggleWishlist, moveToCart } = useApp();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb items={[{ label: 'Wishlist' }]} />
        <EmptyState icon="💔" title="Your wishlist is empty" message="Save your favorite sports gear here so you don't lose track of them." actionLabel="Browse Products" actionTo="/shop" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Wishlist' }]} />
      <h1 className="text-2xl font-bold mb-6">My Wishlist ({wishlist.length})</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {wishlist.map((item) => (
          <div key={item.id} className="flex gap-4 bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-4 animate-fade-in">
            <Link to={`/product/${item.id}`} className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-dark-900">
              <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
            </Link>
            <div className="flex-1 min-w-0 flex flex-col">
              <Link to={`/product/${item.id}`} className="font-medium text-sm line-clamp-2 hover:text-brand-600">{item.title}</Link>
              <StarRating rating={item.rating} size={11} />
              <span className="font-semibold mt-1">₹{item.price.toLocaleString()}</span>
              <div className="flex gap-2 mt-auto pt-2">
                <button
                  onClick={() => moveToCart(item)}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs py-2 rounded-lg font-medium"
                >
                  <FaShoppingCart size={11} /> Move to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(item)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border dark:border-dark-700 text-gray-500 hover:text-red-500"
                >
                  <FaTrash size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
