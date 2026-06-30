import React from 'react';
import { Link } from 'react-router-dom';
import { FaMinus, FaPlus, FaTrash, FaArrowRight } from 'react-icons/fa';
import { useApp } from '../context/AppContext.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal } = useApp();

  const discount = cartTotal > 0 ? Math.round(cartTotal * 0.05) : 0;
  const deliveryCharge = cartTotal > 999 || cartTotal === 0 ? 0 : 99;
  const grandTotal = cartTotal - discount + deliveryCharge;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb items={[{ label: 'Cart' }]} />
        <EmptyState icon="🛒" title="Your cart is empty" message="Looks like you haven't added anything to your cart yet. Start shopping now!" actionLabel="Browse Products" actionTo="/shop" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Cart' }]} />
      <h1 className="text-2xl font-bold mb-6">Shopping Cart ({cart.length})</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={`${item.id}-${item.size}`} className="flex gap-4 bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-4 animate-fade-in">
              <Link to={`/product/${item.id}`} className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-dark-900">
                <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <Link to={`/product/${item.id}`} className="font-medium text-sm line-clamp-2 hover:text-brand-600">{item.title}</Link>
                  <button onClick={() => removeFromCart(item.id, item.size)} className="text-gray-400 hover:text-red-500 shrink-0">
                    <FaTrash size={14} />
                  </button>
                </div>
                {item.size && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Size: {item.size}</p>}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, item.size, item.qty - 1)}
                      className="w-7 h-7 flex items-center justify-center rounded border dark:border-dark-700 hover:bg-gray-100 dark:hover:bg-dark-700"
                    >
                      <FaMinus size={9} />
                    </button>
                    <span className="w-6 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.size, item.qty + 1)}
                      className="w-7 h-7 flex items-center justify-center rounded border dark:border-dark-700 hover:bg-gray-100 dark:hover:bg-dark-700"
                    >
                      <FaPlus size={9} />
                    </button>
                  </div>
                  <span className="font-semibold">₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-6 h-fit sticky top-24">
          <h3 className="font-bold mb-4">Order Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Discount (5%)</span><span className="text-green-600">-₹{discount.toLocaleString()}</span></div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Delivery Charge</span>
              <span>{deliveryCharge === 0 ? <span className="text-green-600">FREE</span> : `₹${deliveryCharge}`}</span>
            </div>
            <div className="border-t dark:border-dark-700 pt-3 flex justify-between font-bold text-base">
              <span>Grand Total</span><span>₹{grandTotal.toLocaleString()}</span>
            </div>
          </div>
          <Link
            to="/checkout"
            className="mt-6 w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-xl font-semibold transition-colors"
          >
            Proceed to Checkout <FaArrowRight size={12} />
          </Link>
          <Link to="/shop" className="block text-center text-sm text-brand-600 mt-4 hover:underline">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
