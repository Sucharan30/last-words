import React from 'react';
import { AlertCircle, Loader2, Archive } from 'lucide-react';
import Link from 'next/link';

export function LoadingState({ message = 'Loading archive records...' }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="p-12 rounded-2xl bg-heritage-beige-dark/40 border border-heritage-gold/30 text-center space-y-3"
    >
      <Loader2 className="w-8 h-8 text-heritage-red mx-auto animate-spin" aria-hidden="true" />
      <p className="font-serif text-lg text-heritage-charcoal">{message}</p>
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load archive content',
  message = 'Please try refreshing the page. If the issue persists, the archive curator can review it.',
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="p-8 rounded-2xl bg-heritage-beige-dark/50 border-2 border-heritage-red/40 text-center space-y-4 max-w-xl mx-auto"
    >
      <AlertCircle className="w-8 h-8 text-heritage-red mx-auto" aria-hidden="true" />
      <div className="space-y-1">
        <h3 className="font-serif text-2xl font-medium text-heritage-charcoal">{title}</h3>
        <p className="text-sm text-heritage-charcoal/80 font-sans">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-5 py-2.5 rounded-full bg-heritage-red text-heritage-beige hover:bg-heritage-red-dark font-display text-xs uppercase tracking-wider transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  message,
  actionHref,
  actionLabel,
}: {
  title: string;
  message: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="p-10 sm:p-14 rounded-3xl bg-heritage-beige-dark/40 border border-heritage-gold/40 text-center space-y-4">
      <div className="w-12 h-12 rounded-full bg-heritage-charcoal text-heritage-gold mx-auto flex items-center justify-center border border-heritage-gold/40">
        <Archive className="w-5 h-5" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-heritage-charcoal">{title}</h3>
      <p className="text-sm sm:text-base text-heritage-charcoal/80 max-w-lg mx-auto leading-relaxed font-sans">
        {message}
      </p>
      {actionHref && actionLabel && (
        <div className="pt-2">
          <Link
            href={actionHref}
            className="inline-block px-6 py-3 rounded-full bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors"
          >
            {actionLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
