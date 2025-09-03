import React from 'react';

interface InfiniteLogoProps {
  className?: string;
  size?: number;
}

export const InfiniteLogo: React.FC<InfiniteLogoProps> = ({ className = "", size = 32 }) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M8 10C8 6.68629 10.6863 4 14 4H18C21.3137 4 24 6.68629 24 10V10C24 13.3137 21.3137 16 18 16H14C10.6863 16 8 18.6863 8 22V22C8 25.3137 10.6863 28 14 28H18C21.3137 28 24 25.3137 24 22"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="14" cy="10" r="2" fill="currentColor" />
        <circle cx="18" cy="22" r="2" fill="currentColor" />
      </svg>
      <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        Infinity Links
      </span>
    </div>
  );
};