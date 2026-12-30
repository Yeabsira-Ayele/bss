import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getPageTitle,
  isSameTabNavigationClick,
  normalizePathname,
  resolveRoute,
} from './routing.ts';

test('normalizePathname strips trailing slashes and defaults empty to /', () => {
  assert.equal(normalizePathname(''), '/');
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/privacy/'), '/privacy');
  assert.equal(normalizePathname('/terms///'), '/terms');
});

test('resolveRoute maps /privacy, /terms, and falls back to /', () => {
  assert.equal(resolveRoute('/'), '/');
  assert.equal(resolveRoute('/privacy'), '/privacy');
  assert.equal(resolveRoute('/PRIVACY/'), '/privacy');
  assert.equal(resolveRoute('/terms'), '/terms');
  assert.equal(resolveRoute('/terms/'), '/terms');
  assert.equal(resolveRoute('/download'), '/download');
  assert.equal(resolveRoute('/DOWNLOAD/'), '/download');
  assert.equal(resolveRoute('/unknown'), '/');
});

test('getPageTitle returns accurate page titles', () => {
  assert.equal(getPageTitle('/', 'SMS Sender'), 'SMS Sender website');
  assert.equal(
    getPageTitle('/privacy', 'SMS Sender'),
    'Privacy Policy — SMS Sender',
  );
  assert.equal(
    getPageTitle('/terms', 'SMS Sender'),
    'Terms of Use — SMS Sender',
  );
  assert.equal(getPageTitle('/download', 'OneSend'), 'Download — OneSend');
});

test('isSameTabNavigationClick respects modifier keys and non-primary clicks', () => {
  const base = {
    button: 0,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    defaultPrevented: false,
  };
  assert.equal(isSameTabNavigationClick(base), true);
  assert.equal(isSameTabNavigationClick({ ...base, button: 1 }), false);
  assert.equal(isSameTabNavigationClick({ ...base, metaKey: true }), false);
  assert.equal(isSameTabNavigationClick({ ...base, ctrlKey: true }), false);
  assert.equal(isSameTabNavigationClick({ ...base, shiftKey: true }), false);
  assert.equal(
    isSameTabNavigationClick({ ...base, defaultPrevented: true }),
    false,
  );
});
