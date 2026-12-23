import React from 'react';
import FlameLogo from '@/components/ui/FlameLogo';

interface CulturalPlaceholderVisualProps {
  title: string;
  subtitle?: string;
  label?: string;
  className?: string;
  variant?: 'sacred' | 'archival' | 'portrait';
}

/**
 * Editorial placeholder visual used until original cultural photographs or
 * public-domain historical assets are supplied by Site Admin: Theia Ginwalla.
 * Never fabricates historical photos or uses unrelated stock imagery.
 */
export default function CulturalPlaceholderVisual({
  title,
  subtitle,
  label = 'Archival Visual Slot',
  className = 'h-60',
  variant = 'sacred',
}: CulturalPlaceholderVisualProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-heritage-charcoal text-heritage-beige flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
      role="img"
      aria-label={`${title}: ${label}`}
    >
      {/* Subtle geometric arch border */}
      <div className="absolute inset-3 rounded-xl border border-heritage-gold/30 pointer-events-none" />
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            variant === 'sacred'
              ? 'radial-gradient(circle at 50% 35%, rgba(232, 115, 26, 0.35), transparent 65%)'
              : 'radial-gradient(circle at 50% 50%, rgba(201, 162, 39, 0.25), transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center space-y-2.5 max-w-xs">
        <FlameLogo size={variant === 'portrait' ? 42 : 34} title={title} />
        <span className="font-display text-[10px] uppercase tracking-widest text-heritage-gold px-2.5 py-0.5 rounded-full border border-heritage-gold/35 bg-heritage-overlay">
          {label}
        </span>
        {subtitle && (
          <p className="font-serif text-sm text-heritage-beige/85 leading-snug">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
