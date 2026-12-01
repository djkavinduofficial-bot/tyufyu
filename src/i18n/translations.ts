import type { ContentNiche, Language, ShareChannel, WorkspaceSection } from '../types/growth';

export interface CopyBundle {
  brand: string;
  nav: Record<WorkspaceSection, string>;
  newCampaignBtn: string;
  languageLabel: string;
  campaigns: {
    heading: string;
    subheading: string;
    totalViews: string;
    activeCampaigns: string;
    avgCtr: string;
    channelsShared: string;
    allPlatforms: string;
    youtube: string;
    facebook: string;
    allStatus: string;
    active: string;
    paused: string;
    completed: string;
    searchPlaceholder: string;
    colVideo: string;
    colProgress: string;
    colCtr: string;
    colStatus: string;
    colActions: string;
    logViews: string;
    addViewsPrompt: string;
    pause: string;
    resume: string;
    openShare: string;
    deleteLabel: string;
    emptyTitle: string;
    emptyBody: string;
    emptyAction: string;
    resetFilters: string;
    viewsUnit: string;
    targetLabel: string;
  };
  modal: {
    title: string;
    subtitle: string;
    urlLabel: string;
    urlPlaceholder: string;
    detectedPrefix: string;
    videoTitleLabel: string;
    videoTitlePlaceholder: string;
    nicheLabel: string;
    currentViewsLabel: string;
    targetViewsLabel: string;
    cancel: string;
    submit: string;
    errTitle: string;
    errTarget: string;
  };
  analyzer: {
    heading: string;
    subheading: string;
    urlLabel: string;
    urlPlaceholder: string;
    fetchTitleBtn: string;
    fetching: string;
    titleLabel: string;
    titlePlaceholder: string;
    platformLabel: string;
    nicheLabel: string;
    hashtagsLabel: string;
    hashtagsPlaceholder: string;
    hookCheck: string;
    ctaCheck: string;
    analyzeBtn: string;
    readinessTitle: string;
    gradeLabel: string;
    suggestedTitles: string;
    suggestedTags: string;
    seoDesc: string;
    copy: string;
    copied: string;
    addToCampaigns: string;
    addedNotice: string;
    emptyPrompt: string;
  };
  autoshare: {
    heading: string;
    subheading: string;
    selectCampaign: string;
    channelTemplateTitle: string;
    trackedLinkLabel: string;
    copyPost: string;
    copyLink: string;
    copied: string;
    checklistTitle: string;
    checklistHint: string;
    markDone: string;
    done: string;
    peakHoursTitle: string;
    peakHoursSub: string;
    noCampaigns: string;
  };
  watchhub: {
    heading: string;
    subheading: string;
    autoAdvance: string;
    loopQueue: string;
    intervalLabel: string;
    nextIn: string;
    copyHubLink: string;
    copiedHub: string;
    queueTitle: string;
    nowPlaying: string;
    nextVideo: string;
    prevVideo: string;
    openOriginal: string;
    fbNoticeTitle: string;
    fbNoticeBody: string;
    emptyQueue: string;
  };
  simulator: {
    heading: string;
    subheading: string;
    platformLabel: string;
    impressionsLabel: string;
    ctrLabel: string;
    retentionLabel: string;
    sharesLabel: string;
    uploadsLabel: string;
    total30d: string;
    day30Rate: string;
    estSubs: string;
    algoMultiplier: string;
    chartTitle: string;
    chartSub: string;
    dayLabel: string;
    milestoneTitle: string;
  };
  niches: Record<ContentNiche, string>;
  channels: Record<ShareChannel, string>;
}

export const TRANSLATIONS: Record<Language, CopyBundle> = {
  en: {
    brand: 'ReachPulse',
    nav: {
      campaigns: 'Campaigns',
      analyzer: 'Link Analyzer & SEO',
      autoshare: 'Auto-Share Hub',
      watchhub: 'Watch-Hub Playlist',
      simulator: 'Growth Simulator',
    },
    newCampaignBtn: 'New Campaign',
    languageLabel: 'Language',
    campaigns: {
      heading: 'Organic View Campaigns',
      subheading: 'Manage YouTube and Facebook uploads, track view goals, and run daily distribution workflows.',
      totalViews: 'Tracked Views',
      activeCampaigns: 'Active Campaigns',
      avgCtr: 'Avg. Click-Through',
      channelsShared: 'Share Steps Done',
      allPlatforms: 'All Platforms',
      youtube: 'YouTube',
      facebook: 'Facebook',
      allStatus: 'All Status',
      active: 'Active',
      paused: 'Paused',
      completed: 'Goal Reached',
      searchPlaceholder: 'Search video title or hashtag...',
      colVideo: 'Video Campaign',
      colProgress: 'View Progress',
      colCtr: 'Est. CTR',
      colStatus: 'Status',
      colActions: 'Actions',
      logViews: '+500 Views',
      addViewsPrompt: 'Log +500 organic views',
      pause: 'Pause',
      resume: 'Resume',
      openShare: 'Share Kit',
      deleteLabel: 'Remove',
      emptyTitle: 'No campaigns match this view',
      emptyBody: 'Add a YouTube or Facebook video URL to start tracking organic view milestones and automated share checklists.',
      emptyAction: 'Add First Campaign',
      resetFilters: 'Reset Filters',
      viewsUnit: 'views',
      targetLabel: 'Goal',
    },
    modal: {
      title: 'Launch Organic View Campaign',
      subtitle: 'Paste a public YouTube or Facebook link to auto-detect the format and start your growth workflow.',
      urlLabel: 'YouTube or Facebook Video URL',
      urlPlaceholder: 'https://www.youtube.com/watch?v=... or https://www.facebook.com/reel/...',
      detectedPrefix: 'Detected:',
      videoTitleLabel: 'Video Title',
      videoTitlePlaceholder: 'e.g. Colombo Midnight Street Food Tour 2026',
      nicheLabel: 'Content Category',
      currentViewsLabel: 'Current Views',
      targetViewsLabel: 'View Milestone Goal',
      cancel: 'Cancel',
      submit: 'Create Campaign',
      errTitle: 'Enter a clear video title (at least 4 characters).',
      errTarget: 'Target views must be greater than 0 and at least equal to current views.',
    },
    analyzer: {
      heading: 'Link Analyzer & Reach Audit',
      subheading: 'Inspect YouTube and Facebook metadata to raise CTR, first 3-second retention, and search discovery.',
      urlLabel: 'Video URL (YouTube or Facebook)',
      urlPlaceholder: 'https://www.youtube.com/watch?v=... or https://www.facebook.com/reel/...',
      fetchTitleBtn: 'Auto-Detect',
      fetching: 'Checking...',
      titleLabel: 'Video Title',
      titlePlaceholder: 'Enter your video title or click Auto-Detect',
      platformLabel: 'Platform',
      nicheLabel: 'Category',
      hashtagsLabel: 'Planned Hashtags',
      hashtagsPlaceholder: '#SriLanka #YouTubeSL #FBReels',
      hookCheck: 'First 3 seconds show an immediate visual or verbal hook',
      ctaCheck: 'Pinned comment / end-screen links viewers to a next video',
      analyzeBtn: 'Run Reach Audit',
      readinessTitle: 'Algorithm Readiness Score',
      gradeLabel: 'Grade',
      suggestedTitles: 'High-CTR Title Rewrites',
      suggestedTags: 'Recommended Discovery Hashtags',
      seoDesc: 'Ready-to-Paste SEO Description',
      copy: 'Copy',
      copied: 'Copied',
      addToCampaigns: 'Launch as Campaign',
      addedNotice: 'Added to Campaigns',
      emptyPrompt: 'Enter a YouTube or Facebook link and title above, then run the audit to generate CTR fixes and SEO copy.',
    },
    autoshare: {
      heading: 'Cross-Platform Auto-Share Hub',
      subheading: 'Generate tracked UTM links and native copy for Facebook Groups, WhatsApp, Telegram, and YouTube Community.',
      selectCampaign: 'Active Video Campaign',
      channelTemplateTitle: 'Ready-to-Post Channel Message',
      trackedLinkLabel: 'UTM-Tracked Organic Link',
      copyPost: 'Copy Message',
      copyLink: 'Copy Link',
      copied: 'Copied',
      checklistTitle: 'Distribution Checklist',
      checklistHint: 'Complete each channel drop during peak hours to trigger initial velocity.',
      markDone: 'Mark Shared',
      done: 'Shared',
      peakHoursTitle: 'Peak Posting Windows',
      peakHoursSub: 'High-engagement windows for Sri Lanka (SLST) and diaspora audiences.',
      noCampaigns: 'Create a campaign first to unlock automated cross-platform share templates.',
    },
    watchhub: {
      heading: 'Shareable Watch-Hub Playlist',
      subheading: 'Bundle your YouTube and Facebook videos into one auto-advancing watch page to multiply session views per visitor.',
      autoAdvance: 'Auto-Advance',
      loopQueue: 'Loop Queue',
      intervalLabel: 'Switch every',
      nextIn: 'Next in',
      copyHubLink: 'Copy Watch-Hub Link',
      copiedHub: 'Link Copied',
      queueTitle: 'Playlist Queue',
      nowPlaying: 'Now Playing',
      nextVideo: 'Next',
      prevVideo: 'Previous',
      openOriginal: 'Open on Platform',
      fbNoticeTitle: 'Facebook Native Watch Launch',
      fbNoticeBody: 'Facebook restricts third-party auto-play inside embedded frames. Share this Watch-Hub card or launch directly on Facebook so every view counts toward Reels & Watch monetization.',
      emptyQueue: 'Add at least one campaign to start your Watch-Hub playlist.',
    },
    simulator: {
      heading: 'Organic View Growth Simulator',
      subheading: 'Model how CTR, watch-time retention, and daily cross-platform shares compound real views over 30 days.',
      platformLabel: 'Target Platform',
      impressionsLabel: 'Daily Feed Impressions',
      ctrLabel: 'Thumbnail / Hook CTR (%)',
      retentionLabel: 'Avg. View Retention (%)',
      sharesLabel: 'Daily Cross-Platform Shares',
      uploadsLabel: 'Uploads per Week',
      total30d: 'Projected 30-Day Views',
      day30Rate: 'Day 30 Daily Velocity',
      estSubs: 'Est. New Followers',
      algoMultiplier: 'Algorithm Multiplier',
      chartTitle: '30-Day Cumulative Organic Views',
      chartSub: 'Compounding feed recommendations plus tracked community referrals',
      dayLabel: 'Day',
      milestoneTitle: 'Key Growth Checkpoints',
    },
    niches: {
      vlog: 'Daily Vlog & Travel',
      food: 'Food & Street Eats',
      tech: 'Tech & Creator Gear',
      music: 'Music & Live Audio',
      education: 'Tutorials & Education',
      comedy: 'Comedy & Shorts/Reels',
    },
    channels: {
      facebook_groups: 'Facebook Groups',
      whatsapp: 'WhatsApp Status',
      telegram: 'Telegram Channel',
      youtube_community: 'YouTube Community',
    },
  },
  si: {
    brand: 'ReachPulse',
    nav: {
      campaigns: 'ප්‍රචාරණ (Campaigns)',
      analyzer: 'ලින්ක් පරීක්ෂාව සහ SEO',
      autoshare: 'Auto-Share මධ්‍යස්ථානය',
      watchhub: 'Watch-Hub ප්ලේලිස්ට්',
      simulator: 'Views වර්ධන ගණකය',
    },
    newCampaignBtn: 'නව ප්‍රචාරණය',
    languageLabel: 'භාෂාව',
    campaigns: {
      heading: 'Organic Views ප්‍රචාරණ',
      subheading: 'ඔබේ YouTube සහ Facebook වීඩියෝ සඳහා Views ඉලක්ක සකසා දෛනික Share ක්‍රියාවලිය කළමනාකරණය කරන්න.',
      totalViews: 'මුළු Views',
      activeCampaigns: 'සක්‍රීය ප්‍රචාරණ',
      avgCtr: 'සාමාන්‍ය CTR',
      channelsShared: 'සම්පූර්ණ Shares',
      allPlatforms: 'සියල්ල',
      youtube: 'YouTube',
      facebook: 'Facebook',
      allStatus: 'සියලු තත්ත්ව',
      active: 'සක්‍රීයයි',
      paused: 'නවතා ඇත',
      completed: 'ඉලක්කය සපිරිණි',
      searchPlaceholder: 'වීඩියෝ මාතෘකාව හෝ Hashtag සොයන්න...',
      colVideo: 'වීඩියෝ ප්‍රචාරණය',
      colProgress: 'Views ප්‍රගතිය',
      colCtr: 'CTR අගය',
      colStatus: 'තත්ත්වය',
      colActions: 'ක්‍රියාමාර්ග',
      logViews: '+500 Views',
      addViewsPrompt: '+500 Organic Views එක් කරන්න',
      pause: 'නවතන්න',
      resume: 'අරඹන්න',
      openShare: 'Share කට්ටලය',
      deleteLabel: 'ඉවත් කරන්න',
      emptyTitle: 'මෙම පෙරහනට ගැලපෙන ප්‍රචාරණ නැත',
      emptyBody: 'ඔබේ YouTube හෝ Facebook වීඩියෝ ලින්ක් එකක් එක් කර Organic Views වැඩි කිරීම අරඹන්න.',
      emptyAction: 'පළමු ප්‍රචාරණය එක් කරන්න',
      resetFilters: 'පෙරහන් ඉවත් කරන්න',
      viewsUnit: 'views',
      targetLabel: 'ඉලක්කය',
    },
    modal: {
      title: 'නව Organic Views ප්‍රචාරණයක් අරඹන්න',
      subtitle: 'ඔබේ YouTube හෝ Facebook වීඩියෝ ලින්ක් එක Paste කර Views ඉලක්කය සකසන්න.',
      urlLabel: 'YouTube හෝ Facebook වීඩියෝ ලින්ක් එක',
      urlPlaceholder: 'https://www.youtube.com/watch?v=... හෝ https://www.facebook.com/reel/...',
      detectedPrefix: 'හඳුනාගත්තේ:',
      videoTitleLabel: 'වීඩියෝ මාතෘකාව',
      videoTitlePlaceholder: 'උදා: කොළඹ රාත්‍රී Street Food විශේෂාංගය 2026',
      nicheLabel: 'වීඩියෝ වර්ගය',
      currentViewsLabel: 'දැනට ඇති Views',
      targetViewsLabel: 'Views ඉලක්කය',
      cancel: 'අවලංගු කරන්න',
      submit: 'ප්‍රචාරණය අරඹන්න',
      errTitle: 'කරුණාකර පැහැදිලි වීඩියෝ මාතෘකාවක් යොදන්න (අක්ෂර 4ට වැඩි).',
      errTarget: 'Views ඉලක්කය 0ට වඩා වැඩි විය යුතු අතර දැනට ඇති Views ගණනට සමාන හෝ වැඩි විය යුතුය.',
    },
    analyzer: {
      heading: 'වීඩියෝ ලින්ක් පරීක්ෂාව සහ SEO',
      subheading: 'CTR, මුල් තත්පර 3 රඳවා ගැනීම සහ Search Reach වැඩි කිරීමට ඔබේ YouTube/Facebook වීඩියෝව පරීක්ෂා කරන්න.',
      urlLabel: 'වීඩියෝ ලින්ක් එක (YouTube හෝ Facebook)',
      urlPlaceholder: 'https://www.youtube.com/watch?v=... හෝ https://www.facebook.com/reel/...',
      fetchTitleBtn: 'හඳුනාගන්න',
      fetching: 'පරීක්ෂා වෙමින්...',
      titleLabel: 'වීඩියෝ මාතෘකාව',
      titlePlaceholder: 'මාතෘකාව ටයිප් කරන්න හෝ Auto-Detect ඔබන්න',
      platformLabel: 'වේදිකාව',
      nicheLabel: 'වර්ගය',
      hashtagsLabel: 'යොදන Hashtags',
      hashtagsPlaceholder: '#SriLanka #YouTubeSL #FBReels',
      hookCheck: 'මුල් තත්පර 3 තුළ ප්‍රේක්ෂකයා රඳවා ගන්නා Hook එකක් ඇත',
      ctaCheck: 'Pinned Comment හෝ End-Screen මගින් මීළඟ වීඩියෝවට යොමු කරයි',
      analyzeBtn: 'Reach පරීක්ෂාව කරන්න',
      readinessTitle: 'ඇල්ගොරිතම සූදානම් ලකුණු',
      gradeLabel: 'ශ්‍රේණිය',
      suggestedTitles: 'වැඩි CTR ලැබෙන මාතෘකා යෝජනා',
      suggestedTags: 'නිර්දේශිත Hashtags',
      seoDesc: 'SEO විස්තර ආකෘතිය',
      copy: 'පිටපත් කරන්න',
      copied: 'පිටපත් විය',
      addToCampaigns: 'ප්‍රචාරණයක් ලෙස අරඹන්න',
      addedNotice: 'ප්‍රචාරණ වලට එක් විය',
      emptyPrompt: 'ඉහත YouTube හෝ Facebook ලින්ක් එක සහ මාතෘකාව යොදා Reach පරීක්ෂාව අරඹන්න.',
    },
    autoshare: {
      heading: 'Auto-Share ප්‍රචාරණ මධ්‍යස්ථානය',
      subheading: 'Facebook Groups, WhatsApp, Telegram සහ YouTube Community සඳහා UTM ලින්ක් සහිත සූදානම් පණිවිඩ ලබා ගන්න.',
      selectCampaign: 'තෝරාගත් වීඩියෝ ප්‍රචාරණය',
      channelTemplateTitle: 'සූදානම් කළ Share පණිවිඩය',
      trackedLinkLabel: 'UTM ලින්ක් එක',
      copyPost: 'පණිවිඩය Copy කරන්න',
      copyLink: 'ලින්ක් Copy කරන්න',
      copied: 'Copy විය',
      checklistTitle: 'බෙදාහැරීමේ පිරික්සුම් ලැයිස්තුව',
      checklistHint: 'වැඩි පිරිසක් Online සිටින වේලාවන්හි Share කිරීමෙන් Views වේගයෙන් වැඩි වේ.',
      markDone: 'Share කළා',
      done: 'අවසන්',
      peakHoursTitle: 'හොඳම පළ කිරීමේ වේලාවන්',
      peakHoursSub: 'ශ්‍රී ලංකාව (SLST) සහ විදේශීය ප්‍රේක්ෂකයින් සක්‍රීය වේලාවන්.',
      noCampaigns: 'Share පණිවිඩ සාදා ගැනීමට පළමුව ප්‍රචාරණයක් එක් කරන්න.',
    },
    watchhub: {
      heading: 'Watch-Hub ප්ලේලිස්ට් පිටුව',
      subheading: 'ඔබේ YouTube සහ Facebook වීඩියෝ එක ප්ලේලිස්ට් එකකට එක් කර එක නරඹන්නෙකුගෙන් වීඩියෝ කිහිපයකට Views ලබා ගන්න.',
      autoAdvance: 'ස්වයංක්‍රීය මාරුව',
      loopQueue: 'නැවත වාදනය',
      intervalLabel: 'මාරු වන කාලය',
      nextIn: 'මීළඟ වීඩියෝව',
      copyHubLink: 'Watch-Hub ලින්ක් Copy කරන්න',
      copiedHub: 'ලින්ක් Copy විය',
      queueTitle: 'ප්ලේලිස්ට් පෙළගැස්ම',
      nowPlaying: 'දැන් වාදනය වේ',
      nextVideo: 'මීළඟ',
      prevVideo: 'පෙර',
      openOriginal: 'වේදිකාවේ විවෘත කරන්න',
      fbNoticeTitle: 'Facebook සෘජු නැරඹුම',
      fbNoticeBody: 'Facebook වීඩියෝ වල Views නිවැරදිව ගණන් වීමට මෙම Watch-Hub කාඩ්පත හරහා සෘජුවම Facebook මත විවෘත කර නරඹන්න.',
      emptyQueue: 'Watch-Hub ප්ලේලිස්ට් එක සඳහා අවම වශයෙන් එක් ප්‍රචාරණයක් එක් කරන්න.',
    },
    simulator: {
      heading: 'Organic Views වර්ධන ගණකය',
      subheading: 'CTR, Watch-Time රඳවා ගැනීම සහ දෛනික Shares මගින් දින 30කදී ලැබෙන Views ගණනය කරන්න.',
      platformLabel: 'වේදිකාව',
      impressionsLabel: 'දෛනික Feed Impressions',
      ctrLabel: 'Thumbnail / Hook CTR (%)',
      retentionLabel: 'සාමාන්‍ය Watch Retention (%)',
      sharesLabel: 'දෛනික Shares ගණන',
      uploadsLabel: 'සතියකට වීඩියෝ ගණන',
      total30d: 'දින 30 ඇස්තමේන්තු Views',
      day30Rate: '30 වන දින වේගය',
      estSubs: 'ඇස්තමේන්තු නව Followers',
      algoMultiplier: 'ඇල්ගොරිතම ගුණකය',
      chartTitle: 'දින 30 සමුච්චිත Views වර්ධනය',
      chartSub: 'Organic Feed නිර්දේශ සහ Community Shares මගින් ලැබෙන වර්ධනය',
      dayLabel: 'දිනය',
      milestoneTitle: 'ප්‍රධාන වර්ධන සන්ධිස්ථාන',
    },
    niches: {
      vlog: 'දෛනික Vlog සහ සංචාර',
      food: 'ආහාර සහ Street Food',
      tech: 'තාක්ෂණික සහ Creator උපකරණ',
      music: 'සංගීතය සහ ගීත',
      education: 'අධ්‍යාපනික සහ මාර්ගෝපදේශ',
      comedy: 'හාස්‍ය සහ Reels/Shorts',
    },
    channels: {
      facebook_groups: 'Facebook සමූහ (Groups)',
      whatsapp: 'WhatsApp Status',
      telegram: 'Telegram නාලිකාව',
      youtube_community: 'YouTube Community',
    },
  },
};
