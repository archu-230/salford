import React from 'react';
import { Link } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';

export default function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center flex-wrap gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
      <Link to="/" className="flex items-center gap-1 hover:text-brand-600 transition-colors">
        <FaHome size={12} /> Home
      </Link>
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <FaChevronRight size={10} />
          {item.to ? (
            <Link to={item.to} className="hover:text-brand-600 transition-colors">{item.label}</Link>
          ) : (
            <span className="text-gray-700 dark:text-gray-200 font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
