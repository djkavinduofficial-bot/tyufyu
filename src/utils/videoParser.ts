import type { ParsedVideoUrl, ShareChannel } from '../types/growth';

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Parses and validates YouTube and Facebook video/reel/shorts URLs.
 */
export function parseVideoUrl(rawInput: string): ParsedVideoUrl {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      platform: null,
      format: null,
      videoId: null,
      canonicalUrl: '',
      embedUrl: null,
      error: 'Please enter a YouTube or Facebook video URL.',
    };
  }

  let normalized = trimmed;
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `https://${normalized}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return {
      valid: false,
      platform: null,
      format: null,
      videoId: null,
      canonicalUrl: trimmed,
      embedUrl: null,
      error: 'Enter a valid URL starting with https:// (YouTube or Facebook).',
    };
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
  const pathname = parsed.pathname.replace(/\/+$/, '');

  // YouTube handling
  if (host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
    let videoId: string | null = null;
    let isShorts = false;

    if (host === 'youtu.be') {
      const seg = pathname.split('/').filter(Boolean)[0];
      if (seg && YOUTUBE_ID_REGEX.test(seg)) {
        videoId = seg;
      }
    } else if (pathname === '/watch') {
      const v = parsed.searchParams.get('v');
      if (v && YOUTUBE_ID_REGEX.test(v)) {
        videoId = v;
      }
    } else if (pathname.startsWith('/shorts/')) {
      const seg = pathname.split('/')[2];
      if (seg && YOUTUBE_ID_REGEX.test(seg)) {
        videoId = seg;
        isShorts = true;
      }
    } else if (pathname.startsWith('/embed/') || pathname.startsWith('/live/')) {
      const seg = pathname.split('/')[2];
      if (seg && YOUTUBE_ID_REGEX.test(seg)) {
        videoId = seg;
      }
    }

    if (!videoId) {
      return {
        valid: false,
        platform: 'youtube',
        format: null,
        videoId: null,
        canonicalUrl: normalized,
        embedUrl: null,
        error: 'Could not detect an 11-character YouTube video ID from this link.',
      };
    }

    const canonicalUrl = isShorts
      ? `https://www.youtube.com/shorts/${videoId}`
      : `https://www.youtube.com/watch?v=${videoId}`;

    return {
      valid: true,
      platform: 'youtube',
      format: isShorts ? 'youtube_shorts' : 'youtube_video',
      videoId,
      canonicalUrl,
      embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0`,
    };
  }

  // Facebook handling
  if (
    host === 'facebook.com' ||
    host === 'fb.watch' ||
    host === 'web.facebook.com' ||
    host === 'fb.com'
  ) {
    let videoId: string | null = null;
    let isReel = false;

    if (host === 'fb.watch') {
      const seg = pathname.split('/').filter(Boolean)[0];
      if (seg && seg.length >= 4) {
        videoId = seg;
      }
    } else if (pathname.startsWith('/reel/')) {
      const seg = pathname.split('/')[2];
      if (seg && seg.length >= 4) {
        videoId = seg;
        isReel = true;
      }
    } else if (pathname === '/watch' || pathname === '/watch/') {
      const v = parsed.searchParams.get('v');
      if (v && v.length >= 4) {
        videoId = v;
      }
    } else if (pathname.includes('/videos/')) {
      const parts = pathname.split('/videos/')[1]?.split('/').filter(Boolean);
      if (parts && parts[0] && parts[0].length >= 4) {
        videoId = parts[0];
      }
    } else if (pathname.startsWith('/share/r/') || pathname.startsWith('/share/v/')) {
      const seg = pathname.split('/')[3];
      if (seg && seg.length >= 4) {
        videoId = seg;
        isReel = pathname.startsWith('/share/r/');
      }
    }

    if (!videoId) {
      return {
        valid: false,
        platform: 'facebook',
        format: null,
        videoId: null,
        canonicalUrl: normalized,
        embedUrl: null,
        error:
          'Use a direct Facebook Video, Watch, or Reel link (e.g. facebook.com/reel/... or fb.watch/...).',
      };
    }

    const encodedHref = encodeURIComponent(normalized);
    return {
      valid: true,
      platform: 'facebook',
      format: isReel ? 'facebook_reel' : 'facebook_video',
      videoId,
      canonicalUrl: normalized,
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodedHref}&show_text=false&width=560`,
    };
  }

  return {
    valid: false,
    platform: null,
    format: null,
    videoId: null,
    canonicalUrl: normalized,
    embedUrl: null,
    error: 'Only YouTube (youtube.com, youtu.be) and Facebook (facebook.com, fb.watch) links are supported.',
  };
}

/**
 * Appends clean UTM parameters to a video URL for tracking organic shares.
 */
export function buildTrackedShareUrl(
  baseUrl: string,
  channel: ShareChannel,
  campaignSlug: string
): string {
  try {
    const url = new URL(baseUrl);
    const safeSlug =
      campaignSlug
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 32) || 'organic_boost';

    url.searchParams.set('utm_source', channel);
    url.searchParams.set('utm_medium', 'organic_share');
    url.searchParams.set('utm_campaign', safeSlug);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

export function formatViewCount(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0';
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return Math.round(value).toLocaleString('en-US');
}
