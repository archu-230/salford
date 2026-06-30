import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaTruck, FaUndo, FaShieldAlt, FaHeadset } from 'react-icons/fa';
import products from '../data/products.json';
import categories from '../data/categories.json';
import ProductCard from '../components/ProductCard.jsx';
import ProductCardSkeleton from '../components/ProductCardSkeleton.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { recentlyViewed } = useApp();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const featured = products.filter(p => p.featured);
  const bestSellers = products.filter(p => p.bestSeller);

  return (
    <div className="animate-fade-in">

      <section className="relative bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div className="animate-slide-up">
            <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-semibold mb-4 backdrop-blur-sm">
              ⚡ New Season Collection 2026
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              Gear Up. <br /> Play Hard. <br /> Win Big.
            </h1>
            <p className="text-white/90 mb-8 max-w-md">
              Discover premium sports equipment across cricket, football, fitness and more — all in one place at Salford.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-white text-brand-700 hover:bg-gray-100 px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-all hover:gap-3 shadow-lg"
              >
                Shop Now <FaArrowRight />
              </Link>
              <Link
                to="/categories"
                className="border-2 border-white/70 hover:bg-white/10 px-6 py-3 rounded-full font-semibold transition-colors"
              >
                Browse Categories
              </Link>
            </div>
          </div>
          <div className="hidden md:block animate-fade-in">
            <img
              src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=700"
              alt="Sports collection"
              className="rounded-2xl shadow-2xl w-full object-cover h-[420px]"
            />
          </div>
        </div>
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      </section>

      <section className="bg-dark-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-3 text-center text-sm sm:text-base font-medium">
          🔥 MEGA SPORTS SALE — Up to 40% OFF on Running Shoes & Gym Equipment | Use Code:
          <span className="bg-brand-600 px-2 py-0.5 rounded">SALFORD40</span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {[
          { icon: <FaTruck />, title: 'Free Delivery', sub: 'On orders above ₹999' },
          { icon: <FaUndo />, title: 'Easy Returns', sub: '7 day return policy' },
          { icon: <FaShieldAlt />, title: 'Secure Shopping', sub: '100% trusted platform' },
          { icon: <FaHeadset />, title: '24/7 Support', sub: 'Dedicated support team' },
        ].map((b, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-2 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors">
            <div className="text-2xl text-brand-600">{b.icon}</div>
            <h4 className="font-semibold text-sm">{b.title}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">{b.sub}</p>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Shop by Sport</h2>
          <Link to="/categories" className="text-brand-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
            View All <FaArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {categories.map((c) => (
            <Link
              key={c.name}
              to={`/shop?category=${encodeURIComponent(c.name)}`}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-transparent group-hover:border-brand-500 transition-all shadow-sm">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xs font-medium text-center group-hover:text-brand-600 transition-colors">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link to="/shop" className="text-brand-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
            View All <FaArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {loading
            ? [...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)
            : featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Best sellers */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Best Sellers</h2>
          <Link to="/shop" className="text-brand-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
            View All <FaArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {loading
            ? [...Array(4)].map((_, i) => <ProductCardSkeleton key={i} />)
            : bestSellers.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {recentlyViewed.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold mb-6">Recently Viewed</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {recentlyViewed.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="bg-gradient-to-r from-dark-900 to-dark-800 rounded-2xl text-white p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">Fitness Accessories Sale</h3>
            <p className="text-gray-300">Get fit with our premium yoga mats, trackers & more — flat 30% off this week.</p>
          </div>
          <Link
            to="/shop?category=Fitness%20Accessories"
            className="bg-brand-600 hover:bg-brand-700 px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-colors"
          >
            Shop Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
