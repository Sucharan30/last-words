import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sampleStories } from '@/lib/data/storiesData';
import { sampleTraditions } from '@/lib/data/traditionsData';
import { ArrowLeft, ArrowRight, MapPin, Calendar, Volume2, Video, Share2, Sparkles, HeartHandshake } from 'lucide-react';

interface StoryDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return sampleStories.map((s) => ({
    slug: s.slug,
  }));
}

export default function StoryDetailPage({ params }: StoryDetailPageProps) {
  const story = sampleStories.find((s) => s.slug === params.slug);

  if (!story) {
    notFound();
  }

  // Linked tradition if any
  const connectedTradition = sampleTraditions.find(
    (t) => t.slug === story.tradition_slug
  );

  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Editorial Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-parsi-gold hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Stories Archive</span>
          </Link>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-parsi-gold font-medium">
              <span className="uppercase tracking-wider text-parsi-orange font-semibold">
                Oral Memoir
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-parsi-orange" />
                {story.contributor_location || 'Global Diaspora'}
              </span>
              {story.contributor_age && (
                <>
                  <span>•</span>
                  <span>Contributor Age: {story.contributor_age}</span>
                </>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {story.title}
            </h1>

            <p className="font-serif italic text-lg sm:text-xl text-parsi-gold-light">
              Told by {story.contributor_name}
            </p>
          </div>
        </div>
      </section>

      {/* Main Story Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        
        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden shadow-warm-lg border-2 border-parsi-gold/30 h-80 sm:h-96 relative">
          <img
            src={story.featured_image}
            alt={story.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
            <p className="text-sm text-parsi-ivory/90 font-serif italic">
              Oral recording documented for The Last Words archive.
            </p>
          </div>
        </div>

        {/* Audio / Video Snippet Placeholder Card */}
        {(story.audio_url || story.video_url) && (
          <div className="p-6 rounded-2xl bg-parsi-indigo text-parsi-ivory border border-parsi-gold/30 shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-parsi-gold flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-parsi-orange" />
                <span>Recorded Oral Interview Audio Snippet</span>
              </span>
              <span className="text-[11px] bg-parsi-indigo-deep px-2.5 py-0.5 rounded-full text-parsi-gold border border-parsi-gold/20">
                Archived Recording
              </span>
            </div>
            <p className="text-xs text-parsi-ivory/80 leading-relaxed font-sans">
              Audio excerpt from interview with {story.contributor_name}. Audio player architecture is ready for future MP3 / streaming integration.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <audio controls className="w-full h-10 rounded-lg outline-none">
                <source src={story.audio_url} type="audio/mpeg" />
                Your browser does not support audio playback.
              </audio>
            </div>
          </div>
        )}

        {/* Full Story Prose */}
        <article className="prose prose-lg max-w-none text-parsi-indigo/85 leading-relaxed font-sans space-y-6 text-base sm:text-lg">
          {story.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </article>

        {/* Contributor Verification Card */}
        <div className="p-8 rounded-3xl bg-parsi-beige/50 border border-parsi-beige-dark/60 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-parsi-indigo text-parsi-gold flex items-center justify-center font-serif text-2xl font-bold shrink-0 border-2 border-parsi-gold/40">
            {story.contributor_name.charAt(0)}
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h4 className="font-serif text-lg font-bold text-parsi-indigo">
                {story.contributor_name}
              </h4>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                Consent Verified
              </span>
            </div>
            <p className="text-xs text-parsi-indigo/70 font-sans">
              Contributed from {story.contributor_location}. Preserved with family approval for intergenerational education.
            </p>
          </div>
        </div>

        {/* Linked Tradition Card if available */}
        {connectedTradition && (
          <div className="p-6 rounded-2xl bg-parsi-ivory border-2 border-parsi-gold/40 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-parsi-orange font-semibold">
                Explore Linked Tradition
              </span>
              <h4 className="font-serif text-xl font-bold text-parsi-indigo">
                {connectedTradition.title}
              </h4>
              <p className="text-xs text-parsi-indigo/70">
                {connectedTradition.description}
              </p>
            </div>
            <Link
              href={`/traditions/${connectedTradition.slug}`}
              className="px-5 py-2.5 rounded-full bg-parsi-indigo text-parsi-gold hover:bg-parsi-indigo-light text-xs uppercase tracking-wider font-semibold transition-all shrink-0 flex items-center gap-1.5"
            >
              <span>Learn About This Ceremony</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="pt-8 border-t border-parsi-beige flex items-center justify-between">
          <Link
            href="/stories"
            className="text-xs uppercase tracking-wider font-semibold text-parsi-indigo/70 hover:text-parsi-indigo flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Stories</span>
          </Link>
          <Link
            href="/share-story"
            className="px-5 py-2.5 rounded-full bg-parsi-orange text-parsi-ivory text-xs uppercase tracking-wider font-semibold hover:bg-parsi-orange-hover"
          >
            Share Your Story
          </Link>
        </div>

      </div>

    </div>
  );
}

