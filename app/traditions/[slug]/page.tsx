import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sampleTraditions } from '@/lib/data/traditionsData';
import { sampleStories } from '@/lib/data/storiesData';
import { Sparkles, ArrowLeft, ArrowRight, CheckCircle2, BookOpen, HeartHandshake, MapPin } from 'lucide-react';

interface TraditionDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return sampleTraditions.map((t) => ({
    slug: t.slug,
  }));
}

export default function TraditionDetailPage({ params }: TraditionDetailPageProps) {
  const tradition = sampleTraditions.find((t) => t.slug === params.slug);

  if (!tradition) {
    notFound();
  }

  // Find related stories connected to this tradition
  const relatedStories = sampleStories.filter(
    (s) => s.tradition_slug === tradition.slug
  );

  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Breadcrumb & Hero Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <Link
            href="/traditions"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-parsi-gold hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Traditions</span>
          </Link>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">
              Category: {tradition.category}
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              {tradition.title}
            </h1>
            {tradition.subtitle && (
              <p className="font-serif italic text-xl sm:text-2xl text-parsi-gold-light">
                {tradition.subtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Full-width Image Showcase */}
        <div className="rounded-3xl overflow-hidden shadow-warm-lg border-2 border-parsi-gold/30 relative h-96 lg:h-[450px]">
          <img
            src={tradition.image_url}
            alt={tradition.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
            <p className="text-sm sm:text-base text-parsi-ivory/90 font-serif italic max-w-2xl">
              &ldquo;{tradition.description}&rdquo;
            </p>
          </div>
        </div>

        {/* Narrative & Explanation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Prose */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-parsi-indigo">
              Cultural & Ceremonial Practice
            </h2>
            <div className="prose prose-lg max-w-none text-parsi-indigo/85 leading-relaxed font-sans space-y-4 whitespace-pre-line">
              {tradition.content}
            </div>

            {/* Historical Significance Callout */}
            {tradition.historical_significance && (
              <div className="mt-8 p-6 rounded-2xl bg-parsi-beige/50 border-l-4 border-parsi-orange space-y-2">
                <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold block">
                  Historical Significance
                </span>
                <p className="text-sm sm:text-base text-parsi-indigo/80 font-serif leading-relaxed italic">
                  {tradition.historical_significance}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar: Key Ritual Elements */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-parsi-indigo text-parsi-ivory border border-parsi-gold/30 shadow-md space-y-4">
              <h3 className="font-serif text-lg font-bold text-parsi-gold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-parsi-orange" />
                <span>Sacred Elements</span>
              </h3>
              <ul className="space-y-3">
                {tradition.key_elements?.map((elem, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-parsi-ivory/85">
                    <CheckCircle2 className="w-4 h-4 text-parsi-gold shrink-0 mt-0.5" />
                    <span>{elem}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contribute Prompt */}
            <div className="p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/60 shadow-sm space-y-3">
              <h4 className="font-serif text-base font-bold text-parsi-indigo">
                Have a family memory of this tradition?
              </h4>
              <p className="text-xs text-parsi-indigo/70 leading-relaxed font-sans">
                Contribute your oral history, photographs, or recollections to be archived under this ceremony.
              </p>
              <Link
                href="/share-story"
                className="inline-block w-full text-center py-2.5 rounded-xl bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                Share Your Story
              </Link>
            </div>
          </div>

        </section>

        {/* Section: Related Community Stories */}
        <section className="pt-8 border-t border-parsi-beige space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">
                Oral Archive Connections
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-parsi-indigo">
                Community Voices Connected to {tradition.title}
              </h2>
            </div>
            <Link
              href="/stories"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-parsi-orange hover:text-parsi-orange-hover"
            >
              <span>Explore All Stories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {relatedStories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedStories.map((story) => (
                <Link
                  key={story.id}
                  href={`/stories/${story.slug}`}
                  className="group p-6 rounded-2xl bg-parsi-ivory border border-parsi-beige-dark/50 hover:border-parsi-gold shadow-sm hover:shadow-warm-lg transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-xs text-parsi-orange font-semibold">
                      Recorded from {story.contributor_name} {story.contributor_age && `(Age ${story.contributor_age})`}
                    </span>
                    <h4 className="font-serif text-xl font-bold text-parsi-indigo group-hover:text-parsi-orange transition-colors">
                      {story.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-parsi-indigo/70 line-clamp-3 leading-relaxed font-sans">
                      {story.short_description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-parsi-beige flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-parsi-orange group-hover:text-parsi-indigo">
                    <span>Read Oral Memoir</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-parsi-beige/40 text-center space-y-3">
              <p className="font-serif text-lg text-parsi-indigo">Be the first to share an oral memory for {tradition.title}</p>
              <p className="text-xs text-parsi-indigo/70 max-w-md mx-auto">
                No approved public stories are linked to this tradition yet. We invite you to record your family&apos;s memories.
              </p>
              <Link
                href="/share-story"
                className="inline-block px-5 py-2.5 rounded-full bg-parsi-orange text-parsi-ivory text-xs uppercase tracking-wider font-semibold"
              >
                Submit Story
              </Link>
            </div>
          )}
        </section>

      </div>

    </div>
  );
}

