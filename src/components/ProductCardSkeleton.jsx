import React from 'react';

export default function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl overflow-hidden shadow-sm border dark:border-dark-700">
      <div className="skeleton h-48 w-full" />
      <div className="p-4 space-y-2">
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="skeleton h-5 w-1/2 rounded" />
      </div>
    </div>
  );
}
