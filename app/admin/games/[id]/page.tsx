'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Check, AlertCircle, HelpCircle } from 'lucide-react';

interface GameEditFormProps {
  params: {
    id: string;
  };
}

export default function AdminGameEditPage({ params }: GameEditFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'action',
    description: '',
    instructions: '',
    controls: '',
    seoTitle: '',
    seoDescription: '',
    canonicalUrl: '',
    isActive: true,
    isIndexable: true,
  });

  useEffect(() => {
    async function loadGame() {
      try {
        const res = await fetch(`/api/admin/games/${params.id}`);
        if (!res.ok) throw new Error('Game not found');
        const data = await res.json();
        setFormData({
          title: data.title || '',
          slug: data.slug || '',
          category: data.category || 'action',
          description: data.description || '',
          instructions: data.instructions || '',
          controls: data.controls || '',
          seoTitle: data.seoTitle || '',
          seoDescription: data.seoDescription || '',
          canonicalUrl: data.canonicalUrl || '',
          isActive: data.isActive !== false,
          isIndexable: data.isIndexable !== false,
        });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadGame();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const res = await fetch(`/api/admin/games/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to update game SEO');
      }

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-400">
        Loading game SEO settings...
      </div>
    );
  }

  // Calculate character counters for Google Search snippet limits
  const seoTitleLength = formData.seoTitle.length;
  const seoDescLength = formData.seoDescription.length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href="/admin/games"
        className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Games List
      </Link>

      <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-2">
        <h1 className="text-2xl font-bold text-white">
          Edit SEO Metadata: {formData.title}
        </h1>
        <p className="text-xs text-gray-400">
          Configure on-page SEO, canonical URLs, and indexability controls for Google Search.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 flex-shrink-0" />
          <span>SEO settings updated successfully! Changes will reflect on live pages.</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Game Info */}
        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-surface-border pb-2">
            Game Identity
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Game Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-surface-dark border border-surface-border text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                URL Slug (lowercase-with-hyphens)
              </label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                className="w-full px-3 py-2 rounded-lg bg-surface-dark border border-surface-border text-white font-mono text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SEO Metadata Card */}
        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-surface-border pb-2">
            Search Engine Optimization (SEO)
          </h2>

          {/* SEO Title */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-gray-300">
                Custom SEO Title (Optional)
              </label>
              <span className={`text-[11px] ${seoTitleLength > 60 ? 'text-amber-400' : 'text-gray-400'}`}>
                {seoTitleLength}/60 recommended chars
              </span>
            </div>
            <input
              type="text"
              placeholder={`${formData.title} - Play Free Online Game | PlayGemo`}
              value={formData.seoTitle}
              onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-surface-dark border border-surface-border text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Leave blank to automatically use standard SEO formula: <em>&ldquo;Title - Play Free Online Game | PlayGemo&rdquo;</em>
            </p>
          </div>

          {/* SEO Description */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-gray-300">
                Custom SEO Meta Description (Optional)
              </label>
              <span className={`text-[11px] ${seoDescLength > 160 ? 'text-amber-400' : 'text-gray-400'}`}>
                {seoDescLength}/160 recommended chars
              </span>
            </div>
            <textarea
              rows={3}
              placeholder={`Play ${formData.title} online for free on PlayGemo. Discover gameplay, instructions and more browser games.`}
              value={formData.seoDescription}
              onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-surface-dark border border-surface-border text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Leave blank to use the standard high-converting fallback description.
            </p>
          </div>

          {/* Canonical URL */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Custom Canonical URL (Optional)
            </label>
            <input
              type="url"
              placeholder={`https://playgemo.com/games/${formData.slug || 'game-slug'}`}
              value={formData.canonicalUrl}
              onChange={(e) => setFormData({ ...formData, canonicalUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-surface-dark border border-surface-border text-white text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none font-mono"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Only populate if this game is syndicated from or canonicalized to an external authoritative domain.
            </p>
          </div>
        </div>

        {/* Indexing & Publication Flags */}
        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-surface-border pb-2">
            Crawling & Indexation Flags
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-start gap-3 p-3 rounded-xl bg-surface-dark border border-surface-border cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="mt-0.5 rounded border-gray-700 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <span className="text-xs font-semibold text-white block">Active (Publicly Accessible)</span>
                <span className="text-[11px] text-gray-400">
                  When unchecked, the page immediately returns 404 and is excluded from the sitemap.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl bg-surface-dark border border-surface-border cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isIndexable}
                onChange={(e) => setFormData({ ...formData, isIndexable: e.target.checked })}
                className="mt-0.5 rounded border-gray-700 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <span className="text-xs font-semibold text-white block">Indexable (Search Engines)</span>
                <span className="text-[11px] text-gray-400">
                  Controls the `robots: index/noindex` tag and sitemap presence.
                </span>
              </div>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4">
          <Link
            href="/admin/games"
            className="px-4 py-2 rounded-lg bg-surface-card border border-surface-border text-gray-300 text-xs font-semibold hover:text-white"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

