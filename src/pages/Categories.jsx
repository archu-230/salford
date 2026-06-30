import React from 'react';
import { Link } from 'react-router-dom';
import categories from '../data/categories.json';
import products from '../data/products.json';
import Breadcrumb from '../components/Breadcrumb.jsx';

export default function Categories() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Categories' }]} />
      <h1 className="text-2xl font-bold mb-2">Shop by Sport</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Browse our wide collection across every sport and fitness category.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((c) => {
          const count = products.filter(p => p.category === c.name).length;
          return (
            <Link
              key={c.name}
              to={`/shop?category=${encodeURIComponent(c.name)}`}
              className="group relative rounded-2xl overflow-hidden h-48 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={c.image}
                alt={c.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <h3 className="font-bold text-lg">{c.name}</h3>
                <p className="text-xs text-white/80">{count} Products</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
