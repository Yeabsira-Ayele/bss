import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeSectionId, resolveActiveSection } from './scrollSpy';

const SECTION_IDS = ['home', 'features', 'how', 'contact'];
const METRICS = [
  { id: 'home', top: 0 },
  { id: 'features', top: 760 },
  { id: 'how', top: 1520 },
  { id: 'contact', top: 2740 },
];

test('normalizeSectionId strips leading hash', () => {
  assert.equal(normalizeSectionId('#features'), 'features');
  assert.equal(normalizeSectionId('contact'), 'contact');
});

test('resolveActiveSection selects home at top of page', () => {
  assert.equal(
    resolveActiveSection({
      sectionIds: SECTION_IDS,
      metrics: METRICS,
      scrollY: 0,
      viewportHeight: 900,
      documentHeight: 3600,
    }),
    'home',
  );
});

test('resolveActiveSection switches based on activation offset while scrolling', () => {
  assert.equal(
    resolveActiveSection({
      sectionIds: SECTION_IDS,
      metrics: METRICS,
      scrollY: 619,
      viewportHeight: 900,
      documentHeight: 3600,
      activationOffset: 140,
    }),
    'home',
  );
  assert.equal(
    resolveActiveSection({
      sectionIds: SECTION_IDS,
      metrics: METRICS,
      scrollY: 620,
      viewportHeight: 900,
      documentHeight: 3600,
      activationOffset: 140,
    }),
    'features',
  );
  assert.equal(
    resolveActiveSection({
      sectionIds: SECTION_IDS,
      metrics: METRICS,
      scrollY: 1420,
      viewportHeight: 900,
      documentHeight: 3600,
      activationOffset: 140,
    }),
    'how',
  );
});

test('resolveActiveSection keeps preceding section active through intervening download section', () => {
  assert.equal(
    resolveActiveSection({
      sectionIds: SECTION_IDS,
      metrics: METRICS,
      scrollY: 2100,
      viewportHeight: 900,
      documentHeight: 3600,
      activationOffset: 140,
    }),
    'how',
  );
});

test('resolveActiveSection highlights last section when scrolled to bottom', () => {
  assert.equal(
    resolveActiveSection({
      sectionIds: SECTION_IDS,
      metrics: METRICS,
      scrollY: 2700,
      viewportHeight: 900,
      documentHeight: 3600,
      activationOffset: 140,
    }),
    'contact',
  );
});

test('resolveActiveSection falls back cleanly when metrics are missing', () => {
  assert.equal(
    resolveActiveSection({
      sectionIds: SECTION_IDS,
      metrics: [],
      scrollY: 500,
      viewportHeight: 900,
      documentHeight: 3600,
    }),
    'home',
  );
});
