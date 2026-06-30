import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa';
import { useApp } from '../context/AppContext.jsx';

export default function Register() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = 'Enter a valid 10-digit mobile number';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.confirmPassword !== form.password) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const { confirmPassword, ...data } = form;
    const success = register(data);
    if (success) navigate('/login');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-2xl shadow-lg p-8 animate-fade-in">
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-xl mb-3">S</div>
          <h1 className="text-2xl font-bold">Create Account</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Join Salford and start shopping</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Full Name</label>
            <div className="relative mt-1">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="Muthu" />
            </div>
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="relative mt-1">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="sakthisiva8486@gmail.com" />
            </div>
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Mobile Number</label>
            <div className="relative mt-1">
              <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="10-digit number" />
            </div>
            {errors.mobile && <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="relative mt-1">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="••••••••" />
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Confirm Password</label>
            <div className="relative mt-1">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="w-full pl-9 pr-3 py-2.5 rounded-lg border dark:border-dark-700 dark:bg-dark-900 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="••••••••" />
            </div>
            {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
          </div>
          <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white py-2.5 rounded-lg font-semibold transition-colors">
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Already have an account? <Link to="/login" className="text-brand-600 font-medium hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
