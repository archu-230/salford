import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import EmptyState from '../components/EmptyState.jsx';

const WHATSAPP_NUMBER = '9790205056'; 

export default function Checkout() {
  const { cart, cartTotal, placeOrder, user } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.mobile || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [errors, setErrors] = useState({});

  const discount = Math.round(cartTotal * 0.05);
  const deliveryCharge = cartTotal > 999 || cartTotal === 0 ? 0 : 99;
  const grandTotal = cartTotal - discount + deliveryCharge;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb items={[{ label: 'Checkout' }]} />
        <EmptyState icon="🧾" title="Nothing to checkout" message="Your cart is empty. Add some products before proceeding to checkout." actionLabel="Browse Products" actionTo="/shop" />
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit phone number';
    if (!form.address.trim()) e.address = 'Address is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.state.trim()) e.state = 'State is required';
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter a valid 6-digit pincode';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    const order = placeOrder({
      customer: form,
      total: grandTotal,
      paymentMethod: 'Cash on Delivery',
    });

    const lines = [
      `*New Order from Salford*`,
      `Order ID: ${order.id}`,
      ``,
      `*Customer:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      `*Address:* ${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
      ``,
      `*Items:*`,
      ...cart.map(i => `- ${i.title}${i.size ? ` (${i.size})` : ''} x${i.qty} = ₹${(i.price * i.qty).toLocaleString()}`),
      ``,
      `*Total Amount:* ₹${grandTotal.toLocaleString()}`,
      `*Payment Method:* Cash on Delivery`,
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    toast.success('Order placed! Redirecting to WhatsApp...');
    setTimeout(() => {
      window.open(url, '_blank');
      navigate('/profile');
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handlePlaceOrder} className="lg:col-span-2 bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-6 space-y-4">
          <h3 className="font-bold mb-2">Delivery Details</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input value={form.name} onChange={(e) => handleChange('name', e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Phone Number</label>
              <input value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="10-digit mobile number" />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Address</label>
            <textarea value={form.address} onChange={(e) => handleChange('address', e.target.value)} rows={3} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="House no, street, locality" />
            {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">City</label>
              <input value={form.city} onChange={(e) => handleChange('city', e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
              {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">State</label>
              <input value={form.state} onChange={(e) => handleChange('state', e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
              {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Pincode</label>
              <input value={form.pincode} onChange={(e) => handleChange('pincode', e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
              {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode}</p>}
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex items-center gap-3 mt-4">
            <input type="radio" checked readOnly className="accent-green-600" />
            <div>
              <p className="font-medium text-sm">Cash on Delivery</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Pay with cash upon delivery. No online payment required.</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-colors mt-4"
          >
            <FaWhatsapp size={18} /> Place Order & Confirm via WhatsApp
          </button>
        </form>

        <div className="bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-6 h-fit sticky top-24">
          <h3 className="font-bold mb-4">Order Summary</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-4">
            {cart.map(item => (
              <div key={`${item.id}-${item.size}`} className="flex gap-3">
                <img src={item.images[0]} alt="" className="w-12 h-12 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs line-clamp-1 font-medium">{item.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.qty} {item.size && `· ${item.size}`}</p>
                </div>
                <span className="text-xs font-semibold">₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm border-t dark:border-dark-700 pt-3">
            <div className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Discount</span><span className="text-green-600">-₹{discount.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Delivery</span><span>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span></div>
            <div className="flex justify-between font-bold text-base border-t dark:border-dark-700 pt-2">
              <span>Grand Total</span><span>₹{grandTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
