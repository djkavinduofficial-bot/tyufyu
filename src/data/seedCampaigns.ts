import type { Campaign, Language } from '../types/growth';

const STORAGE_KEY_CAMPAIGNS = 'reachpulse_campaigns_v1';
const STORAGE_KEY_LANG = 'reachpulse_lang_v1';

export const SEED_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp_colombo_food',
    title: 'Colombo Midnight Kottu & Street Food Tour 2026 (Top 5 Spots)',
    url: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
    platform: 'youtube',
    format: 'youtube_video',
    videoId: 'M7lc1UVf-VE',
    embedUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE?rel=0',
    niche: 'food',
    currentViews: 14850,
    targetViews: 25000,
    ctrPercent: 8.4,
    status: 'active',
    thumbnailUrl: '/src/assets/images/thumb_colombo_street_food_1796096097102.jpg',
    hashtags: ['#SriLankanFood', '#ColomboEats', '#StreetFoodSL', '#Kottu'],
    completedChannels: ['facebook_groups', 'whatsapp'],
    createdAt: '2026-11-26',
  },
  {
    id: 'cmp_ella_reel',
    title: 'Nine Arches Bridge Sunrise Train — 60s Cinematic Reel',
    url: 'https://www.facebook.com/reel/845920143210984',
    platform: 'facebook',
    format: 'facebook_reel',
    videoId: '845920143210984',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F845920143210984&show_text=false&width=560',
    niche: 'vlog',
    currentViews: 31200,
    targetViews: 50000,
    ctrPercent: 9.7,
    status: 'active',
    thumbnailUrl: '/src/assets/images/thumb_ella_scenic_train_1796096099162.jpg',
    hashtags: ['#SriLanka', '#EllaTrain', '#FBReelsSL', '#TravelSL'],
    completedChannels: ['facebook_groups', 'whatsapp', 'telegram'],
    createdAt: '2026-11-24',
  },
  {
    id: 'cmp_studio_gear',
    title: 'Budget Creator Camera & Mic Setup Under 150K LKR (Full Guide)',
    url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    platform: 'youtube',
    format: 'youtube_video',
    videoId: 'aqz-KE-bpKQ',
    embedUrl: 'https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0',
    niche: 'tech',
    currentViews: 10400,
    targetViews: 10000,
    ctrPercent: 7.2,
    status: 'completed',
    thumbnailUrl: '/src/assets/images/thumb_studio_camera_setup_1796096098039.jpg',
    hashtags: ['#SinhalaTech', '#CreatorSetup', '#YouTubeTipsSL', '#Tech2026'],
    completedChannels: ['facebook_groups', 'whatsapp', 'telegram', 'youtube_community'],
    createdAt: '2026-11-18',
  },
];

export function loadCampaigns(): Campaign[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_CAMPAIGNS);
    if (!raw) return SEED_CAMPAIGNS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as Campaign[];
    }
    return SEED_CAMPAIGNS;
  } catch {
    return SEED_CAMPAIGNS;
  }
}

export function saveCampaigns(campaigns: Campaign[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_CAMPAIGNS, JSON.stringify(campaigns));
  } catch {
    // Storage quota or private mode fallback
  }
}

export function loadLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LANG);
    return raw === 'si' ? 'si' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_LANG, lang);
  } catch {
    // Ignore storage errors
  }
}
