export type Platform = 'youtube' | 'facebook';

export type VideoFormat =
  | 'youtube_video'
  | 'youtube_shorts'
  | 'facebook_reel'
  | 'facebook_video';

export type CampaignStatus = 'active' | 'paused' | 'completed';

export type Language = 'en' | 'si';

export type WorkspaceSection =
  | 'campaigns'
  | 'analyzer'
  | 'autoshare'
  | 'watchhub'
  | 'simulator';

export type ShareChannel =
  | 'facebook_groups'
  | 'whatsapp'
  | 'telegram'
  | 'youtube_community';

export type ContentNiche =
  | 'vlog'
  | 'food'
  | 'tech'
  | 'music'
  | 'education'
  | 'comedy';

export interface ParsedVideoUrl {
  valid: boolean;
  platform: Platform | null;
  format: VideoFormat | null;
  videoId: string | null;
  canonicalUrl: string;
  embedUrl: string | null;
  error?: string;
}

export interface Campaign {
  id: string;
  title: string;
  url: string;
  platform: Platform;
  format: VideoFormat;
  videoId: string | null;
  embedUrl: string | null;
  niche: ContentNiche;
  currentViews: number;
  targetViews: number;
  ctrPercent: number;
  status: CampaignStatus;
  thumbnailUrl?: string;
  hashtags: string[];
  completedChannels: ShareChannel[];
  createdAt: string;
}

export interface AuditCheck {
  id: string;
  labelEn: string;
  labelSi: string;
  status: 'pass' | 'warn' | 'fail';
  points: number;
  maxPoints: number;
  tipEn: string;
  tipSi: string;
}

export interface VideoAuditResult {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D';
  checks: AuditCheck[];
  suggestedTitles: string[];
  suggestedHashtags: string[];
  seoDescription: string;
}

export interface PeakWindow {
  id: string;
  regionEn: string;
  regionSi: string;
  platform: Platform;
  timeRange: string;
  bestDaysEn: string;
  bestDaysSi: string;
  multiplier: string;
}

export interface SimulationInput {
  dailyImpressions: number;
  ctrPercent: number;
  retentionPercent: number;
  dailyShares: number;
  uploadsPerWeek: number;
  platform: Platform;
}

export interface SimulationPoint {
  day: number;
  dailyViews: number;
  cumulativeViews: number;
}

export interface SimulationResult {
  points: SimulationPoint[];
  total30DayViews: number;
  day30Velocity: number;
  estimatedSubscribers: number;
  algorithmBoostFactor: number;
}
