import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getNextSentCount,
  getProgressPercent,
  getRecipientStatus,
  getStatusClassName,
  getStatusLabel,
} from './smsPreview';

test('getNextSentCount increments from 0 up to total and wraps back to 0', () => {
  assert.equal(getNextSentCount(2, 6), 3);
  assert.equal(getNextSentCount(5, 6), 6);
  assert.equal(getNextSentCount(6, 6), 0);
  assert.equal(getNextSentCount(0, 0), 0);
});

test('getRecipientStatus assigns sent, sending, and queued accurately', () => {
  assert.equal(getRecipientStatus(0, 2), 'sent');
  assert.equal(getRecipientStatus(1, 2), 'sent');
  assert.equal(getRecipientStatus(2, 2), 'sending');
  assert.equal(getRecipientStatus(3, 2), 'queued');
  assert.equal(getRecipientStatus(5, 6), 'sent');
  assert.equal(getRecipientStatus(0, 0), 'sending');
});

test('status label and class name match reference design tokens', () => {
  assert.equal(getStatusLabel('sent'), '✓ Sent');
  assert.equal(getStatusLabel('sending'), 'Sending');
  assert.equal(getStatusLabel('queued'), 'Queued');

  assert.equal(getStatusClassName('sent'), 'tag');
  assert.equal(getStatusClassName('sending'), 'tag s');
  assert.equal(getStatusClassName('queued'), 'tag q');
});

test('getProgressPercent returns accurate bounded percentages', () => {
  assert.equal(getProgressPercent(0, 6), 0);
  assert.equal(getProgressPercent(3, 6), 50);
  assert.equal(getProgressPercent(6, 6), 100);
  assert.equal(getProgressPercent(9, 6), 100);
  assert.equal(getProgressPercent(-1, 6), 0);
  assert.equal(getProgressPercent(2, 0), 0);
});
