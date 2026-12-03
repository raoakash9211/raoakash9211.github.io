import React from 'react';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

/**
 * Simple, bold geometric industrial mark for Vista Scaffoldings.
 * Designed for high legibility on headers, footers, catalogues, and stationery.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-9 h-9', inverted = false }) => {
  const bg = inverted ? '#FFFFFF' : '#0B1F3A';
  const fg = inverted ? '#0B1F3A' : '#FFFFFF';
  const steel = inverted ? '#334155' : '#94A3B8';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="4" fill={bg} />
      {/* Outer vertical scaffolding standards */}
      <rect x="8.5" y="7" width="3.5" height="26" fill={fg} />
      <rect x="28" y="7" width="3.5" height="26" fill={fg} />
      {/* Top & bottom structural ledgers */}
      <rect x="12" y="8" width="16" height="3" fill={steel} />
      <rect x="12" y="29" width="16" height="3" fill={steel} />
      {/* Bold geometric V-truss diagonal bracing */}
      <path d="M12.5 11L20 27.5L27.5 11" stroke={fg} strokeWidth="3.8" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
};
