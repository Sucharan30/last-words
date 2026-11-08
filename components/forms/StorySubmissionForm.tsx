'use client';

import React, { useState } from 'react';
import { contentService } from '@/lib/services/contentService';
import { Sparkles, ShieldCheck, Upload, AlertCircle, CheckCircle2, Clock, Info, HeartHandshake } from 'lucide-react';

export default function StorySubmissionForm() {
  const [formData, setFormData] = useState({
    contributor_name: '',
    email: '',
    title: '',
    category: 'oral-histories',
    story_content: '',
    consent_given: false,
    publication_permission: false,
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [successResult, setSuccessResult] = useState<{
    submitted: boolean;
    id?: string;
    isLocalFallback?: boolean;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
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
      setFileError('Allowed formats: JPEG, PNG, or WebP.');
      setSelectedFile(null);
      setImagePreview(null);
      return;
    }

    if (file.size > maxSizeBytes) {
      setFileError('File size exceeds the 5MB limit.');
      setSelectedFile(null);
      setImagePreview(null);
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.title.trim() || !formData.story_content.trim()) {
      setErrorMessage('Please provide both a Story Title and Story Content.');
      return;
    }

    if (!formData.consent_given || !formData.publication_permission) {
      setErrorMessage('You must review and check both consent checkboxes to proceed.');
      return;
    }

    setLoading(true);

    try {
      // Use local preview data URL if local or mock
      const imageUrl = imagePreview || undefined;

      const res = await contentService.submitStory({
        contributor_name: formData.contributor_name || 'Anonymous',
        email: formData.email,
        title: formData.title,
        story_content: formData.story_content,
        category: formData.category,
        image_url: imageUrl,
        consent_given: formData.consent_given,
      });

      if (res.success) {
        setSuccessResult({
          submitted: true,
          id: res.id,
          isLocalFallback: res.isLocalFallback,
        });
      } else {
        setErrorMessage(res.error || 'Failed to submit story. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred during submission.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Important Notice regarding Pending Status */}
      <div className="p-5 rounded-2xl bg-parsi-beige/70 border border-parsi-gold/50 flex gap-4 items-start text-xs text-parsi-indigo">
        <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="font-serif text-sm block text-parsi-indigo">
            Curator Review & Consent Policy:
          </strong>
          <p className="leading-relaxed">
            To safeguard community integrity and family privacy, submitted stories <strong>never appear immediately on the public archive</strong>. Every submission is held in a protected <em>Pending Review</em> queue for curator verification.
          </p>
        </div>
      </div>

      {successResult?.submitted ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-parsi-ivory border-2 border-emerald-500 shadow-warm-lg text-center space-y-6 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Submission Received Successfully
            </span>
            <h3 className="font-serif text-3xl font-bold text-parsi-indigo">
              Thank You for Preserving Your Family&apos;s Memory
            </h3>
            <p className="text-sm text-parsi-indigo/80 font-sans max-w-lg mx-auto leading-relaxed">
              Your submission has been safely recorded under reference ID <code className="bg-parsi-beige px-2 py-0.5 rounded font-mono text-xs">{successResult.id}</code>.
            </p>
          </div>

          {/* Mode Clarification */}
          {successResult.isLocalFallback ? (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs text-left space-y-1 font-sans">
              <span className="font-bold flex items-center gap-1 text-amber-800">
                <Info className="w-4 h-4" /> Local Development Mode Notice:
              </span>
              <p>
                Supabase credentials are not currently configured in <code>.env.local</code>. Your submission has been saved to the browser&apos;s local curator store and is visible immediately in the <strong>Admin Dashboard (/admin/submissions)</strong> for local demonstration!
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs text-left space-y-1 font-sans">
              <span className="font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Supabase Database Notice:
              </span>
              <p>
                Your story has been inserted into the Supabase <code>submissions</code> table with <code>status = &apos;pending&apos;</code>. The administrator can review and approve it from the admin portal.
              </p>
            </div>
          )}

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => {
                setSuccessResult(null);
                setFormData({
                  contributor_name: '',
                  email: '',
                  title: '',
                  category: 'oral-histories',
                  story_content: '',
                  consent_given: false,
                  publication_permission: false,
                });
                setSelectedFile(null);
                setImagePreview(null);
              }}
              className="px-6 py-2.5 rounded-full bg-parsi-indigo text-parsi-gold font-semibold text-xs uppercase tracking-wider hover:bg-parsi-indigo-light"
            >
              Submit Another Story
            </button>
          </div>
        </div>
      ) : (
        /* The Submission Form */
        <form
          onSubmit={handleSubmit}
          className="p-8 sm:p-12 rounded-3xl bg-parsi-ivory border border-parsi-beige-dark/50 shadow-warm-lg space-y-6"
        >
          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Row 1: Contributor Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                Contributor Name <span className="text-parsi-indigo/50 font-normal lowercase">(optional / anonymous)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Meher Cooper or Anonymous"
                value={formData.contributor_name}
                onChange={(e) => setFormData({ ...formData, contributor_name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                Email Address <span className="text-parsi-indigo/50 font-normal lowercase">(if you&apos;d like a response)</span>
              </label>
              <input
                type="email"
                placeholder="e.g. name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans"
              />
            </div>
          </div>

          {/* Row 2: Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                Story Title <span className="text-parsi-orange">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Navroz Mornings in Dadar Parsi Colony"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
                Cultural Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans"
              >
                <option value="oral-histories">Oral Histories & Elders</option>
                <option value="ceremonies">Ceremonies & Rites (Navjote, Lagan)</option>
                <option value="culinary">Culinary Traditions & Recipes</option>
                <option value="sacred-places">Sacred Places & Colonies</option>
                <option value="community-migration">Migration & Diaspora</option>
              </select>
            </div>
          </div>

          {/* Story Narrative Content */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
              Personal Story or Elder Interview <span className="text-parsi-orange">*</span>
            </label>
            <textarea
              required
              rows={8}
              placeholder="Tell your story here. Describe the sensory details—the scent of sandalwood, words spoken by your grandparents, the recipes, the laughter, or the journeys taken..."
              value={formData.story_content}
              onChange={(e) => setFormData({ ...formData, story_content: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-parsi-ivory-light border border-parsi-indigo/30 focus:border-parsi-gold focus:outline-none text-sm font-sans leading-relaxed"
            />
          </div>

          {/* Optional Photo Upload */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-parsi-indigo/80 block">
              Optional Historical Photograph or Family Document (Max 5MB)
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-parsi-beige/40 border-2 border-dashed border-parsi-beige-dark">
              <input
                type="file"
                id="photo-upload"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
              <label
                htmlFor="photo-upload"
                className="px-4 py-2 rounded-xl bg-parsi-indigo text-parsi-gold hover:bg-parsi-indigo-light text-xs font-semibold uppercase tracking-wider cursor-pointer flex items-center gap-2"
              >
                <Upload className="w-4 h-4 text-parsi-orange" />
                <span>Select Image</span>
              </label>

              <span className="text-xs text-parsi-indigo/60 font-sans">
                {selectedFile ? selectedFile.name : 'JPEG, PNG, or WebP up to 5MB.'}
              </span>

              {imagePreview && (
                <div className="ml-auto w-14 h-14 rounded-lg overflow-hidden border border-parsi-gold shrink-0">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            {fileError && <p className="text-xs text-red-600 font-sans">{fileError}</p>}
          </div>

          {/* Consent Checkboxes */}
          <div className="pt-4 border-t border-parsi-beige space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={formData.consent_given}
                onChange={(e) => setFormData({ ...formData, consent_given: e.target.checked })}
                className="mt-1 w-4 h-4 rounded border-parsi-indigo/40 text-parsi-orange focus:ring-parsi-orange"
              />
              <span className="text-xs text-parsi-indigo/80 leading-relaxed font-sans">
                <strong>Informed Consent:</strong> I confirm that the memories, stories, and photographs submitted are shared with the consent of the individuals or families involved.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={formData.publication_permission}
                onChange={(e) => setFormData({ ...formData, publication_permission: e.target.checked })}
                className="mt-1 w-4 h-4 rounded border-parsi-indigo/40 text-parsi-orange focus:ring-parsi-orange"
              />
              <span className="text-xs text-parsi-indigo/80 leading-relaxed font-sans">
                <strong>Publication Permission:</strong> I grant <em>The Last Words – Generations Exchange</em> permission to preserve and present this story in the educational archive upon curator review.
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3.5 rounded-full bg-parsi-orange hover:bg-parsi-orange-hover text-parsi-ivory font-semibold text-xs uppercase tracking-wider transition-all shadow-md disabled:opacity-50"
            >
              {loading ? 'Submitting to Archive...' : 'Submit Story for Curator Review'}
            </button>
          </div>
        </form>
      )}

    </div>
  );
}

