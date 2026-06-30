import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import categories from '../data/categories.json';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return toast.error('Please enter your email');
    toast.success('Subscribed to Salford newsletter!');
    setEmail('');
  };

  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-lg">S</div>
            <span className="text-xl font-bold text-white">Salford</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Your one-stop destination for premium sports gear and equipment. Gear up, play hard, win big.
          </p>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-brand-500" /> Muthu Sports Avenue, Coimbatore Tamil Nadu</p>
            <p className="flex items-center gap-2"><FaPhoneAlt className="text-brand-500" /> +91 97902 05056</p>
            <p className="flex items-center gap-2"><FaEnvelope className="text-brand-500" /> sakthisiva8486@gmail.com</p>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-brand-500 transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-brand-500 transition-colors">Contact Us</Link></li>
            <li><Link to="/faq" className="hover:text-brand-500 transition-colors">FAQ</Link></li>
            <li><Link to="/shop" className="hover:text-brand-500 transition-colors">Shop</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 5).map((c) => (
              <li key={c.name}>
                <Link to={`/shop?category=${encodeURIComponent(c.name)}`} className="hover:text-brand-500 transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/faq" className="hover:text-brand-500 transition-colors">Privacy Policy</Link></li>
            <li><Link to="/faq" className="hover:text-brand-500 transition-colors">Terms & Conditions</Link></li>
            <li><Link to="/faq" className="hover:text-brand-500 transition-colors">Return Policy</Link></li>
            <li><Link to="/faq" className="hover:text-brand-500 transition-colors">Shipping Info</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="w-full md:w-auto">
            <h4 className="text-white font-semibold mb-2">Subscribe to our Newsletter</h4>
            <form onSubmit={handleSubscribe} className="flex max-w-sm">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 rounded-l-md text-gray-800 text-sm focus:outline-none"
              />
              <button type="submit" className="bg-brand-600 hover:bg-brand-700 px-4 rounded-r-md text-white text-sm font-medium transition-colors">
                Subscribe
              </button>
            </form>
          </div>
          <div className="flex items-center gap-3">
            {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-600 transition-colors"
                onClick={(e) => e.preventDefault()}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-4 border-t border-gray-800">
        © {new Date().getFullYear()} Salford Sports. All rights reserved. Built for demo purposes only.
      </div>
    </footer>
  );
}
