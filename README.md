# Salford – Sports E-Commerce Website

A fully responsive, frontend-only sports e-commerce website built with React (Vite), Tailwind CSS, React Router, and Context API. No backend or database is used — all data (cart, wishlist, users, orders) is persisted via browser Local Storage.

## Tech Stack
- React.js (Vite)
- React Router DOM
- Tailwind CSS
- Context API
- Local Storage
- React Icons
- React Hot Toast (notifications)

## Getting Started

1. Extract this folder and open it in VS Code.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open the URL shown in the terminal (usually http://localhost:5173).

## Build for Production
```
npm run build
npm run preview
```

## Features
- Home, Shop, Categories, Product Details, Cart, Wishlist, Checkout, Login, Register, Profile, About, Contact, FAQ, 404 pages
- Sticky responsive navbar with search, categories dropdown, wishlist/cart counters, dark mode toggle, mobile menu
- Product filtering by category, brand, price, and rating; sorting and pagination
- Product detail page with image gallery, hover zoom, specifications, reviews, related & recently viewed products
- Cart with quantity controls, discount, delivery charge, and grand total calculation
- Wishlist with move-to-cart functionality
- Frontend-only authentication (Register/Login) with Local Storage and form validation
- Checkout flow (Cash on Delivery only) that generates a WhatsApp order summary link
- Dark mode, toast notifications, loading skeletons, breadcrumbs, empty states, scroll-to-top button

## Notes
- This is a frontend-only demo project — no real backend, payment gateway, or database is connected.
- Update the WhatsApp number in `src/pages/Checkout.jsx` (`WHATSAPP_NUMBER`) to your own number before using.
- Product images are sourced from Unsplash for demo purposes.
