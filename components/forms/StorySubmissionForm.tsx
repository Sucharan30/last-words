'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Upload, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Tradition } from '@/types';

export default function StorySubmissionForm({ traditions = [] }: { traditions?: Tradition[] }) {
  const [formData, setFormData] = useState({
    contributor_name: '',
    email: '',
    title: '',
    category: 'oral-histories',
    related_tradition_slug: '',
    story_content: '',
    consent_given: false,
    display_name_consent: true,
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
  const maxSizeBytes = 5 * 1024 * 1024; // 5 MB

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    if (!e.target.files || e.target.files.length === 0) {
      setSelectedFile(null);
      setImagePreview(null);
      return;
    }

    const file = e.target.files[0];
    if (!allowedTypes.includes(file.type)) {
      setFileError('Accepted file types: JPEG, PNG, WebP images or PDF documents.');
      setSelectedFile(null);
      setImagePreview(null);
      return;
    }

    if (file.size > maxSizeBytes) {
      setFileError('File size exceeds the 5 MB limit.');
      setSelectedFile(null);
      setImagePreview(null);
      return;
    }

    setSelectedFile(file);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.title.trim() || !formData.story_content.trim()) {
      setErrorMessage('Please enter both a story title and your story text.');
      return;
    }

    if (!formData.consent_given) {
      setErrorMessage('Please confirm consent for review and archiving before submitting.');
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();
      payload.append('contributor_name', formData.contributor_name.trim() || 'Anonymous');
      payload.append('email', formData.email.trim());
      payload.append('title', formData.title.trim());
      payload.append('category', formData.category);
      payload.append('related_tradition_slug', formData.related_tradition_slug);
      payload.append('story_content', formData.story_content.trim());
      payload.append('consent_given', String(formData.consent_given));
      payload.append('display_name_consent', String(formData.display_name_consent));
      if (selectedFile) {
        payload.append('attachment', selectedFile);
      }

      const res = await fetch('/api/submissions', {
        method: 'POST',
        body: payload,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Unable to submit your story. Please check your entries.');
        return;
      }

      setSubmittedRef(data.referenceId);
    } catch {
      setErrorMessage('A network error occurred while submitting your story. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="p-5 rounded-2xl bg-heritage-beige-dark/65 border border-heritage-gold/50 flex gap-4 items-start text-xs sm:text-sm text-heritage-charcoal">
        <ShieldCheck className="w-5 h-5 text-heritage-red shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 font-sans">
          <strong className="font-display text-xs uppercase tracking-wider block text-heritage-red">
            Curator Review and Privacy Protection
          </strong>
          <p className="leading-relaxed text-heritage-charcoal/85">
            Submitted stories and photographs never appear automatically on the public website. Every submission enters a private pending review queue checked by <strong>Site Admin: Theia Ginwalla</strong>. Your email address is kept private and is never published.
          </p>
        </div>
      </div>

      {submittedRef ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-heritage-beige-dark/45 border-2 border-heritage-gold shadow-warm-lg text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-heritage-charcoal text-heritage-gold mx-auto flex items-center justify-center border border-heritage-gold/40">
            <CheckCircle2 className="w-8 h-8 text-heritage-orange" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <span className="font-display text-xs uppercase tracking-widest text-heritage-red">
              Submission Received (Pending Review)
            </span>
            <h2 className="font-serif text-3xl font-medium text-heritage-charcoal">
              Thank You for Sharing Your Memory
            </h2>
            <p className="text-sm text-heritage-charcoal/85 font-sans max-w-lg mx-auto leading-relaxed">
              Your story has been saved safely to the private moderation queue under reference ID{' '}
              <code className="bg-heritage-beige-dark px-2 py-0.5 rounded font-mono text-xs">{submittedRef}</code>.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmittedRef(null);
                setFormData({
                  contributor_name: '',
                  email: '',
                  title: '',
                  category: 'oral-histories',
                  related_tradition_slug: '',
                  story_content: '',
                  consent_given: false,
                  display_name_consent: true,
                });
                setSelectedFile(null);
                setImagePreview(null);
              }}
              className="px-6 py-2.5 rounded-full bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider transition-colors"
            >
              Share Another Story
            </button>
            <Link
              href="/stories"
              className="px-6 py-2.5 rounded-full bg-heritage-beige border border-heritage-gold/50 text-heritage-charcoal hover:bg-heritage-beige-dark font-display text-xs uppercase tracking-wider transition-colors"
            >
              Browse Published Stories
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-10 rounded-3xl bg-heritage-beige-dark/45 border border-heritage-gold/45 shadow-warm-lg space-y-6"
        >
          {errorMessage && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-heritage-red/10 border border-heritage-red text-heritage-red text-xs sm:text-sm flex items-center gap-3 font-medium"
            >
              <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="contributor_name" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
                Your Name (Optional)
              </label>
              <input
                id="contributor_name"
                type="text"
                placeholder="Your name or leave blank for Anonymous"
                value={formData.contributor_name}
                onChange={(e) => setFormData({ ...formData, contributor_name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 focus:border-heritage-orange focus:outline-none text-sm font-sans text-heritage-charcoal"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
                Contact Email (Optional, Kept Private)
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 focus:border-heritage-orange focus:outline-none text-sm font-sans text-heritage-charcoal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="story_title" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
                Story Title <span className="text-heritage-red">*</span>
              </label>
              <input
                id="story_title"
                type="text"
                required
                placeholder="e.g. Navroz Mornings in Our Family Home"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 focus:border-heritage-orange focus:outline-none text-sm font-sans text-heritage-charcoal"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="related_tradition" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
                Related Tradition (Optional)
              </label>
              <select
                id="related_tradition"
                value={formData.related_tradition_slug}
                onChange={(e) => setFormData({ ...formData, related_tradition_slug: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 focus:border-heritage-orange focus:outline-none text-sm font-sans text-heritage-charcoal"
              >
                <option value="">General Community Memory</option>
                {traditions.map((tr) => (
                  <option key={tr.id} value={tr.slug}>
                    {tr.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="story_content" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
              Your Story or Elder Memory <span className="text-heritage-red">*</span>
            </label>
            <textarea
              id="story_content"
              required
              rows={7}
              placeholder="Write in your own voice. Share family memories, recipes, celebrations, prayers, or reflections passed down across generations..."
              value={formData.story_content}
              onChange={(e) => setFormData({ ...formData, story_content: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-heritage-beige border border-heritage-charcoal/30 focus:border-heritage-orange focus:outline-none text-sm font-sans leading-relaxed text-heritage-charcoal"
            />
          </div>

          {/* Private File Attachment */}
          <div className="space-y-2">
            <label htmlFor="photo-upload" className="font-display text-xs uppercase tracking-wider text-heritage-charcoal block">
              Optional Family Photograph or Document (Max 5 MB)
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-heritage-beige border-2 border-dashed border-heritage-gold/55">
              <input
                type="file"
                id="photo-upload"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <label
                htmlFor="photo-upload"
                className="px-4 py-2 rounded-xl bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider cursor-pointer flex items-center gap-2 transition-colors"
              >
                <Upload className="w-4 h-4 text-heritage-orange" aria-hidden="true" />
                <span>Choose File</span>
              </label>

              <span className="text-xs text-heritage-charcoal/75 font-sans">
                {selectedFile ? selectedFile.name : 'JPEG, PNG, WebP or PDF (stored privately until reviewed).'}
              </span>

              {imagePreview && (
                <div className="ml-auto w-14 h-14 rounded-lg overflow-hidden border border-heritage-gold shrink-0">
                  <img src={imagePreview} alt="Selected upload preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            {fileError && <p className="text-xs text-heritage-red font-medium">{fileError}</p>}
          </div>

          {/* Consent Checkboxes */}
          <div className="pt-4 border-t border-heritage-beige-dark space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.display_name_consent}
                onChange={(e) => setFormData({ ...formData, display_name_consent: e.target.checked })}
                className="mt-1 w-4 h-4 accent-heritage-red"
              />
              <span className="text-xs sm:text-sm text-heritage-charcoal/85 leading-relaxed font-sans">
                <strong>Display Name Permission:</strong> You may display my name alongside this story if published (uncheck to publish as &ldquo;Community Member&rdquo;).
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={formData.consent_given}
                onChange={(e) => setFormData({ ...formData, consent_given: e.target.checked })}
                className="mt-1 w-4 h-4 accent-heritage-red"
              />
              <span className="text-xs sm:text-sm text-heritage-charcoal/85 leading-relaxed font-sans">
                <strong>Informed Consent and Publication Permission:</strong> I confirm that this story and any attached photograph are shared with the permission of the individuals concerned, and I grant <em>The Last Words: Generations Exchange</em> permission to review and archive them. See our{' '}
                <Link href="/privacy" className="text-heritage-red underline">
                  Privacy and Consent Notice
                </Link>.
              </span>
            </label>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 rounded-full bg-heritage-red hover:bg-heritage-red-dark text-heritage-beige font-display text-xs uppercase tracking-wider transition-colors shadow-sm disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Share Your Story for Review'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
