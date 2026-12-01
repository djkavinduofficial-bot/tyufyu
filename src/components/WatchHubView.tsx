import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import type { Campaign } from '../types/growth';
import type { CopyBundle } from '../i18n/translations';
import { formatViewCount } from '../utils/videoParser';
import { VideoThumbnail } from './VideoThumbnail';

interface WatchHubViewProps {
  campaigns: Campaign[];
  copy: CopyBundle;
}

export function WatchHubView({ campaigns, copy }: WatchHubViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [loopQueue, setLoopQueue] = useState(true);
  const [intervalSec, setIntervalSec] = useState(45);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [copiedHub, setCopiedHub] = useState(false);

  const safeIndex = campaigns.length > 0 ? Math.min(activeIndex, campaigns.length - 1) : 0;
  const activeVideo = campaigns[safeIndex] ?? null;

  useEffect(() => {
    setSecondsLeft(intervalSec);
  }, [intervalSec, safeIndex]);

  useEffect(() => {
    if (!autoAdvance || campaigns.length <= 1) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setActiveIndex((curr) => {
            const next = curr + 1;
            if (next < campaigns.length) return next;
            return loopQueue ? 0 : curr;
          });
          return intervalSec;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [autoAdvance, campaigns.length, intervalSec, loopQueue]);

  const handlePrev = () => {
    if (campaigns.length === 0) return;
    setActiveIndex((curr) => (curr - 1 + campaigns.length) % campaigns.length);
  };

  const handleNext = () => {
    if (campaigns.length === 0) return;
    setActiveIndex((curr) => (curr + 1) % campaigns.length);
  };

  const handleCopyHub = async () => {
    const ids = campaigns.map((c) => c.videoId || c.id).join(',');
    const shareUrl = `${window.location.origin}${window.location.pathname}?hub=${encodeURIComponent(ids)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Clipboard fallback
    }
    setCopiedHub(true);
    window.setTimeout(() => setCopiedHub(false), 1800);
  };

  if (!activeVideo) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {copy.watchhub.heading}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{copy.watchhub.subheading}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
          {copy.watchhub.emptyQueue}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {copy.watchhub.heading}
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">{copy.watchhub.subheading}</p>
        </div>
        <button
          type="button"
          onClick={handleCopyHub}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          {copiedHub ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              {copy.watchhub.copiedHub}
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              {copy.watchhub.copyHubLink}
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Player Column */}
        <section className="xl:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          {activeVideo.platform === 'youtube' && activeVideo.embedUrl ? (
            <div className="aspect-video bg-slate-950 w-full">
              <iframe
                key={activeVideo.id}
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="aspect-video relative bg-slate-900 overflow-hidden flex items-end">
              {activeVideo.thumbnailUrl && (
                <img
                  src={activeVideo.thumbnailUrl}
                  alt={activeVideo.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-65"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/20" />
              <div className="relative z-10 p-6 sm:p-8 max-w-xl text-white">
                <div className="text-xs font-medium text-blue-300">
                  {copy.watchhub.fbNoticeTitle}
                </div>
                <h2 className="mt-1.5 text-xl font-bold leading-snug">{activeVideo.title}</h2>
                <p className="mt-2 text-sm text-slate-200">{copy.watchhub.fbNoticeBody}</p>
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  {copy.watchhub.openOriginal}
                </a>
              </div>
            </div>
          )}

          {/* Playback & Auto-Advance Controls */}
          <div className="p-5 border-t border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900 truncate">
                  {activeVideo.title}
                </h2>
                <div className="mt-0.5 text-xs text-slate-500">
                  <span
                    className={
                      activeVideo.platform === 'youtube'
                        ? 'font-medium text-red-700'
                        : 'font-medium text-blue-700'
                    }
                  >
                    {activeVideo.platform === 'youtube' ? 'YouTube' : 'Facebook'}
                  </span>{' '}
                  ·{' '}
                  <span className="font-mono tabular-nums">
                    {formatViewCount(activeVideo.currentViews)} /{' '}
                    {formatViewCount(activeVideo.targetViews)}
                  </span>
                </div>
              </div>

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.watchhub.openOriginal}
              </a>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={copy.watchhub.prevVideo}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                >
                  <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.watchhub.prevVideo}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={copy.watchhub.nextVideo}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                >
                  {copy.watchhub.nextVideo}
                  <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setAutoAdvance((v) => !v)}
                  aria-pressed={autoAdvance}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    autoAdvance
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {autoAdvance ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {copy.watchhub.autoAdvance}
                  {autoAdvance && (
                    <span className="font-mono tabular-nums ml-1 text-slate-300">
                      ({secondsLeft}s)
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setLoopQueue((v) => !v)}
                  aria-pressed={loopQueue}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    loopQueue
                      ? 'bg-slate-100 border-slate-300 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.watchhub.loopQueue}
                </button>

                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <span>{copy.watchhub.intervalLabel}</span>
                  <select
                    aria-label={copy.watchhub.intervalLabel}
                    value={intervalSec}
                    onChange={(e) => setIntervalSec(Number(e.target.value))}
                    className="px-2 py-1 text-xs font-mono bg-white border border-slate-300 rounded-md text-slate-800"
                  >
                    <option value={30}>30s</option>
                    <option value={45}>45s</option>
                    <option value={90}>90s</option>
                    <option value={120}>120s</option>
                  </select>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Queue Sidebar */}
        <section className="xl:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">{copy.watchhub.queueTitle}</h2>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              {safeIndex + 1}/{campaigns.length}
            </span>
          </div>
          <ul className="divide-y divide-slate-200">
            {campaigns.map((item, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`w-full px-5 py-3.5 flex items-center gap-3 text-left transition-colors ${
                      isCurrent ? 'bg-slate-50' : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <VideoThumbnail
                      src={item.thumbnailUrl}
                      title={item.title}
                      platform={item.platform}
                      className="w-20 h-12"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-slate-900 truncate">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        <span
                          className={
                            item.platform === 'youtube' ? 'text-red-700' : 'text-blue-700'
                          }
                        >
                          {item.platform === 'youtube' ? 'YouTube' : 'Facebook'}
                        </span>
                        {isCurrent && (
                          <>
                            {' '}
                            · <span className="font-medium text-slate-900">{copy.watchhub.nowPlaying}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
