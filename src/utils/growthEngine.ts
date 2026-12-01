import type {
  AuditCheck,
  ContentNiche,
  Language,
  PeakWindow,
  Platform,
  ShareChannel,
  SimulationInput,
  SimulationPoint,
  SimulationResult,
  VideoAuditResult,
} from '../types/growth';
import { buildTrackedShareUrl } from './videoParser';

const POWER_HOOK_WORDS = [
  'how',
  'secret',
  'best',
  'top',
  'free',
  'fast',
  'easy',
  'guide',
  'tips',
  'review',
  '2026',
  'new',
  'live',
  'full',
  'vs',
  'why',
  'ultimate',
  'sinhala',
  'sri lanka',
  'colombo',
  'හොඳම',
  'අලුත්',
  'සිංහල',
  'පහසු',
];

const NICHE_HASHTAGS: Record<ContentNiche, Record<Platform, string[]>> = {
  vlog: {
    youtube: ['#SriLankaVlog', '#DailyVlog', '#ColomboLife', '#SinhalaVlog', '#CreatorSL'],
    facebook: ['#SriLanka', '#FBReelsSL', '#DailyVlog', '#Colombo', '#ViralSriLanka'],
  },
  food: {
    youtube: ['#SriLankanFood', '#StreetFoodSL', '#ColomboEats', '#Kottu', '#FoodVlogSL'],
    facebook: ['#SriLankanFood', '#FoodieSL', '#StreetFood', '#FBReels', '#ColomboFood'],
  },
  tech: {
    youtube: ['#SinhalaTech', '#TechReviewSL', '#CreatorSetup', '#YouTubeTipsSL', '#Tech2026'],
    facebook: ['#TechSriLanka', '#GadgetReview', '#CreatorTips', '#FBReelsTech', '#DigitalSL'],
  },
  music: {
    youtube: ['#SinhalaMusic', '#NewSinhalaSong', '#SriLankaMusic', '#AcousticSL', '#MusicVideo'],
    facebook: ['#SinhalaSongs', '#SriLankaMusic', '#ReelsMusic', '#LiveSession', '#TrendingSL'],
  },
  education: {
    youtube: ['#SinhalaTutorial', '#LearnOnlineSL', '#StudyTipsSL', '#HowToGuide', '#SkillUp'],
    facebook: ['#EducationSL', '#LearnFast', '#SinhalaGuide', '#QuickTips', '#KnowledgeHub'],
  },
  comedy: {
    youtube: ['#SinhalaComedy', '#SriLankaFunny', '#ShortsSL', '#ComedySketch', '#TrendingSL'],
    facebook: ['#FunnySL', '#SinhalaJokes', '#FBReelsComedy', '#ViralSL', '#SriLankaFun'],
  },
};

export interface AuditInput {
  title: string;
  platform: Platform;
  niche: ContentNiche;
  hashtagsRaw: string;
  hasHookInFirst3Sec: boolean;
  hasEndScreenCta: boolean;
}

/**
 * Deterministic SEO, CTR & Retention audit for YouTube & Facebook videos.
 */
export function auditVideoMetadata(input: AuditInput): VideoAuditResult {
  const title = input.title.trim();
  const titleLen = title.length;
  const lowerTitle = title.toLowerCase();

  const parsedTags = input.hashtagsRaw
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (t.startsWith('#') ? t : `#${t}`));

  const checks: AuditCheck[] = [];

  // 1. Title length sweet spot (YouTube 40-65 chars, Facebook 25-60 chars)
  const minLen = input.platform === 'youtube' ? 35 : 22;
  const maxLen = input.platform === 'youtube' ? 68 : 65;
  if (titleLen >= minLen && titleLen <= maxLen) {
    checks.push({
      id: 'title_length',
      labelEn: 'Title length fits feed preview without truncation',
      labelSi: 'මාතෘකාවේ දිග Feed පෙරදසුනට නිවැරදිව ගැලපේ',
      status: 'pass',
      points: 22,
      maxPoints: 22,
      tipEn: `Great length (${titleLen} chars). Keeps key words visible on mobile screens.`,
      tipSi: `ඉතා හොඳ දිගකි (අක්ෂර ${titleLen}). ජංගම දුරකථන තිරයේ සම්පූර්ණයෙන් පෙනේ.`,
    });
  } else if (titleLen > 12) {
    checks.push({
      id: 'title_length',
      labelEn: 'Title length outside optimal mobile range',
      labelSi: 'මාතෘකාවේ දිග ප්‍රශස්ත සීමාවෙන් පිටතය',
      status: 'warn',
      points: 12,
      maxPoints: 22,
      tipEn:
        titleLen < minLen
          ? `Add context (${minLen}–${maxLen} chars recommended) to improve search discovery.`
          : `Trim under ${maxLen} chars so mobile viewers see the hook immediately.`,
      tipSi:
        titleLen < minLen
          ? `සෙවුම් ප්‍රතිඵල වැඩි කිරීමට අක්ෂර ${minLen}–${maxLen} අතර විස්තරාත්මක මාතෘකාවක් යොදන්න.`
          : `ජංගම දුරකථනයේ කැපී නොයාමට අක්ෂර ${maxLen} ට අඩුවෙන් සකසන්න.`,
    });
  } else {
    checks.push({
      id: 'title_length',
      labelEn: 'Title is too short to trigger curiosity',
      labelSi: 'මාතෘකාව ඉතා කෙටියි',
      status: 'fail',
      points: 4,
      maxPoints: 22,
      tipEn: `Write a clear ${minLen}–${maxLen} character headline with a clear viewer benefit.`,
      tipSi: `නරඹන්නාට ආකර්ෂණීය වන අක්ෂර ${minLen}–${maxLen} මාතෘකාවක් යොදන්න.`,
    });
  }

  // 2. Curiosity / Number / Power hook trigger
  const hasNumber = /\d/.test(title);
  const hasPowerWord = POWER_HOOK_WORDS.some((word) => lowerTitle.includes(word));
  if (hasNumber || hasPowerWord) {
    checks.push({
      id: 'ctr_hook',
      labelEn: 'High-CTR trigger keyword or number detected',
      labelSi: 'ආකර්ෂණීය CTR මූලපදයක් හෝ අංකයක් ඇතුළත්ය',
      status: 'pass',
      points: 20,
      maxPoints: 20,
      tipEn: 'Strong click cue detected. Pair this with a clean, high-contrast thumbnail.',
      tipSi: 'හොඳ ආකර්ෂණීය වචන භාවිතයක් ඇත. පැහැදිලි Thumbnail එකක් සමඟ යොදන්න.',
    });
  } else {
    checks.push({
      id: 'ctr_hook',
      labelEn: 'Missing high-CTR curiosity cue or number',
      labelSi: 'ආකර්ෂණීය CTR වචන හෝ අංක අඩුය',
      status: 'warn',
      points: 8,
      maxPoints: 20,
      tipEn: 'Add a specific number, year (2026), or outcome ("How to...", "Top 5...", "Full Guide").',
      tipSi: 'අංකයක්, වර්ෂය (2026), හෝ ප්‍රතිඵලයක් ("Top 5", "සම්පූර්ණ විස්තරය") එක් කරන්න.',
    });
  }

  // 3. Hashtag hygiene (3-5 focused hashtags outperform 0 or 15+ spam tags)
  if (parsedTags.length >= 3 && parsedTags.length <= 6) {
    checks.push({
      id: 'hashtags',
      labelEn: `Balanced hashtag set (${parsedTags.length} tags)`,
      labelSi: `නිවැරදි Hashtag ප්‍රමාණය (${parsedTags.length})`,
      status: 'pass',
      points: 18,
      maxPoints: 18,
      tipEn: '3–6 niche hashtags help YouTube & Facebook categorize your audience cleanly.',
      tipSi: 'නිවැරදි Hashtag 3–6 ක් ඇල්ගොරිතමයට නිවැරදි ප්‍රේක්ෂකයින් හඳුනාගැනීමට උදව් වේ.',
    });
  } else if (parsedTags.length > 6) {
    checks.push({
      id: 'hashtags',
      labelEn: `Too many hashtags (${parsedTags.length}) can dilute reach`,
      labelSi: `Hashtag ප්‍රමාණය වැඩියි (${parsedTags.length})`,
      status: 'warn',
      points: 10,
      maxPoints: 18,
      tipEn: 'Trim down to the top 4–5 highest-intent tags to avoid spam filtering.',
      tipSi: 'වැදගත්ම Hashtag 4–5 ක් පමණක් තබා ඉතිරිය ඉවත් කරන්න.',
    });
  } else {
    checks.push({
      id: 'hashtags',
      labelEn: 'Under-tagged for organic discovery',
      labelSi: 'Hashtag ප්‍රමාණය මදිය',
      status: 'fail',
      points: 5,
      maxPoints: 18,
      tipEn: 'Add 3–5 niche & location hashtags from the suggested pack below.',
      tipSi: 'පහත යෝජිත Hashtag 3–5 ක් ඔබේ විස්තරයට එක් කරන්න.',
    });
  }

  // 4. First 3-second retention hook
  if (input.hasHookInFirst3Sec) {
    checks.push({
      id: 'retention_hook',
      labelEn: 'Opening 3-second visual/verbal hook confirmed',
      labelSi: 'මුල් තත්පර 3 තුළ ආකර්ෂණීය ආරම්භයක් ඇත',
      status: 'pass',
      points: 22,
      maxPoints: 22,
      tipEn: 'Strong 3-second hold rate signals Facebook Reels & YouTube to expand impressions.',
      tipSi: 'මුල් තත්පර 3 රඳවා ගැනීම Facebook Reels සහ YouTube Reach වැඩි කිරීමට ප්‍රධාන වේ.',
    });
  } else {
    checks.push({
      id: 'retention_hook',
      labelEn: 'No 3-second opening hook planned',
      labelSi: 'මුල් තත්පර 3 සඳහා Hook එකක් සැලසුම් කර නැත',
      status: 'fail',
      points: 4,
      maxPoints: 22,
      tipEn: 'Cut slow intro logos. State the exact payoff in the first 3 seconds with captions.',
      tipSi: 'දිගු Intro ඉවත් කර මුල් තත්පර 3 තුළ වීඩියෝවේ ප්‍රධාන දේ පෙන්වන්න.',
    });
  }

  // 5. End-screen / Pinned comment loop CTA
  if (input.hasEndScreenCta) {
    checks.push({
      id: 'loop_cta',
      labelEn: 'Pinned comment / next-video watch loop enabled',
      labelSi: 'Pinned Comment / මීළඟ වීඩියෝවට යොමු කිරීම ඇත',
      status: 'pass',
      points: 18,
      maxPoints: 18,
      tipEn: 'Driving viewers to a second video multiplies session watch time.',
      tipSi: 'නරඹන්නන් දෙවන වීඩියෝවකට යොමු කිරීමෙන් Channel එකේ සමස්ත Views වේගයෙන් වැඩි වේ.',
    });
  } else {
    checks.push({
      id: 'loop_cta',
      labelEn: 'Missing next-video CTA or pinned comment prompt',
      labelSi: 'මීළඟ වීඩියෝවට යොමු කිරීමක් (CTA) නැත',
      status: 'warn',
      points: 6,
      maxPoints: 18,
      tipEn: 'Pin a question in comments and link your Watch-Hub playlist to double session views.',
      tipSi: 'Comments වල ප්‍රශ්නයක් Pin කර ඔබේ Watch-Hub Playlist Link එක එක් කරන්න.',
    });
  }

  const score = checks.reduce((sum, item) => sum + item.points, 0);
  const grade: VideoAuditResult['grade'] =
    score >= 85 ? 'A' : score >= 70 ? 'B' : score >= 50 ? 'C' : 'D';

  const baseTopic = title || 'Your Video Topic';
  const suggestedTitles = generateHighCtrTitles(baseTopic, input.platform, input.niche);
  const suggestedHashtags = NICHE_HASHTAGS[input.niche][input.platform];
  const seoDescription = buildSeoDescription(baseTopic, input.platform, suggestedHashtags);

  return {
    score,
    grade,
    checks,
    suggestedTitles,
    suggestedHashtags,
    seoDescription,
  };
}

export function generateHighCtrTitles(
  baseTopic: string,
  platform: Platform,
  niche: ContentNiche
): string[] {
  const clean = baseTopic.replace(/[!?.]+$/, '').trim().slice(0, 48);
  if (platform === 'youtube') {
    const suffixMap: Record<ContentNiche, string> = {
      vlog: '(Full 2026 Experience)',
      food: '— Worth the Hype? (Honest Review)',
      tech: '— 5 Things Nobody Tells You',
      music: '(Official Full Session 2026)',
      education: '— Step-by-Step Guide (2026)',
      comedy: '— Wait For The Ending!',
    };
    return [
      `${clean} ${suffixMap[niche]}`,
      `Why Everyone Is Talking About ${clean} Right Now`,
      `How to Master ${clean} in 2026 (Beginner Friendly)`,
    ];
  }
  return [
    `Watch till the end: ${clean}`,
    `Most people miss this about ${clean}`,
    `${clean} — Save this for later!`,
  ];
}

function buildSeoDescription(
  topic: string,
  platform: Platform,
  hashtags: string[]
): string {
  const tagLine = hashtags.join(' ');
  if (platform === 'youtube') {
    return `${topic}\n\nIn this video, we break down every highlight step by step. Watch till the end for the best moment and drop your thoughts in the comments!\n\nChapters:\n0:00 Quick Hook\n0:30 Main Highlight\n2:15 Key Takeaway\n\nFollow & subscribe for weekly uploads.\n\n${tagLine}`;
  }
  return `${topic}\n\nDid you expect that? Tag a friend who needs to see this and tell us your favorite part in the comments below.\n\nShare to your story if you enjoyed it!\n\n${tagLine}`;
}

export function generateSharePost(
  title: string,
  videoUrl: string,
  platform: Platform,
  channel: ShareChannel,
  hashtags: string[],
  lang: Language
): { trackedUrl: string; message: string } {
  const trackedUrl = buildTrackedShareUrl(videoUrl, channel, title);
  const tags = hashtags.slice(0, 4).join(' ');
  const platformLabel = platform === 'youtube' ? 'YouTube' : 'Facebook';

  if (lang === 'si') {
    switch (channel) {
      case 'facebook_groups':
        return {
          trackedUrl,
          message: `🔥 අලුත් ${platformLabel} වීඩියෝව දැන් බලන්න පුළුවන්!\n\n"${title}"\n\nඅවසානය දක්වා බලලා ඔයාගේ අදහස Comment කරන්න 👇\n${trackedUrl}\n\n${tags}`,
        };
      case 'whatsapp':
        return {
          trackedUrl,
          message: `අලුත් වීඩියෝව බැලුවද? 🎬\n*${title}*\n\nමෙතනින් බලන්න 👉 ${trackedUrl}\nකැමති නම් යාළුවන්ටත් Share කරන්න!`,
        };
      case 'telegram':
        return {
          trackedUrl,
          message: `📢 නව ${platformLabel} වීඩියෝව නිකුත් වුණා!\n\n🎬 ${title}\n🔗 සම්පූර්ණ වීඩියෝව: ${trackedUrl}\n\n${tags}`,
        };
      case 'youtube_community':
        return {
          trackedUrl,
          message: `අපේ අලුත්ම වීඩියෝව "${title}" දැන් Live! ඔයා වැඩියෙන්ම කැමති කොටස මොකක්ද? පහතින් Comment කරන්න 👇\n${trackedUrl}`,
        };
    }
  }

  switch (channel) {
    case 'facebook_groups':
      return {
        trackedUrl,
        message: `Just dropped a new ${platformLabel} upload: "${title}"\n\nWould love honest feedback from the community—watch through the key part and let me know what you think in the comments!\n\nWatch here: ${trackedUrl}\n\n${tags}`,
      };
    case 'whatsapp':
      return {
        trackedUrl,
        message: `New video is live! 🎬\n*${title}*\n\nWatch it here: ${trackedUrl}\nForward to a friend who'd enjoy this!`,
      };
    case 'telegram':
      return {
        trackedUrl,
        message: `New ${platformLabel} Release\n\nTitle: ${title}\nWatch now: ${trackedUrl}\n\n${tags}`,
      };
    case 'youtube_community':
      return {
        trackedUrl,
        message: `Have you caught our latest video "${title}" yet? Tell us your favorite moment below and watch the full upload here:\n${trackedUrl}`,
      };
  }
}

export function getPeakPostingWindows(): PeakWindow[] {
  return [
    {
      id: 'sl_yt_eve',
      regionEn: 'Sri Lanka (SLST · UTC+5:30)',
      regionSi: 'ශ්‍රී ලංකාව (SLST · UTC+5:30)',
      platform: 'youtube',
      timeRange: '6:30 PM – 9:30 PM',
      bestDaysEn: 'Thu, Fri, Sun',
      bestDaysSi: 'බ්‍රහස්, සිකු, ඉරිදා',
      multiplier: '1.8x reach',
    },
    {
      id: 'sl_fb_night',
      regionEn: 'Sri Lanka (SLST · UTC+5:30)',
      regionSi: 'ශ්‍රී ලංකාව (SLST · UTC+5:30)',
      platform: 'facebook',
      timeRange: '7:00 PM – 10:15 PM',
      bestDaysEn: 'Wed, Fri, Sat',
      bestDaysSi: 'බදාදා, සිකු, සෙනසු',
      multiplier: '2.1x shares',
    },
    {
      id: 'sl_fb_lunch',
      regionEn: 'Sri Lanka Lunch Break',
      regionSi: 'ශ්‍රී ලංකාව (දහවල් විවේකය)',
      platform: 'facebook',
      timeRange: '12:15 PM – 1:45 PM',
      bestDaysEn: 'Mon – Fri',
      bestDaysSi: 'සඳුදා – සිකුරාදා',
      multiplier: '1.4x reels',
    },
    {
      id: 'global_yt_prime',
      regionEn: 'Global Diaspora (UK / EU / US)',
      regionSi: 'විදේශීය ප්‍රේක්ෂකයින් (UK / EU / US)',
      platform: 'youtube',
      timeRange: '9:30 PM – 11:30 PM SLST',
      bestDaysEn: 'Fri, Sat, Sun',
      bestDaysSi: 'සිකු, සෙනසු, ඉරිදා',
      multiplier: '1.6x RPM',
    },
  ];
}

/**
 * Projects 30-day organic views using a transparent compounding model
 * based on CTR, average view duration retention, share velocity, and upload cadence.
 */
export function simulateOrganicGrowth(input: SimulationInput): SimulationResult {
  const impressions = Math.max(100, input.dailyImpressions);
  const ctr = Math.min(25, Math.max(0.5, input.ctrPercent)) / 100;
  const retention = Math.min(100, Math.max(10, input.retentionPercent)) / 100;
  const shares = Math.max(0, input.dailyShares);
  const uploadsPerWeek = Math.min(14, Math.max(1, input.uploadsPerWeek));

  // Algorithm multiplier rewards strong CTR (>6%) and strong retention (>45%)
  const platformShareWeight = input.platform === 'facebook' ? 14 : 9;
  const ctrQuality = ctr / 0.05; // 5% baseline
  const retentionQuality = retention / 0.45; // 45% baseline
  const algorithmBoostFactor = Number(
    Math.min(3.8, Math.max(0.45, 0.55 * ctrQuality + 0.65 * retentionQuality)).toFixed(2)
  );

  // Daily compounding rate driven by retention + upload consistency
  const dailyCompound =
    1 + Math.min(0.065, 0.008 * algorithmBoostFactor + 0.0035 * uploadsPerWeek);

  const points: SimulationPoint[] = [];
  let cumulativeViews = 0;

  for (let day = 1; day <= 30; day++) {
    const baseFeedViews = impressions * ctr * Math.pow(dailyCompound, day - 1);
    const shareReferralViews = shares * platformShareWeight * (0.7 + retention * 0.6);
    const dailyViews = Math.round(baseFeedViews + shareReferralViews);
    cumulativeViews += dailyViews;
    points.push({
      day,
      dailyViews,
      cumulativeViews,
    });
  }

  const day30Velocity = points[points.length - 1]?.dailyViews ?? 0;
  const subConversionRate = input.platform === 'youtube' ? 0.014 : 0.019;
  const estimatedSubscribers = Math.round(cumulativeViews * subConversionRate * retention);

  return {
    points,
    total30DayViews: cumulativeViews,
    day30Velocity,
    estimatedSubscribers,
    algorithmBoostFactor,
  };
}
