import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FaHeart, FaRegHeart, FaShoppingCart, FaBolt, FaMinus, FaPlus,
  FaCheckCircle, FaTimesCircle, FaTruck, FaUndo, FaShieldAlt
} from 'react-icons/fa';
import products from '../data/products.json';
import { useApp } from '../context/AppContext.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import StarRating from '../components/StarRating.jsx';
import ProductCard from '../components/ProductCard.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, toggleWishlist, isInWishlist, addRecentlyViewed, recentlyViewed } = useApp();

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(null);
  const [tab, setTab] = useState('description');
  const [zoom, setZoom] = useState({ show: false, x: 0, y: 0 });

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
      setActiveImg(0);
      setQty(1);
      setSize(product.sizes?.[0] || null);
      window.scrollTo(0, 0);
    }

  }, [id]);

  if (!product) {
    return (
      <EmptyState icon="📦" title="Product not found" message="The product you're looking for doesn't exist or has been removed." actionLabel="Back to Shop" actionTo="/shop" />
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoom({ show: true, x, y });
  };

  const handleBuyNow = () => {
    addToCart(product, qty, size);
    navigate('/checkout');
  };

  const reviewSamples = [
    { name: 'Arjun Mehta', rating: 5, text: 'Excellent quality, exactly as described. Fast delivery too!' },
    { name: 'Priya Sharma', rating: 4, text: 'Good product for the price. Would recommend to others.' },
    { name: 'Rahul Verma', rating: 5, text: 'Best purchase for my training sessions. Highly durable.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[
        { label: 'Shop', to: '/shop' },
        { label: product.category, to: `/shop?category=${encodeURIComponent(product.category)}` },
        { label: product.title },
      ]} />

      <div className="grid lg:grid-cols-2 gap-10">
     
        <div>
          <div
            className="relative h-96 rounded-xl overflow-hidden border dark:border-dark-700 bg-gray-50 dark:bg-dark-800 cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoom({ ...zoom, show: false })}
          >
            <img src={product.images[activeImg]} alt={product.title} className="w-full h-full object-contain" />
            {zoom.show && (
              <div
                className="hidden md:block absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `url(${product.images[activeImg]})`,
                  backgroundSize: '200%',
                  backgroundPosition: `${zoom.x}% ${zoom.y}%`,
                  backgroundRepeat: 'no-repeat',
                }}
              />
            )}
          </div>
          <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 ${activeImg === i ? 'border-brand-600' : 'border-gray-200 dark:border-dark-700'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-brand-600 font-medium text-sm uppercase tracking-wide">{product.brand}</p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-1">{product.title}</h1>
          <div className="flex items-center gap-3 mt-3">
            <StarRating rating={product.rating} size={16} />
            <span className="text-sm text-gray-500 dark:text-gray-400">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-3xl font-bold">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                <span className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 text-sm font-semibold px-2 py-0.5 rounded">
                  {discount}% off
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Inclusive of all taxes</p>

          <div className="mt-4 flex items-center gap-2">
            {product.stock > 0 ? (
              <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium"><FaCheckCircle /> In Stock ({product.stock} available)</span>
            ) : (
              <span className="flex items-center gap-1.5 text-red-500 text-sm font-medium"><FaTimesCircle /> Out of Stock</span>
            )}
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-6">
              <h4 className="font-medium text-sm mb-2">Select Size</h4>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${size === s ? 'bg-brand-600 text-white border-brand-600' : 'border-gray-300 dark:border-dark-700 hover:border-brand-500'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <h4 className="font-medium text-sm mb-2">Quantity</h4>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center rounded-lg border dark:border-dark-700 hover:bg-gray-100 dark:hover:bg-dark-800"
              >
                <FaMinus size={10} />
              </button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button
                onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                className="w-9 h-9 flex items-center justify-center rounded-lg border dark:border-dark-700 hover:bg-gray-100 dark:hover:bg-dark-800"
              >
                <FaPlus size={10} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <button
              onClick={() => addToCart(product, qty, size)}
              disabled={product.stock === 0}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-brand-100 dark:bg-dark-800 hover:bg-brand-200 dark:hover:bg-dark-700 text-brand-700 dark:text-brand-400 disabled:opacity-50 py-3 rounded-xl font-semibold transition-colors border border-brand-300 dark:border-dark-700"
            >
              <FaShoppingCart /> Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold transition-colors"
            >
              <FaBolt /> Buy Now
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className="w-12 h-12 flex items-center justify-center rounded-xl border dark:border-dark-700 hover:bg-gray-100 dark:hover:bg-dark-800"
            >
              {isInWishlist(product.id) ? <FaHeart className="text-brand-600" /> : <FaRegHeart />}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-8 text-center text-xs">
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-gray-50 dark:bg-dark-800">
              <FaTruck className="text-brand-600" /> Free Delivery
            </div>
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-gray-50 dark:bg-dark-800">
              <FaUndo className="text-brand-600" /> 7 Day Returns
            </div>
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-gray-50 dark:bg-dark-800">
              <FaShieldAlt className="text-brand-600" /> Secure Payment
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex gap-6 border-b dark:border-dark-700">
          {['description', 'specifications', 'reviews'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-3 px-1 text-sm font-medium capitalize border-b-2 transition-colors ${tab === t ? 'border-brand-600 text-brand-600' : 'border-transparent text-gray-500 dark:text-gray-400'}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="py-6">
          {tab === 'description' && (
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">{product.description}</p>
          )}
          {tab === 'specifications' && (
            <table className="w-full max-w-xl text-sm">
              <tbody>
                {[
                  ['Brand', product.brand],
                  ['Category', product.category],
                  ['Stock Available', product.stock],
                  ['Sizes', product.sizes?.length ? product.sizes.join(', ') : 'One Size'],
                  ['Rating', `${product.rating} / 5`],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b dark:border-dark-700">
                    <td className="py-3 font-medium text-gray-500 dark:text-gray-400 w-1/3">{k}</td>
                    <td className="py-3">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 'reviews' && (
            <div className="space-y-5 max-w-2xl">
              {reviewSamples.map((r, i) => (
                <div key={i} className="border-b dark:border-dark-700 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">{r.name}</span>
                    <StarRating rating={r.rating} size={12} />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1.5">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {recentlyViewed.filter(p => p.id !== product.id).length > 0 && (
        <section className="mt-12 mb-6">
          <h2 className="text-xl font-bold mb-6">Recently Viewed</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {recentlyViewed.filter(p => p.id !== product.id).slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
