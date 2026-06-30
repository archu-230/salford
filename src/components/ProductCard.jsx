import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import { useApp } from '../context/AppContext.jsx';
import StarRating from './StarRating.jsx';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="group bg-white dark:bg-dark-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl border dark:border-dark-700 transition-all duration-300 hover:-translate-y-1 relative animate-fade-in">
      <button
        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
        className="absolute top-3 right-3 z-10 bg-white/90 dark:bg-dark-900/90 p-2 rounded-full shadow hover:scale-110 transition-transform"
        aria-label="Toggle wishlist"
      >
        {inWishlist ? <FaHeart className="text-brand-600" /> : <FaRegHeart className="text-gray-500" />}
      </button>

      {discount > 0 && (
        <span className="absolute top-3 left-3 z-10 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
          {discount}% OFF
        </span>
      )}

      <Link to={`/product/${product.id}`} className="block">
        <div className="h-48 overflow-hidden bg-gray-100 dark:bg-dark-900">
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="p-4">
          <p className="text-xs text-brand-600 font-medium uppercase tracking-wide">{product.brand}</p>
          <h3 className="font-medium text-sm mt-1 line-clamp-2 min-h-[2.5rem]">{product.title}</h3>
          <div className="mt-1.5">
            <StarRating rating={product.rating} showCount count={product.reviews} />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-lg">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          {product.stock <= 5 && product.stock > 0 && (
            <p className="text-xs text-orange-500 mt-1">Only {product.stock} left in stock!</p>
          )}
          {product.stock === 0 && <p className="text-xs text-red-500 mt-1">Out of Stock</p>}
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button
          onClick={() => addToCart(product, 1)}
          disabled={product.stock === 0}
          className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <FaShoppingCart size={13} /> Add to Cart
        </button>
      </div>
    </div>
  );
}
