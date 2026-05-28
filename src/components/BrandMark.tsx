import React from 'react';

interface BrandMarkProps {
  className?: string;
  labelClassName?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-9 w-9',
  labelClassName = 'text-[15px]',
}) => {
  return (
    <svg
      viewBox="0 0 46 46"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="brand-mark-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="46" height="46" rx="16" fill="url(#brand-mark-gradient)" />
      <text
        x="23"
        y="28"
        textAnchor="middle"
        fill="#020617"
        fontSize="18"
        fontWeight="800"
        className={labelClassName}
        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', 'Segoe UI', sans-serif", letterSpacing: '-0.03em' }}
      >
        BMC
      </text>
    </svg>
  );
};
