import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Circle, Clock, Copy } from 'lucide-react';
import type { Campaign, Language, ShareChannel } from '../types/growth';
import type { CopyBundle } from '../i18n/translations';
import { generateSharePost, getPeakPostingWindows } from '../utils/growthEngine';

interface AutoShareViewProps {
  campaigns: Campaign[];
  selectedCampaignId: string | null;
  onSelectCampaign: (id: string) => void;
  onToggleChannelDone: (campaignId: string, channel: ShareChannel) => void;
  copy: CopyBundle;
  language: Language;
}

const CHANNELS: ShareChannel[] = [
  'facebook_groups',
  'whatsapp',
  'telegram',
  'youtube_community',
];

export function AutoShareView({
  campaigns,
  selectedCampaignId,
  onSelectCampaign,
  onToggleChannelDone,
  copy,
  language,
}: AutoShareViewProps) {
  const [activeChannel, setActiveChannel] = useState<ShareChannel>('facebook_groups');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedCampaign = useMemo(() => {
    if (campaigns.length === 0) return null;
    return campaigns.find((c) => c.id === selectedCampaignId) ?? campaigns[0];
  }, [campaigns, selectedCampaignId]);

  const peakWindows = useMemo(() => getPeakPostingWindows(), []);

  const copyToClipboard = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback
    }
    setCopiedId(key);
    window.setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1800);
  };

  if (!selectedCampaign) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {copy.autoshare.heading}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{copy.autoshare.subheading}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
          {copy.autoshare.noCampaigns}
        </div>
      </div>
    );
  }

  const generated = generateSharePost(
    selectedCampaign.title,
    selectedCampaign.url,
    selectedCampaign.platform,
    activeChannel,
    selectedCampaign.hashtags,
    language
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {copy.autoshare.heading}
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-2xl">{copy.autoshare.subheading}</p>
      </div>

      {/* Campaign Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <label htmlFor="share-campaign-select" className="text-sm font-medium text-slate-700">
          {copy.autoshare.selectCampaign}
        </label>
        <select
          id="share-campaign-select"
          value={selectedCampaign.id}
          onChange={(e) => onSelectCampaign(e.target.value)}
          className="w-full sm:w-96 px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
        >
          {campaigns.map((c) => (
            <option key={c.id} value={c.id}>
              [{c.platform === 'youtube' ? 'YouTube' : 'Facebook'}] {c.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Channel Templates & UTM Link */}
        <section className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900 mb-3">
              {copy.autoshare.channelTemplateTitle}
            </h2>
            <div
              role="tablist"
              aria-label="Share channels"
              className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {CHANNELS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  role="tab"
                  aria-selected={activeChannel === ch}
                  onClick={() => setActiveChannel(ch)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    activeChannel === ch
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {copy.channels[ch]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-medium text-slate-500">
                {copy.autoshare.trackedLinkLabel}
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard('link', generated.trackedUrl)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900"
              >
                {copiedId === 'link' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    {copy.autoshare.copied}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    {copy.autoshare.copyLink}
                  </>
                )}
              </button>
            </div>
            <div className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs text-slate-700 break-all">
              {generated.trackedUrl}
            </div>
          </div>

          <div>
            <textarea
              aria-label={copy.autoshare.channelTemplateTitle}
              readOnly
              rows={7}
              value={generated.message}
              className="w-full p-4 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg leading-relaxed focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => copyToClipboard('post', generated.message)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap"
              >
                {copiedId === 'post' ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    {copy.autoshare.copied}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    {copy.autoshare.copyPost}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleChannelDone(selectedCampaign.id, activeChannel)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  selectedCampaign.completedChannels.includes(activeChannel)
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {selectedCampaign.completedChannels.includes(activeChannel)
                  ? copy.autoshare.done
                  : copy.autoshare.markDone}
              </button>
            </div>
          </div>
        </section>

        {/* Right: Distribution Checklist & Peak Hours */}
        <div className="xl:col-span-5 space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  {copy.autoshare.checklistTitle}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">{copy.autoshare.checklistHint}</p>
              </div>
              <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                {selectedCampaign.completedChannels.length}/4
              </span>
            </div>
            <ul className="divide-y divide-slate-200">
              {CHANNELS.map((ch) => {
                const isDone = selectedCampaign.completedChannels.includes(ch);
                return (
                  <li key={ch} className="px-6 py-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleChannelDone(selectedCampaign.id, ch)}
                      className="flex items-center gap-3 text-left flex-1 min-w-0"
                    >
                      {isDone ? (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                      )}
                      <span
                        className={`text-sm ${
                          isDone ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
                        }`}
                      >
                        {copy.channels[ch]}
                      </span>
                    </button>
                    <span
                      className={`text-xs font-medium ${
                        isDone ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {isDone ? copy.autoshare.done : copy.autoshare.markDone}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-slate-900">
                  {copy.autoshare.peakHoursTitle}
                </h2>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">{copy.autoshare.peakHoursSub}</p>
            </div>
            <ul className="divide-y divide-slate-200">
              {peakWindows.map((win) => (
                <li key={win.id} className="px-6 py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-900">
                      {language === 'si' ? win.regionSi : win.regionEn}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      <span
                        className={
                          win.platform === 'youtube'
                            ? 'font-medium text-red-700'
                            : 'font-medium text-blue-700'
                        }
                      >
                        {win.platform === 'youtube' ? 'YouTube' : 'Facebook'}
                      </span>{' '}
                      · {language === 'si' ? win.bestDaysSi : win.bestDaysEn}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono font-semibold tabular-nums text-slate-900">
                      {win.timeRange}
                    </div>
                    <div className="text-xs text-emerald-700 font-medium">{win.multiplier}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
