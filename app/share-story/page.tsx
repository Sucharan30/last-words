import React from 'react';
import StorySubmissionForm from '@/components/forms/StorySubmissionForm';
import { HeartHandshake, Sparkles, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Share Your Story | The Last Words – Generations Exchange',
  description: 'Contribute your family memories, elder interviews, or cultural photographs to the permanent digital Zoroastrian archive.',
};

export default function ShareStoryPage() {
  return (
    <div className="bg-parsi-ivory text-parsi-indigo min-h-screen">
      
      {/* Header */}
      <section className="bg-parsi-indigo-deep text-parsi-ivory py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-parsi-indigo border border-parsi-gold/40 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <HeartHandshake className="w-3.5 h-3.5 text-parsi-orange" />
            <span>Community Contribution</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Share Your Family Story
          </h1>

          <p className="text-base text-parsi-ivory/80 max-w-xl mx-auto font-sans leading-relaxed">
            Record a memory, an elder interview, or a traditional recipe. Help preserve our heritage for future generations.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <StorySubmissionForm />
      </div>

    </div>
  );
}

