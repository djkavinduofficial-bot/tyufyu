import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Plus,
  XCircle,
} from 'lucide-react';
import type {
  Campaign,
  ContentNiche,
  Language,
  Platform,
  VideoAuditResult,
} from '../types/growth';
import type { CopyBundle } from '../i18n/translations';
import { auditVideoMetadata } from '../utils/growthEngine';
import { parseVideoUrl } from '../utils/videoParser';

interface AnalyzerViewProps {
  copy: CopyBundle;
  language: Language;
  onAddCampaign: (campaign: Campaign) => void;
}

const NICHES: ContentNiche[] = ['vlog', 'food', 'tech', 'music', 'education', 'comedy'];

export function AnalyzerView({ copy, language, onAddCampaign }: AnalyzerViewProps) {
  const [url, setUrl] = useState('https://www.youtube.com/watch?v=M7lc1UVf-VE');
  const [title, setTitle] = useState('Colombo Street Food Night Tour');
  const [platform, setPlatform] = useState<Platform>('youtube');
  const [niche, setNiche] = useState<ContentNiche>('food');
  const [hashtagsRaw, setHashtagsRaw] = useState('#SriLankanFood #Colombo');
  const [hasHookInFirst3Sec, setHasHookInFirst3Sec] = useState(true);
  const [hasEndScreenCta, setHasEndScreenCta] = useState(false);

  const [fetchingMeta, setFetchingMeta] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [audit, setAudit] = useState<VideoAuditResult | null>(() =>
    auditVideoMetadata({
      title: 'Colombo Street Food Night Tour',
      platform: 'youtube',
      niche: 'food',
      hashtagsRaw: '#SriLankanFood #Colombo',
      hasHookInFirst3Sec: true,
      hasEndScreenCta: false,
    })
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [launched, setLaunched] = useState(false);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored in headless environments
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const handleAutoDetect = async () => {
    const parsed = parseVideoUrl(url);
    if (!parsed.valid || !parsed.platform) {
      setFormError(parsed.error || 'Enter a valid YouTube or Facebook link first.');
      return;
    }
    setFormError(null);
    setPlatform(parsed.platform);

    if (parsed.platform === 'youtube') {
      setFetchingMeta(true);
      try {
        const res = await fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(parsed.canonicalUrl)}&format=json`
        );
        if (res.ok) {
          const data = (await res.json()) as { title?: string };
          if (data.title) {
            setTitle(data.title);
          }
        }
      } catch {
        // Offline or blocked CORS fallback: keep user title editable
      } finally {
        setFetchingMeta(false);
      }
    }
  };

  const handleAnalyze = (e: FormEvent) => {
    e.preventDefault();
    const parsed = parseVideoUrl(url);
    if (!parsed.valid || !parsed.platform) {
      setFormError(parsed.error || 'Enter a valid YouTube or Facebook link.');
      return;
    }
    if (title.trim().length < 3) {
      setFormError(copy.modal.errTitle);
      return;
    }

    setFormError(null);
    setPlatform(parsed.platform);
    setLaunched(false);
    const result = auditVideoMetadata({
      title: title.trim(),
      platform: parsed.platform,
      niche,
      hashtagsRaw,
      hasHookInFirst3Sec,
      hasEndScreenCta,
    });
    setAudit(result);
  };

  const handleLaunchCampaign = () => {
    const parsed = parseVideoUrl(url);
    if (!parsed.valid || !parsed.platform || !parsed.format || !audit) {
      setFormError(parsed.error || 'Valid video URL required to launch a campaign.');
      return;
    }

    const cleanTags = hashtagsRaw
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    const newCampaign: Campaign = {
      id: `cmp_${Date.now()}`,
      title: title.trim(),
      url: parsed.canonicalUrl,
      platform: parsed.platform,
      format: parsed.format,
      videoId: parsed.videoId,
      embedUrl: parsed.embedUrl,
      niche,
      currentViews: 0,
      targetViews: 10000,
      ctrPercent: Number((4.5 + (audit.score / 100) * 5.2).toFixed(1)),
      status: 'active',
      hashtags: cleanTags.length >= 3 ? cleanTags : audit.suggestedHashtags,
      completedChannels: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onAddCampaign(newCampaign);
    setLaunched(true);
  };

  const scoreTone =
    audit && audit.score >= 85
      ? 'text-emerald-700'
      : audit && audit.score >= 65
        ? 'text-amber-700'
        : 'text-red-700';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {copy.analyzer.heading}
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-2xl">{copy.analyzer.subheading}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Input Form Column */}
        <form
          onSubmit={handleAnalyze}
          noValidate
          className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          {formError && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              {formError}
            </div>
          )}

          <div>
            <label htmlFor="audit-url" className="block text-sm font-medium text-slate-700 mb-1.5">
              {copy.analyzer.urlLabel}
            </label>
            <div className="flex gap-2">
              <input
                id="audit-url"
                type="url"
                value={url}
                onChange={(e) => {
                  const next = e.target.value;
                  setUrl(next);
                  const detected = parseVideoUrl(next);
                  if (detected.valid && detected.platform) {
                    setPlatform(detected.platform);
                  }
                  if (formError) setFormError(null);
                }}
                placeholder={copy.analyzer.urlPlaceholder}
                className="flex-1 min-w-0 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <button
                type="button"
                onClick={handleAutoDetect}
                disabled={fetchingMeta}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-300 rounded-lg hover:bg-slate-100 whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                {fetchingMeta ? copy.analyzer.fetching : copy.analyzer.fetchTitleBtn}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="audit-title"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {copy.analyzer.titleLabel}
            </label>
            <input
              id="audit-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder={copy.analyzer.titlePlaceholder}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <div className="mt-1 text-xs font-mono tabular-nums text-slate-400 text-right">
              {title.trim().length} chars
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="audit-platform"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {copy.analyzer.platformLabel}
              </label>
              <select
                id="audit-platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              >
                <option value="youtube">YouTube</option>
                <option value="facebook">Facebook</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="audit-niche"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                {copy.analyzer.nicheLabel}
              </label>
              <select
                id="audit-niche"
                value={niche}
                onChange={(e) => setNiche(e.target.value as ContentNiche)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              >
                {NICHES.map((n) => (
                  <option key={n} value={n}>
                    {copy.niches[n]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="audit-hashtags"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              {copy.analyzer.hashtagsLabel}
            </label>
            <input
              id="audit-hashtags"
              type="text"
              value={hashtagsRaw}
              onChange={(e) => setHashtagsRaw(e.target.value)}
              placeholder={copy.analyzer.hashtagsPlaceholder}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>

          <div className="space-y-2.5 pt-1">
            <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={hasHookInFirst3Sec}
                onChange={(e) => setHasHookInFirst3Sec(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-red-600 focus:ring-red-600"
              />
              <span>{copy.analyzer.hookCheck}</span>
            </label>

            <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={hasEndScreenCta}
                onChange={(e) => setHasEndScreenCta(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-red-600 focus:ring-red-600"
              />
              <span>{copy.analyzer.ctaCheck}</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap"
          >
            {copy.analyzer.analyzeBtn}
          </button>
        </form>

        {/* Results Column */}
        <div className="xl:col-span-7 space-y-6">
          {!audit ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
              {copy.analyzer.emptyPrompt}
            </div>
          ) : (
            <>
              {/* Diagnostic Checklist */}
              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
                      {copy.analyzer.readinessTitle}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {platform === 'youtube' ? 'YouTube' : 'Facebook'} · {copy.niches[niche]}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`text-2xl font-bold font-mono tabular-nums ${scoreTone}`}>
                        {audit.score}/100
                      </div>
                      <div className="text-xs text-slate-500">
                        {copy.analyzer.gradeLabel} {audit.grade}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleLaunchCampaign}
                      disabled={launched}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap disabled:bg-emerald-700"
                    >
                      {launched ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          {copy.analyzer.addedNotice}
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          {copy.analyzer.addToCampaigns}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <ul className="divide-y divide-slate-200">
                  {audit.checks.map((item) => (
                    <li key={item.id} className="px-6 py-3.5 flex items-start gap-3">
                      {item.status === 'pass' ? (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : item.status === 'warn' ? (
                        <AlertTriangle
                          className="w-4 h-4 text-amber-600 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="w-4 h-4 text-red-600 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-medium text-slate-900">
                            {language === 'si' ? item.labelSi : item.labelEn}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-slate-500 shrink-0">
                            {item.points}/{item.maxPoints}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {language === 'si' ? item.tipSi : item.tipEn}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Suggested Titles & Hashtags */}
              <section className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                <div className="p-6">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">
                    {copy.analyzer.suggestedTitles}
                  </h3>
                  <ul className="space-y-2">
                    {audit.suggestedTitles.map((variant, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-b-0"
                      >
                        <span className="text-sm text-slate-800">{variant}</span>
                        <button
                          type="button"
                          onClick={() => copyText(`title_${idx}`, variant)}
                          aria-label={`Copy title option ${idx + 1}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 whitespace-nowrap shrink-0"
                        >
                          {copiedKey === `title_${idx}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                              {copy.analyzer.copied}
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              {copy.analyzer.copy}
                            </>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {copy.analyzer.suggestedTags}
                    </h3>
                    <button
                      type="button"
                      onClick={() => copyText('tags', audit.suggestedHashtags.join(' '))}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 whitespace-nowrap"
                    >
                      {copiedKey === 'tags' ? copy.analyzer.copied : copy.analyzer.copy}
                    </button>
                  </div>
                  <p className="text-sm font-mono text-slate-700 break-words">
                    {audit.suggestedHashtags.join('  ')}
                  </p>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {copy.analyzer.seoDesc}
                    </h3>
                    <button
                      type="button"
                      onClick={() => copyText('desc', audit.seoDescription)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 whitespace-nowrap"
                    >
                      {copiedKey === 'desc' ? copy.analyzer.copied : copy.analyzer.copy}
                    </button>
                  </div>
                  <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                    {audit.seoDescription}
                  </pre>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
