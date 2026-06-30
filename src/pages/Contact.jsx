import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';
import toast from 'react-hot-toast';
import Breadcrumb from '../components/Breadcrumb.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all fields');
      return;
    }
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Contact' }]} />
      <h1 className="text-2xl font-bold mb-2">Get in Touch</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">We'd love to hear from you. Reach out with any questions or feedback.</p>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          {[
            { icon: <FaMapMarkerAlt />, title: 'Address', text: '123 Sports Avenue, Madurai, Tamil Nadu, India' },
            { icon: <FaPhoneAlt />, title: 'Phone', text: '+91 98765 43210' },
            { icon: <FaEnvelope />, title: 'Email', text: 'support@salford.com' },
            { icon: <FaClock />, title: 'Working Hours', text: 'Mon - Sat: 9:00 AM - 8:00 PM' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 bg-gray-50 dark:bg-dark-800 rounded-xl p-4">
              <div className="text-brand-600 text-xl mt-0.5">{item.icon}</div>
              <div>
                <h4 className="font-semibold text-sm">{item.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="text-sm font-medium">Message</label>
            <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
