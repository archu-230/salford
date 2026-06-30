import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import Breadcrumb from '../components/Breadcrumb.jsx';

const faqs = [
  { q: 'What payment methods do you accept?', a: 'Currently, we only support Cash on Delivery (COD) for all orders. You pay in cash when your order is delivered to your doorstep.' },
  { q: 'How long does delivery take?', a: 'Standard delivery typically takes 3-7 business days depending on your location. You will receive order updates via WhatsApp.' },
  { q: 'Can I return a product?', a: 'Yes, we offer a 7-day return policy for unused products in original packaging. Contact our support team to initiate a return.' },
  { q: 'Is free delivery available?', a: 'Yes! Orders above ₹999 qualify for free delivery. Orders below that amount incur a flat ₹99 delivery charge.' },
  { q: 'How do I track my order?', a: 'After placing an order, you can view your order status anytime from the My Orders section in your profile.' },
  { q: 'Do you offer size exchanges?', a: 'Yes, size exchanges are available within 7 days of delivery for apparel and footwear, subject to availability.' },
  { q: 'How is my order confirmed?', a: 'Once you place an order, a WhatsApp message with your order summary opens automatically to confirm the order details with our team.' },
  { q: 'Are the products genuine?', a: 'Absolutely. All products listed on Salford are sourced from verified brands and undergo quality checks before listing.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'FAQ' }]} />
      <h1 className="text-2xl font-bold mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Find answers to common questions about shopping with Salford.</p>

      <div className="space-y-3">
        {faqs.map((item, i) => (
          <div key={i} className="border dark:border-dark-700 rounded-xl overflow-hidden bg-white dark:bg-dark-800">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full flex items-center justify-between p-4 text-left font-medium text-sm"
            >
              {item.q}
              <FaChevronDown className={`transition-transform shrink-0 ml-3 ${open === i ? 'rotate-180' : ''}`} size={12} />
            </button>
            {open === i && (
              <div className="px-4 pb-4 text-sm text-gray-600 dark:text-gray-300 animate-fade-in">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 bg-gray-50 dark:bg-dark-800 rounded-xl p-6 text-sm text-gray-500 dark:text-gray-400 space-y-3">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100">Privacy Policy & Terms (Summary)</h3>
        <p>
          Salford respects your privacy. Information collected during checkout (name, address, phone) is used solely
          to process and deliver your order and is never shared with third parties for marketing purposes. By using
          this site, you agree to our terms of fair use, accurate information submission, and our 7-day return policy.
          This is a demo storefront for educational purposes only.
        </p>
      </div>
    </div>
  );
}
