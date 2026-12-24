import React from 'react';

interface BrandMarkProps {
  className?: string;
  accentColor?: string;
  strokeWidth?: number;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-6 h-6',
  accentColor = '#06B6D4',
  strokeWidth = 2.8,
}) => (
  <svg
    className={className}
    viewBox="0 0 42 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M4 9H11.5C15.642 9 19 12.358 19 16.5V23.5C19 27.642 15.642 31 11.5 31H4V9Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path
      d="M12.5 15L16.5 26L20.5 17L24.5 26L28.5 15"
      stroke={accentColor}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M27.5 9H33.5C36.261 9 38.5 11.239 38.5 14C38.5 16.761 36.261 19 33.5 19H27.5V31"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
