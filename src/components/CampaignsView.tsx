import { useMemo, useState } from 'react';
import {
  Pause,
  Play,
  Plus,
  Search,
  Share2,
  Trash2,
} from 'lucide-react';
import type { Campaign, CampaignStatus, Platform } from '../types/growth';
import type { CopyBundle } from '../i18n/translations';
import { formatViewCount } from '../utils/videoParser';
import { VideoThumbnail } from './VideoThumbnail';

interface CampaignsViewProps {
  campaigns: Campaign[];
  copy: CopyBundle;
  onOpenNewModal: () => void;
  onLogViews: (id: string, delta: number) => void;
  onToggleStatus: (id: string) => void;
  onDeleteCampaign: (id: string) => void;
  onOpenShareKit: (id: string) => void;
}

export function CampaignsView({
  campaigns,
  copy,
  onOpenNewModal,
  onLogViews,
  onToggleStatus,
  onDeleteCampaign,
  onOpenShareKit,
}: CampaignsViewProps) {
  const [platformFilter, setPlatformFilter] = useState<'all' | Platform>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | CampaignStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = useMemo(() => {
    const totalViews = campaigns.reduce((sum, c) => sum + c.currentViews, 0);
    const activeCount = campaigns.filter((c) => c.status === 'active').length;
    const avgCtr =
      campaigns.length > 0
        ? (campaigns.reduce((sum, c) => sum + c.ctrPercent, 0) / campaigns.length).toFixed(1)
        : '0.0';
    const totalSharesDone = campaigns.reduce((sum, c) => sum + c.completedChannels.length, 0);
    return { totalViews, activeCount, avgCtr, totalSharesDone };
  }, [campaigns]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return campaigns.filter((c) => {
      if (platformFilter !== 'all' && c.platform !== platformFilter) return false;
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      if (q) {
        const inTitle = c.title.toLowerCase().includes(q);
        const inTags = c.hashtags.some((t) => t.toLowerCase().includes(q));
        if (!inTitle && !inTags) return false;
      }
      return true;
    });
  }, [campaigns, platformFilter, statusFilter, searchQuery]);

  const hasActiveFilters =
    platformFilter !== 'all' || statusFilter !== 'all' || searchQuery.trim().length > 0;

  const statusText = (status: CampaignStatus) => {
    if (status === 'active') return copy.campaigns.active;
    if (status === 'paused') return copy.campaigns.paused;
    return copy.campaigns.completed;
  };

  const statusTone = (status: CampaignStatus) => {
    if (status === 'active') return 'text-emerald-700';
    if (status === 'paused') return 'text-amber-700';
    return 'text-slate-600';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {copy.campaigns.heading}
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-2xl">{copy.campaigns.subheading}</p>
      </div>

      {/* KPI Strip: flat single-elevation surface with hairline dividers */}
      <section
        aria-label="Campaign metrics summary"
        className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 overflow-hidden"
      >
        <div className="p-5 border-b border-r lg:border-b-0 border-slate-200">
          <div className="text-xs font-medium text-slate-500">{copy.campaigns.totalViews}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {stats.totalViews.toLocaleString('en-US')}
          </div>
        </div>
        <div className="p-5 border-b lg:border-b-0 lg:border-r border-slate-200">
          <div className="text-xs font-medium text-slate-500">{copy.campaigns.activeCampaigns}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {stats.activeCount}
          </div>
        </div>
        <div className="p-5 border-r border-slate-200">
          <div className="text-xs font-medium text-slate-500">{copy.campaigns.avgCtr}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {stats.avgCtr}%
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-slate-500">{copy.campaigns.channelsShared}</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {stats.totalSharesDone}
            <span className="text-sm font-normal text-slate-400">
              /{campaigns.length * 4}
            </span>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Platform filter"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {(['all', 'youtube', 'facebook'] as const).map((p) => {
              const label =
                p === 'all'
                  ? copy.campaigns.allPlatforms
                  : p === 'youtube'
                    ? copy.campaigns.youtube
                    : copy.campaigns.facebook;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatformFilter(p)}
                  aria-pressed={platformFilter === p}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-75 whitespace-nowrap ${
                    platformFilter === p
                      ? 'bg-white text-slate-900 ring-1 ring-slate-200 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <select
            aria-label="Filter by campaign status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | CampaignStatus)}
            className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            <option value="all">{copy.campaigns.allStatus}</option>
            <option value="active">{copy.campaigns.active}</option>
            <option value="paused">{copy.campaigns.paused}</option>
            <option value="completed">{copy.campaigns.completed}</option>
          </select>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={copy.campaigns.searchPlaceholder}
            aria-label={copy.campaigns.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Campaign List / Table */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl px-6 py-12 text-center">
          <h2 className="text-base font-semibold text-slate-900">{copy.campaigns.emptyTitle}</h2>
          <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
            {copy.campaigns.emptyBody}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setPlatformFilter('all');
                  setStatusFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
              >
                {copy.campaigns.resetFilters}
              </button>
            )}
            <button
              type="button"
              onClick={onOpenNewModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              {copy.campaigns.emptyAction}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {/* Mobile Stacked List (< md) */}
          <ul className="md:hidden divide-y divide-slate-200">
            {filtered.map((campaign) => {
              const pct = Math.min(
                100,
                Math.round((campaign.currentViews / Math.max(1, campaign.targetViews)) * 100)
              );
              const platformName = campaign.platform === 'youtube' ? 'YouTube' : 'Facebook';
              const formatTag =
                campaign.format === 'youtube_shorts'
                  ? 'Shorts'
                  : campaign.format === 'facebook_reel'
                    ? 'Reels'
                    : 'Video';

              return (
                <li key={campaign.id} className="p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <VideoThumbnail
                      src={campaign.thumbnailUrl}
                      title={campaign.title}
                      platform={campaign.platform}
                      className="w-20 h-12"
                    />
                    <div className="min-w-0 flex-1">
                      <a
                        href={campaign.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm font-semibold text-slate-900 hover:text-red-600 leading-snug line-clamp-2"
                      >
                        {campaign.title}
                      </a>
                      <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
                        <span
                          className={
                            campaign.platform === 'youtube'
                              ? 'font-medium text-red-700'
                              : 'font-medium text-blue-700'
                          }
                        >
                          {platformName} {formatTag}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={statusTone(campaign.status)}>
                          {statusText(campaign.status)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          CTR {campaign.ctrPercent.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between text-xs mb-1">
                      <span className="font-mono font-medium tabular-nums text-slate-900">
                        {formatViewCount(campaign.currentViews)}{' '}
                        <span className="text-slate-400 font-sans font-normal">
                          / {formatViewCount(campaign.targetViews)}
                        </span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-500">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          campaign.platform === 'youtube' ? 'bg-red-600' : 'bg-blue-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onLogViews(campaign.id, 500)}
                        aria-label={`${copy.campaigns.addViewsPrompt} for ${campaign.title}`}
                        className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                      >
                        {copy.campaigns.logViews}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenShareKit(campaign.id)}
                        aria-label={`${copy.campaigns.openShare} for ${campaign.title}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                      >
                        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {copy.campaigns.openShare}
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleStatus(campaign.id)}
                        aria-label={`${
                          campaign.status === 'active'
                            ? copy.campaigns.pause
                            : copy.campaigns.resume
                        } ${campaign.title}`}
                        className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
                      >
                        {campaign.status === 'active' ? (
                          <Pause className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Play className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCampaign(campaign.id)}
                        aria-label={`${copy.campaigns.deleteLabel} ${campaign.title}`}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop Data Table (>= md) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-4">{copy.campaigns.colVideo}</th>
                  <th className="py-3 px-3 w-[180px]">{copy.campaigns.colProgress}</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap w-[78px]">
                    {copy.campaigns.colCtr}
                  </th>
                  <th className="py-3 px-3 whitespace-nowrap w-[108px]">
                    {copy.campaigns.colStatus}
                  </th>
                  <th className="py-3 px-4 text-right whitespace-nowrap w-[256px]">
                    {copy.campaigns.colActions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((campaign) => {
                  const pct = Math.min(
                    100,
                    Math.round((campaign.currentViews / Math.max(1, campaign.targetViews)) * 100)
                  );
                  const platformName = campaign.platform === 'youtube' ? 'YouTube' : 'Facebook';
                  const formatTag =
                    campaign.format === 'youtube_shorts'
                      ? 'Shorts'
                      : campaign.format === 'facebook_reel'
                        ? 'Reels'
                        : 'Video';

                  return (
                    <tr key={campaign.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <VideoThumbnail
                            src={campaign.thumbnailUrl}
                            title={campaign.title}
                            platform={campaign.platform}
                            className="w-20 h-11"
                          />
                          <div className="min-w-0 flex-1">
                            <a
                              href={campaign.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block text-sm font-semibold text-slate-900 hover:text-red-600 truncate max-w-[240px] xl:max-w-[310px]"
                            >
                              {campaign.title}
                            </a>
                            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 whitespace-nowrap">
                              <span
                                className={
                                  campaign.platform === 'youtube'
                                    ? 'font-medium text-red-700'
                                    : 'font-medium text-blue-700'
                                }
                              >
                                {platformName} {formatTag}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate max-w-[120px]">
                                {copy.niches[campaign.niche]}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {campaign.completedChannels.length}/4
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-3">
                        <div className="flex items-baseline justify-between text-xs mb-1.5">
                          <span className="font-mono font-medium tabular-nums text-slate-900">
                            {formatViewCount(campaign.currentViews)}{' '}
                            <span className="text-slate-400 font-sans font-normal">
                              / {formatViewCount(campaign.targetViews)}
                            </span>
                          </span>
                          <span className="font-mono tabular-nums text-slate-500">{pct}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              campaign.platform === 'youtube' ? 'bg-red-600' : 'bg-blue-600'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </td>

                      <td className="py-3.5 px-3 text-right font-mono text-sm tabular-nums text-slate-700 whitespace-nowrap">
                        {campaign.ctrPercent.toFixed(1)}%
                      </td>

                      <td className="py-3.5 px-3 text-xs font-medium whitespace-nowrap">
                        <span className={statusTone(campaign.status)}>
                          {statusText(campaign.status)}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onLogViews(campaign.id, 500)}
                            aria-label={`${copy.campaigns.addViewsPrompt} for ${campaign.title}`}
                            className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 hover:border-slate-300 whitespace-nowrap"
                          >
                            {copy.campaigns.logViews}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenShareKit(campaign.id)}
                            aria-label={`${copy.campaigns.openShare} for ${campaign.title}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 hover:border-slate-300 whitespace-nowrap"
                          >
                            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{copy.campaigns.openShare}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleStatus(campaign.id)}
                            aria-label={`${
                              campaign.status === 'active'
                                ? copy.campaigns.pause
                                : copy.campaigns.resume
                            } ${campaign.title}`}
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md"
                          >
                            {campaign.status === 'active' ? (
                              <Pause className="w-4 h-4" aria-hidden="true" />
                            ) : (
                              <Play className="w-4 h-4" aria-hidden="true" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCampaign(campaign.id)}
                            aria-label={`${copy.campaigns.deleteLabel} ${campaign.title}`}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
