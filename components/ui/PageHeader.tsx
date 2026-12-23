import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  tagline: string;
  title: string;
  subtitle?: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
}

export default function PageHeader({
  tagline,
  title,
  subtitle,
  description,
  backHref,
  backLabel,
  children,
}: PageHeaderProps) {
  return (
    <section className="bg-heritage-charcoal text-heritage-beige py-16 lg:py-24 relative overflow-hidden border-b-2 border-heritage-gold/40">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 20%, rgba(201, 162, 39, 0.25), transparent 65%)',
        }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
        {backHref && backLabel && (
          <div className="flex justify-center">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-widest text-heritage-gold hover:text-heritage-beige transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>
          </div>
        )}

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-heritage-overlay border border-heritage-gold/40 text-heritage-gold font-display text-xs uppercase tracking-widest">
          <span>{tagline}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-heritage-beige leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="font-display text-base sm:text-lg uppercase tracking-wider text-heritage-gold">
            {subtitle}
          </p>
        )}

        {description && (
          <p className="text-base sm:text-lg text-heritage-beige/85 max-w-3xl mx-auto leading-relaxed font-sans">
            {description}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
