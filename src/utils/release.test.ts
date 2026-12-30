import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isReleaseExpired,
  parseInstalledVersionCode,
  parseReleaseInfo,
  resolveUpdateStatus,
  sanitizeApkUrl,
  sanitizeReleaseText,
} from './release.ts';

test('parseInstalledVersionCode handles valid, invalid, and missing v params', () => {
  assert.equal(parseInstalledVersionCode('?v=8'), 8);
  assert.equal(parseInstalledVersionCode('?v=9'), 9);
  assert.equal(parseInstalledVersionCode('?v=10'), 10);
  assert.equal(parseInstalledVersionCode('?foo=1&v=9&bar=2'), 9);
  assert.equal(parseInstalledVersionCode('?v=abc'), null);
  assert.equal(parseInstalledVersionCode('?v=8.5'), null);
  assert.equal(parseInstalledVersionCode('?v=-3'), null);
  assert.equal(parseInstalledVersionCode('?v=0'), null);
  assert.equal(parseInstalledVersionCode('?v='), null);
  assert.equal(parseInstalledVersionCode(''), null);
});

test('resolveUpdateStatus compares ?v=8, 9, 10, invalid, and missing against versionCode 9', () => {
  assert.equal(
    resolveUpdateStatus(parseInstalledVersionCode('?v=8'), 9),
    'update-available',
  );
  assert.equal(
    resolveUpdateStatus(parseInstalledVersionCode('?v=9'), 9),
    'up-to-date',
  );
  assert.equal(
    resolveUpdateStatus(parseInstalledVersionCode('?v=10'), 9),
    'up-to-date',
  );
  assert.equal(
    resolveUpdateStatus(parseInstalledVersionCode('?v=abc'), 9),
    'latest',
  );
  assert.equal(
    resolveUpdateStatus(parseInstalledVersionCode(''), 9),
    'latest',
  );
});

test('sanitizeReleaseText and sanitizeApkUrl strip placeholders and unsafe URLs', () => {
  assert.equal(sanitizeReleaseText(''), '');
  assert.equal(sanitizeReleaseText('   '), '');
  assert.equal(sanitizeReleaseText('<64-char hex checksum>'), '');
  assert.equal(sanitizeReleaseText('TBD'), '');
  assert.equal(sanitizeReleaseText('1.0'), '1.0');

  assert.equal(sanitizeApkUrl(''), '');
  assert.equal(sanitizeApkUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeApkUrl('//evil.example/app.apk'), '');
  assert.equal(
    sanitizeApkUrl('https://github.com/user/repo/releases/download/v1.0/OneSend.apk'),
    'https://github.com/user/repo/releases/download/v1.0/OneSend.apk',
  );
  assert.equal(sanitizeApkUrl('/OneSend.apk'), '/OneSend.apk');
});

test('parseReleaseInfo validates required fields and rejects malformed payloads', () => {
  assert.equal(parseReleaseInfo(null), null);
  assert.equal(parseReleaseInfo({}), null);
  assert.equal(parseReleaseInfo({ versionCode: '9', versionName: '1.0' }), null);
  assert.equal(parseReleaseInfo({ versionCode: 0, versionName: '1.0' }), null);
  assert.equal(parseReleaseInfo({ versionCode: 9, versionName: 'TBD' }), null);

  assert.deepEqual(
    parseReleaseInfo({
      versionCode: 9,
      versionName: '1.0',
      releasedAt: '',
      expiresAt: '',
      apkUrl: '',
      size: 'TBD',
      sha256: '<sha256>',
      notes: '',
    }),
    {
      versionCode: 9,
      versionName: '1.0',
      releasedAt: '',
      expiresAt: '',
      apkUrl: '',
      size: '',
      sha256: '',
      notes: '',
    },
  );
});

test('isReleaseExpired checks valid dates safely', () => {
  const now = new Date('2026-12-30T12:00:00Z');
  assert.equal(isReleaseExpired('', now), false);
  assert.equal(isReleaseExpired('not-a-date', now), false);
  assert.equal(isReleaseExpired('2026-12-29T00:00:00Z', now), true);
  assert.equal(isReleaseExpired('2027-01-15T00:00:00Z', now), false);
});
