import test from 'node:test';
import assert from 'node:assert/strict';
import {
  auditVideoMetadata,
  generateSharePost,
  getPeakPostingWindows,
  simulateOrganicGrowth,
} from './growthEngine';

test('auditVideoMetadata awards grade A for fully optimized YouTube video', () => {
  const result = auditVideoMetadata({
    title: '5 Best Street Food Spots in Colombo 2026 (Full Guide)',
    platform: 'youtube',
    niche: 'food',
    hashtagsRaw: '#SriLankanFood #ColomboEats #StreetFoodSL #Kottu',
    hasHookInFirst3Sec: true,
    hasEndScreenCta: true,
  });

  assert.equal(result.score, 100);
  assert.equal(result.grade, 'A');
  assert.equal(result.checks.length, 5);
  assert.equal(result.suggestedTitles.length, 3);
  assert.ok(result.suggestedHashtags.length >= 4);
});

test('auditVideoMetadata penalizes short title, missing hashtags, and missing hooks', () => {
  const result = auditVideoMetadata({
    title: 'My clip',
    platform: 'facebook',
    niche: 'vlog',
    hashtagsRaw: '',
    hasHookInFirst3Sec: false,
    hasEndScreenCta: false,
  });

  assert.ok(result.score < 50);
  assert.equal(result.grade, 'D');
});

test('generateSharePost produces tracked URL and localized English/Sinhala copy', () => {
  const enPost = generateSharePost(
    'Ella Train Vlog',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'youtube',
    'facebook_groups',
    ['#SriLankaVlog', '#Ella'],
    'en'
  );
  assert.match(enPost.trackedUrl, /utm_source=facebook_groups/);
  assert.match(enPost.message, /Ella Train Vlog/);

  const siPost = generateSharePost(
    'Ella Train Vlog',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'youtube',
    'whatsapp',
    ['#SriLankaVlog'],
    'si'
  );
  assert.match(siPost.trackedUrl, /utm_source=whatsapp/);
  assert.match(siPost.message, /වීඩියෝව/);
});

test('simulateOrganicGrowth returns 30 monotonically increasing cumulative points', () => {
  const lowCtr = simulateOrganicGrowth({
    dailyImpressions: 2000,
    ctrPercent: 3,
    retentionPercent: 35,
    dailyShares: 10,
    uploadsPerWeek: 2,
    platform: 'youtube',
  });

  const highCtr = simulateOrganicGrowth({
    dailyImpressions: 2000,
    ctrPercent: 9,
    retentionPercent: 60,
    dailyShares: 40,
    uploadsPerWeek: 4,
    platform: 'youtube',
  });

  assert.equal(lowCtr.points.length, 30);
  assert.equal(highCtr.points.length, 30);
  assert.ok(highCtr.total30DayViews > lowCtr.total30DayViews);
  assert.ok(highCtr.algorithmBoostFactor > lowCtr.algorithmBoostFactor);

  for (let i = 1; i < highCtr.points.length; i++) {
    assert.ok(highCtr.points[i].cumulativeViews > highCtr.points[i - 1].cumulativeViews);
  }
});

test('getPeakPostingWindows covers both YouTube and Facebook windows', () => {
  const windows = getPeakPostingWindows();
  assert.ok(windows.some((w) => w.platform === 'youtube'));
  assert.ok(windows.some((w) => w.platform === 'facebook'));
});
