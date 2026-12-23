import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, MapPin, Volume2, Video } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CulturalPlaceholderVisual from '@/components/ui/CulturalPlaceholderVisual';
import { contentService } from '@/lib/services/contentService';

export const dynamic = 'force-dynamic';

interface StoryDetailPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: StoryDetailPageProps): Promise<Metadata> {
  const story = await contentService.getStoryBySlug(params.slug, true);
  if (!story) return { title: 'Story Not Found | The Last Words' };
  return {
    title: `${story.title} | Community Stories | The Last Words`,
    description: story.short_description,
  };
}

export default async function StoryDetailPage({ params }: StoryDetailPageProps) {
  const story = await contentService.getStoryBySlug(params.slug, true);

  if (!story) {
    notFound();
  }

  const connectedTradition = story.tradition_slug
    ? await contentService.getTraditionBySlug(story.tradition_slug, true)
    : null;

  const allLinkedTraditions = [
    ...(connectedTradition ? [connectedTradition] : []),
    ...(story.linked_traditions || []).filter(
      (lt) => !connectedTradition || lt.id !== connectedTradition.id
    ),
  ];

  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Community Oral History"
        title={story.title}
        subtitle={`Shared by ${story.contributor_name}${story.contributor_age ? ` (Age ${story.contributor_age})` : ''}`}
        backHref="/stories"
        backLabel="Back to Community Stories"
      >
        {story.contributor_location && (
          <div className="flex justify-center pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs text-heritage-gold bg-heritage-overlay px-3 py-1 rounded-full border border-heritage-gold/30">
              <MapPin className="w-3.5 h-3.5 text-heritage-orange" aria-hidden="true" />
              <span>{story.contributor_location}</span>
            </span>
          </div>
        )}
      </PageHeader>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-12">
        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden shadow-warm-lg border-2 border-heritage-gold/40 bg-heritage-charcoal">
          {story.featured_image ? (
            <img
              src={story.featured_image}
              alt={story.title}
              className="w-full h-80 sm:h-96 object-cover"
            />
          ) : (
            <CulturalPlaceholderVisual
              title={story.title}
              label="Oral History Archive"
              className="h-64 sm:h-72"
              variant="archival"
            />
          )}
        </div>

        {/* Audio Recording */}
        {story.audio_url && (
          <div className="p-6 rounded-2xl bg-heritage-charcoal text-heritage-beige border border-heritage-gold/40 space-y-3">
            <div className="flex items-center gap-2 font-display text-xs uppercase tracking-wider text-heritage-gold">
              <Volume2 className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
              <span>Oral History Audio Recording</span>
            </div>
            <audio controls className="w-full">
              <source src={story.audio_url} />
              Your browser does not support audio playback.
            </audio>
          </div>
        )}

        {/* Video Snippet */}
        {story.video_url && (
          <div className="p-6 rounded-2xl bg-heritage-charcoal text-heritage-beige border border-heritage-gold/40 space-y-3">
            <div className="flex items-center gap-2 font-display text-xs uppercase tracking-wider text-heritage-gold">
              <Video className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
              <span>Recorded Video Excerpt</span>
            </div>
            <video controls className="w-full rounded-xl">
              <source src={story.video_url} />
              Your browser does not support video playback.
            </video>
          </div>
        )}

        {/* Story Body */}
        <article className="space-y-6 text-base sm:text-lg text-heritage-charcoal/90 leading-relaxed font-sans">
          {story.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>

        {/* Additional Story Media */}
        {story.media && story.media.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-heritage-beige-dark">
            <h2 className="font-serif text-2xl font-medium text-heritage-charcoal">
              Archive Media and Documents
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {story.media.map((m) => (
                <figure
                  key={m.id}
                  className="rounded-2xl overflow-hidden bg-heritage-beige-dark/50 border border-heritage-gold/40"
                >
                  {m.file_type === 'image' && (
                    <img
                      src={m.file_url}
                      alt={m.alt_text || m.caption || m.file_name}
                      className="w-full h-56 object-cover"
                    />
                  )}
                  {m.caption && (
                    <figcaption className="p-3 text-xs text-heritage-charcoal/85 font-sans">
                      {m.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Linked Traditions */}
        {allLinkedTraditions.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-heritage-beige-dark">
            <h2 className="font-serif text-2xl font-medium text-heritage-charcoal">
              Related Cultural Traditions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {allLinkedTraditions.map((tr) => (
                <Link
                  key={tr.id}
                  href={`/traditions/${tr.slug}`}
                  className="p-5 rounded-2xl bg-heritage-beige-dark/55 border border-heritage-gold/40 hover:border-heritage-orange flex items-center justify-between gap-4 group"
                >
                  <div>
                    <span className="font-display text-xs uppercase tracking-wider text-heritage-red">
                      Tradition
                    </span>
                    <h3 className="font-serif text-xl font-medium text-heritage-charcoal group-hover:text-heritage-red">
                      {tr.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-heritage-red shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="pt-8 border-t border-heritage-beige-dark flex items-center justify-between">
          <Link
            href="/stories"
            className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-heritage-charcoal/80 hover:text-heritage-red"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Community Stories</span>
          </Link>
          <Link
            href="/share-story"
            className="px-5 py-2.5 rounded-full bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors"
          >
            Share Your Story
          </Link>
        </div>
      </div>
    </div>
  );
}
