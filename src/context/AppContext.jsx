import React, { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const AppContext = createContext();

const getStored = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }) {
  const [cart, setCart] = useState(() => getStored('salford_cart', []));
  const [wishlist, setWishlist] = useState(() => getStored('salford_wishlist', []));
  const [user, setUser] = useState(() => getStored('salford_session', null));
  const [recentlyViewed, setRecentlyViewed] = useState(() => getStored('salford_recent', []));
  const [darkMode, setDarkMode] = useState(() => getStored('salford_theme', false));
  const [orders, setOrders] = useState(() => getStored('salford_orders', []));

  useEffect(() => localStorage.setItem('salford_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('salford_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('salford_session', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('salford_recent', JSON.stringify(recentlyViewed)), [recentlyViewed]);
  useEffect(() => localStorage.setItem('salford_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => {
    localStorage.setItem('salford_theme', JSON.stringify(darkMode));
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const addToCart = (product, qty = 1, size = null) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id && i.size === size);
      if (existing) {
        return prev.map(i =>
          i.id === product.id && i.size === size ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...product, qty, size }];
    });
    toast.success(`${product.title} added to cart`);
  };

  const removeFromCart = (id, size = null) => {
    setCart(prev => prev.filter(i => !(i.id === id && i.size === size)));
    toast.success('Removed from cart');
  };

  const updateQty = (id, size, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(i => (i.id === id && i.size === size ? { ...i, qty } : i)));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        toast.success('Removed from wishlist');
        return prev.filter(i => i.id !== product.id);
      }
      toast.success('Added to wishlist');
      return [...prev, product];
    });
  };

  const isInWishlist = (id) => wishlist.some(i => i.id === id);

  const moveToCart = (product) => {
    addToCart(product, 1);
    setWishlist(prev => prev.filter(i => i.id !== product.id));
  };

  const addRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(i => i.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  };

  const register = (data) => {
    const users = getStored('salford_users', []);
    if (users.find(u => u.email === data.email)) {
      toast.error('Email already registered');
      return false;
    }
    const newUser = { ...data, id: Date.now() };
    localStorage.setItem('salford_users', JSON.stringify([...users, newUser]));
    toast.success('Registration successful! Please login.');
    return true;
  };

  const login = (email, password) => {
    const users = getStored('salford_users', []);
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const { password, ...safeUser } = found;
      setUser(safeUser);
      toast.success(`Welcome back, ${safeUser.name}!`);
      return true;
    }
    toast.error('Invalid email or password');
    return false;
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  const updateProfile = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
    const users = getStored('salford_users', []);
    const updatedUsers = users.map(u => (u.email === updates.email || u.id === updates.id ? { ...u, ...updates } : u));
    localStorage.setItem('salford_users', JSON.stringify(updatedUsers));
    toast.success('Profile updated');
  };

  const placeOrder = (orderDetails) => {
    const order = {
      id: 'ORD' + Date.now(),
      date: new Date().toISOString(),
      items: cart,
      ...orderDetails,
      status: 'Placed',
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return order;
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AppContext.Provider
      value={{
        cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
        wishlist, toggleWishlist, isInWishlist, moveToCart,
        recentlyViewed, addRecentlyViewed,
        user, register, login, logout, updateProfile,
        darkMode, setDarkMode,
        orders, placeOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
