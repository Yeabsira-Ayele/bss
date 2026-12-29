import assert from 'node:assert/strict';
import test from 'node:test';
import {
  parseStoredTheme,
  resolveInitialTheme,
  toggleThemeMode,
} from './theme.ts';

test('parseStoredTheme accepts only light and dark', () => {
  assert.equal(parseStoredTheme('light'), 'light');
  assert.equal(parseStoredTheme('dark'), 'dark');
  assert.equal(parseStoredTheme('system'), null);
  assert.equal(parseStoredTheme(''), null);
  assert.equal(parseStoredTheme(null), null);
});

test('resolveInitialTheme prefers stored value over OS preference', () => {
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
});

test('toggleThemeMode flips between light and dark', () => {
  assert.equal(toggleThemeMode('light'), 'dark');
  assert.equal(toggleThemeMode('dark'), 'light');
});
