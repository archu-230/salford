import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function StarRating({ rating, size = 14, showCount, count }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-yellow-400" style={{ fontSize: size }}>
        {[...Array(5)].map((_, i) => {
          if (i < full) return <FaStar key={i} />;
          if (i === full && half) return <FaStarHalfAlt key={i} />;
          return <FaRegStar key={i} />;
        })}
      </div>
      {showCount && <span className="text-xs text-gray-500 dark:text-gray-400">({count})</span>}
    </div>
  );
}
