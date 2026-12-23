import React, { useId } from 'react';

interface FlameLogoProps {
  className?: string;
  size?: number;
  title?: string;
}

/**
 * Reusable inline SVG flame emblem for The Last Words – Generations Exchange.
 * Features an outer teardrop flame with a curved tip and a lighter inner flame,
 * transitioning smoothly from deep red (#A62B1F) to flame orange (#E8731A) to gold (#C9A227).
 */
export default function FlameLogo({
  className = '',
  size = 40,
  title = 'The Last Words Sacred Flame Emblem',
}: FlameLogoProps) {
  const uid = useId().replace(/:/g, '');
  const outerGradientId = `flame-outer-${uid}`;
  const innerGradientId = `flame-inner-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={outerGradientId} x1="32" y1="60" x2="32" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A62B1F" />
          <stop offset="55%" stopColor="#E8731A" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
        <linearGradient id={innerGradientId} x1="32" y1="54" x2="32" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8731A" />
          <stop offset="55%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#F5E9D7" />
        </linearGradient>
      </defs>

      {/* Subtle circular base pedestal */}
      <ellipse cx="32" cy="56" rx="14" ry="2.5" fill="#C9A227" fillOpacity="0.35" />

      {/* Outer teardrop flame with curved tip */}
      <path
        d="M33.5 5C34.2 13.4 42.8 19.2 46.8 27.6C50.4 35.1 48.2 46.8 39.8 52.2C36.6 54.3 33.4 55 31.6 55C22.4 55 15.2 47.7 15.2 38.2C15.2 29.8 21.1 24.1 24.8 18.8C27.9 14.3 29.1 9.5 33.5 5Z"
        fill={`url(#${outerGradientId})`}
      />

      {/* Lighter inner flame */}
      <path
        d="M32.2 22.5C33.4 27.8 38.6 31.4 39.6 37.2C40.5 42.8 37.2 48.6 32.1 49.4C26.9 50.2 22.4 45.7 22.8 39.8C23.2 34.1 28.4 29.3 32.2 22.5Z"
        fill={`url(#${innerGradientId})`}
      />
    </svg>
  );
}
