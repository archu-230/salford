import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaFilter, FaTimes, FaSlidersH } from 'react-icons/fa';
import allProducts from '../data/products.json';
import categories from '../data/categories.json';
import ProductCard from '../components/ProductCard.jsx';
import ProductCardSkeleton from '../components/ProductCardSkeleton.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import EmptyState from '../components/EmptyState.jsx';

const PAGE_SIZE = 8;

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('relevance');
  const [page, setPage] = useState(1);

  const brands = [...new Set(allProducts.map(p => p.brand))];

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, [search, category, selectedBrands, maxPrice, minRating, sortBy, page]);

  useEffect(() => setPage(1), [search, category, selectedBrands, maxPrice, minRating, sortBy]);

  const toggleBrand = (b) => {
    setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);
  };

  const filtered = useMemo(() => {
    let list = [...allProducts];
    if (search) list = list.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));
    if (category) list = list.filter(p => p.category === category);
    if (selectedBrands.length) list = list.filter(p => selectedBrands.includes(p.brand));
    list = list.filter(p => p.price <= maxPrice);
    list = list.filter(p => p.rating >= minRating);

    switch (sortBy) {
      case 'price-low': list.sort((a, b) => a.price - b.price); break;
      case 'price-high': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'newest': list.sort((a, b) => b.id - a.id); break;
      default: break;
    }
    return list;
  }, [search, category, selectedBrands, maxPrice, minRating, sortBy]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1;
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const clearFilters = () => {
    setSelectedBrands([]);
    setMaxPrice(20000);
    setMinRating(0);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Shop' }]} />
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          {category || 'All Products'} {search && `— "${search}"`}
        </h1>
        <button
          onClick={() => setFiltersOpen(true)}
          className="lg:hidden flex items-center gap-2 bg-gray-100 dark:bg-dark-800 px-4 py-2 rounded-lg text-sm font-medium"
        >
          <FaFilter size={12} /> Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Filters sidebar */}
        <aside className={`
          fixed lg:static inset-0 z-50 lg:z-auto bg-white dark:bg-dark-900 lg:bg-transparent
          ${filtersOpen ? 'block' : 'hidden'} lg:block w-full lg:w-64 shrink-0 p-4 lg:p-0 overflow-y-auto
        `}>
          <div className="flex items-center justify-between lg:hidden mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2"><FaSlidersH /> Filters</h3>
            <button onClick={() => setFiltersOpen(false)}><FaTimes size={20} /></button>
          </div>

          <div className="bg-white dark:bg-dark-800 rounded-xl border dark:border-dark-700 p-4 space-y-6 sticky top-24">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Filters</h4>
              <button onClick={clearFilters} className="text-xs text-brand-600 hover:underline">Clear All</button>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Category</h5>
              <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="cat"
                    checked={!category}
                    onChange={() => setSearchParams(prev => { const p = new URLSearchParams(prev); p.delete('category'); return p; })}
                  /> All
                </label>
                {categories.map(c => (
                  <label key={c.name} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="cat"
                      checked={category === c.name}
                      onChange={() => setSearchParams(prev => { const p = new URLSearchParams(prev); p.set('category', c.name); return p; })}
                    /> {c.name}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Brand</h5>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {brands.map(b => (
                  <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)} /> {b}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Max Price: ₹{maxPrice.toLocaleString()}</h5>
              <input
                type="range"
                min="300"
                max="20000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>

            <div>
              <h5 className="font-medium text-sm mb-2">Minimum Rating</h5>
              <div className="flex gap-2">
                {[0, 3, 3.5, 4, 4.5].map(r => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`text-xs px-2 py-1 rounded border ${minRating === r ? 'bg-brand-600 text-white border-brand-600' : 'border-gray-300 dark:border-dark-700'}`}
                  >
                    {r === 0 ? 'Any' : `${r}+`}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setFiltersOpen(false)}
              className="lg:hidden w-full bg-brand-600 text-white py-2.5 rounded-lg font-medium"
            >
              Apply Filters
            </button>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">{filtered.length} products found</p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border dark:border-dark-700 dark:bg-dark-800 rounded-lg px-3 py-1.5 text-sm focus:outline-none"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : paginated.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No products found"
              message="Try adjusting your filters or search terms to find what you're looking for."
              actionLabel="Clear Filters"
              actionTo="/shop"
            />
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
                {paginated.map(p => <ProductCard key={p.id} product={p} />)}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded border dark:border-dark-700 disabled:opacity-40 text-sm"
                  >
                    Prev
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-8 h-8 rounded text-sm ${page === i + 1 ? 'bg-brand-600 text-white' : 'border dark:border-dark-700'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    className="px-3 py-1.5 rounded border dark:border-dark-700 disabled:opacity-40 text-sm"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
