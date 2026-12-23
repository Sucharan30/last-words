import React from 'react';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';

export const metadata = {
  title: 'Privacy and Consent Notice | The Last Words',
  description:
    'Draft privacy policy, data minimisation practices, and oral-history submission consent guidelines for The Last Words: Generations Exchange.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-heritage-beige text-heritage-charcoal min-h-screen">
      <PageHeader
        tagline="Draft Policy Notice"
        title="Privacy and Submission Consent"
        description="How personal memories, photographs, and contact details are handled across The Last Words digital archive."
        backHref="/share-story"
        backLabel="Back to Share Your Story"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-10">
        <div className="p-6 rounded-2xl bg-heritage-beige-dark border-l-4 border-heritage-red space-y-2 text-sm text-heritage-charcoal">
          <strong className="font-display text-xs uppercase tracking-widest text-heritage-red block">
            Draft Notice for Pre-Launch Review
          </strong>
          <p className="font-sans leading-relaxed">
            This document is a structured draft prepared for review by <strong>Theia Ginwalla</strong> (and parent, guardian, or institutional adviser where applicable) prior to public deployment. Consult local data protection requirements relevant to your jurisdiction.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-heritage-charcoal">
            1. Data Minimisation
          </h2>
          <p className="text-base text-heritage-charcoal/85 leading-relaxed font-sans">
            When you share a story on this website, we collect only the details needed to review and archive your memory: story title, story text, optional display name, optional private email address for follow-up, optional linked tradition, and any photograph or document you choose to upload.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-heritage-charcoal">
            2. Private Moderation and Informed Consent
          </h2>
          <p className="text-base text-heritage-charcoal/85 leading-relaxed font-sans">
            All submissions enter a private moderation queue accessible only to <strong>Site Admin: Theia Ginwalla</strong>. Pending stories and uploaded files are stored privately and never displayed publicly unless explicitly approved and published. You may choose whether your name appears alongside a published story or whether it is credited as &ldquo;Community Member&rdquo;.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-3xl font-medium text-heritage-charcoal">
            3. Contact Details and Removal Requests
          </h2>
          <p className="text-base text-heritage-charcoal/85 leading-relaxed font-sans">
            Optional email addresses provided on the submission form are kept strictly private for editorial verification and are never shared publicly or sold. Contributors or families may request edits, anonymisation, or removal of a published story at any time by contacting the site administrator (contact details to be finalised by Theia Ginwalla before launch).
          </p>
        </section>

        <div className="pt-6 border-t border-heritage-beige-dark">
          <Link
            href="/share-story"
            className="inline-block px-6 py-3 rounded-full bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors"
          >
            Return to Share Your Story
          </Link>
        </div>
      </div>
    </div>
  );
}
