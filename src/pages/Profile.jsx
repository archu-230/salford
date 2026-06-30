import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaBox, FaEdit } from 'react-icons/fa';
import { useApp } from '../context/AppContext.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Profile() {
  const { user, logout, updateProfile, orders } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '' });
  const [tab, setTab] = useState('orders');

  useEffect(() => {
    if (!user) navigate('/login');
    else setForm({ name: user.name, mobile: user.mobile || '' });
  }, [user, navigate]);

  if (!user) return null;

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ ...form, email: user.email, id: user.id });
    setEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Profile' }]} />
      <h1 className="text-2xl font-bold mb-6">My Account</h1>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-6 text-center sticky top-24">
            <div className="w-20 h-20 mx-auto rounded-full bg-brand-600 flex items-center justify-center text-white text-2xl font-bold mb-3">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="font-bold">{user.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
            <div className="flex flex-col gap-2 mt-6">
              <button onClick={() => setTab('orders')} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium ${tab === 'orders' ? 'bg-brand-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-dark-700'}`}>
                <FaBox /> My Orders
              </button>
              <button onClick={() => setTab('profile')} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium ${tab === 'profile' ? 'bg-brand-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-dark-700'}`}>
                <FaUser /> Profile Details
              </button>
              <button onClick={logout} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                <FaSignOutAlt /> Logout
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          {tab === 'orders' && (
            orders.length === 0 ? (
              <EmptyState icon="📦" title="No orders yet" message="When you place an order, it will show up here." actionLabel="Start Shopping" actionTo="/shop" />
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-5">
                    <div className="flex flex-wrap justify-between gap-2 mb-3">
                      <div>
                        <p className="font-semibold text-sm">Order #{order.id}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(order.date).toLocaleDateString()}</p>
                      </div>
                      <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-medium px-3 py-1 rounded-full h-fit">
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {order.items.map(item => (
                        <div key={`${item.id}-${item.size}`} className="flex items-center gap-3">
                          <img src={item.images[0]} alt="" className="w-10 h-10 rounded object-cover" />
                          <p className="text-sm flex-1 line-clamp-1">{item.title}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">x{item.qty}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center mt-3 pt-3 border-t dark:border-dark-700 text-sm">
                      <span className="text-gray-500 dark:text-gray-400">Cash on Delivery</span>
                      <span className="font-bold">₹{order.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === 'profile' && (
            <div className="bg-white dark:bg-dark-800 border dark:border-dark-700 rounded-xl p-6 max-w-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Profile Details</h3>
                <button onClick={() => setEditing(!editing)} className="text-brand-600 text-sm flex items-center gap-1.5">
                  <FaEdit size={12} /> {editing ? 'Cancel' : 'Edit'}
                </button>
              </div>
              {editing ? (
                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Mobile</label>
                    <input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border dark:border-dark-700 dark:bg-dark-900" />
                  </div>
                  <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2 rounded-lg text-sm font-medium">Save Changes</button>
                </form>
              ) : (
                <div className="space-y-3 text-sm">
                  <div><span className="text-gray-500 dark:text-gray-400">Name:</span> <span className="font-medium ml-2">{user.name}</span></div>
                  <div><span className="text-gray-500 dark:text-gray-400">Email:</span> <span className="font-medium ml-2">{user.email}</span></div>
                  <div><span className="text-gray-500 dark:text-gray-400">Mobile:</span> <span className="font-medium ml-2">{user.mobile || 'Not provided'}</span></div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
