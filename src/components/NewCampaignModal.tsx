import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Campaign, ContentNiche } from '../types/growth';
import type { CopyBundle } from '../i18n/translations';
import { parseVideoUrl } from '../utils/videoParser';

interface NewCampaignModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (campaign: Campaign) => void;
  copy: CopyBundle;
}

const NICHES: ContentNiche[] = ['vlog', 'food', 'tech', 'music', 'education', 'comedy'];

export function NewCampaignModal({ open, onClose, onCreate, copy }: NewCampaignModalProps) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [niche, setNiche] = useState<ContentNiche>('vlog');
  const [currentViews, setCurrentViews] = useState('250');
  const [targetViews, setTargetViews] = useState('10000');
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const parsed = url.trim() ? parseVideoUrl(url) : null;

  const formatLabel = (fmt: string | null) => {
    switch (fmt) {
      case 'youtube_shorts':
        return 'YouTube Shorts';
      case 'youtube_video':
        return 'YouTube Video';
      case 'facebook_reel':
        return 'Facebook Reel';
      case 'facebook_video':
        return 'Facebook Video';
      default:
        return '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const checked = parseVideoUrl(url);
    if (!checked.valid || !checked.platform || !checked.format) {
      setError(checked.error || 'Enter a valid YouTube or Facebook video URL.');
      return;
    }

    const cleanTitle = title.trim();
    if (cleanTitle.length < 4) {
      setError(copy.modal.errTitle);
      return;
    }

    const parsedCurrent = Math.max(0, Number.parseInt(currentViews, 10) || 0);
    const parsedTarget = Number.parseInt(targetViews, 10) || 0;
    if (parsedTarget <= 0 || parsedTarget < parsedCurrent) {
      setError(copy.modal.errTarget);
      return;
    }

    const newCampaign: Campaign = {
      id: `cmp_${Date.now()}`,
      title: cleanTitle,
      url: checked.canonicalUrl,
      platform: checked.platform,
      format: checked.format,
      videoId: checked.videoId,
      embedUrl: checked.embedUrl,
      niche,
      currentViews: parsedCurrent,
      targetViews: parsedTarget,
      ctrPercent: checked.platform === 'youtube' ? 6.8 : 7.5,
      status: parsedCurrent >= parsedTarget ? 'completed' : 'active',
      hashtags:
        checked.platform === 'youtube'
          ? ['#YouTubeSL', '#SriLanka', '#OrganicGrowth']
          : ['#FBReelsSL', '#SriLanka', '#FacebookWatch'],
      completedChannels: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onCreate(newCampaign);
    setUrl('');
    setTitle('');
    setCurrentViews('250');
    setTargetViews('10000');
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-campaign-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
    >
      <div className="w-full max-w-lg bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div>
            <h2 id="new-campaign-title" className="text-lg font-semibold text-slate-900">
              {copy.modal.title}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{copy.modal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.modal.cancel}
            className="p-2 -mr-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="campaign-url" className="block text-sm font-medium text-slate-700 mb-1.5">
              {copy.modal.urlLabel}
            </label>
            <input
              id="campaign-url"
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              placeholder={copy.modal.urlPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
            />
            {parsed?.valid && (
              <p className="mt-1.5 text-xs font-medium text-emerald-700">
                {copy.modal.detectedPrefix} {formatLabel(parsed.format)}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="campaign-title"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {copy.modal.videoTitleLabel}
            </label>
            <input
              id="campaign-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(null);
              }}
              placeholder={copy.modal.videoTitlePlaceholder}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label
                htmlFor="campaign-niche"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {copy.modal.nicheLabel}
              </label>
              <select
                id="campaign-niche"
                value={niche}
                onChange={(e) => setNiche(e.target.value as ContentNiche)}
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              >
                {NICHES.map((n) => (
                  <option key={n} value={n}>
                    {copy.niches[n]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="campaign-current"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {copy.modal.currentViewsLabel}
              </label>
              <input
                id="campaign-current"
                type="number"
                min={0}
                value={currentViews}
                onChange={(e) => setCurrentViews(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="campaign-target"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {copy.modal.targetViewsLabel}
              </label>
              <input
                id="campaign-target"
                type="number"
                min={100}
                value={targetViews}
                onChange={(e) => setTargetViews(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
            >
              {copy.modal.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              {copy.modal.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
