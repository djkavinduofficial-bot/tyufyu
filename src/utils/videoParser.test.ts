import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTrackedShareUrl, formatViewCount, parseVideoUrl } from './videoParser';

test('parses standard YouTube watch URL', () => {
  const res = parseVideoUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(res.valid, true);
  assert.equal(res.platform, 'youtube');
  assert.equal(res.format, 'youtube_video');
  assert.equal(res.videoId, 'dQw4w9WgXcQ');
  assert.equal(res.embedUrl, 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0');
});

test('parses YouTube Shorts and youtu.be short links', () => {
  const shorts = parseVideoUrl('youtube.com/shorts/abcDEF12345');
  assert.equal(shorts.valid, true);
  assert.equal(shorts.format, 'youtube_shorts');
  assert.equal(shorts.videoId, 'abcDEF12345');

  const shortLink = parseVideoUrl('https://youtu.be/abcDEF12345?si=test');
  assert.equal(shortLink.valid, true);
  assert.equal(shortLink.format, 'youtube_video');
  assert.equal(shortLink.videoId, 'abcDEF12345');
});

test('parses Facebook Reel, Watch, and fb.watch URLs', () => {
  const reel = parseVideoUrl('https://www.facebook.com/reel/987654321012345');
  assert.equal(reel.valid, true);
  assert.equal(reel.platform, 'facebook');
  assert.equal(reel.format, 'facebook_reel');
  assert.equal(reel.videoId, '987654321012345');

  const fbWatch = parseVideoUrl('https://fb.watch/xYz12345/');
  assert.equal(fbWatch.valid, true);
  assert.equal(fbWatch.platform, 'facebook');
  assert.equal(fbWatch.format, 'facebook_video');
});

test('rejects empty, malformed, and unsupported platform URLs', () => {
  assert.equal(parseVideoUrl('').valid, false);
  assert.equal(parseVideoUrl('https://example.com/video/123').valid, false);
  assert.equal(parseVideoUrl('https://www.youtube.com/watch?v=short').valid, false);
  assert.equal(parseVideoUrl('https://www.facebook.com/profile').valid, false);
});

test('builds UTM-tracked share URLs cleanly', () => {
  const tracked = buildTrackedShareUrl(
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'whatsapp',
    'Colombo Street Food 2026'
  );
  assert.match(tracked, /utm_source=whatsapp/);
  assert.match(tracked, /utm_medium=organic_share/);
  assert.match(tracked, /utm_campaign=colombo_street_food_2026/);
});

test('formats view counts compactly', () => {
  assert.equal(formatViewCount(0), '0');
  assert.equal(formatViewCount(850), '850');
  assert.equal(formatViewCount(12400), '12.4K');
  assert.equal(formatViewCount(1500000), '1.5M');
});
