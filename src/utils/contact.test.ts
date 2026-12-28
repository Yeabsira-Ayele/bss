import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MISSING_DOWNLOAD_MESSAGE,
  MISSING_EMAIL_MESSAGE,
  buildMailtoUrl,
  resolveContactSubmission,
  resolveDownloadAction,
  resolveDownloadHref,
} from './contact';

test('resolveDownloadHref falls back to #download when apkUrl is empty', () => {
  assert.equal(resolveDownloadHref(''), '#download');
  assert.equal(resolveDownloadHref('   '), '#download');
  assert.equal(
    resolveDownloadHref('https://example.com/sms-sender.apk'),
    'https://example.com/sms-sender.apk',
  );
});

test('resolveDownloadAction reports missing notice when apkUrl is unconfigured', () => {
  assert.deepEqual(resolveDownloadAction(''), {
    href: '#download',
    notice: MISSING_DOWNLOAD_MESSAGE,
  });
  assert.deepEqual(resolveDownloadAction('sms-sender.apk'), {
    href: 'sms-sender.apk',
    notice: null,
  });
});

test('buildMailtoUrl encodes subject and body properly', () => {
  assert.equal(
    buildMailtoUrl('dev@example.com', 'Hana Bekele', 'Hello & welcome!'),
    'mailto:dev@example.com?subject=SMS%20Sender%3A%20Hana%20Bekele&body=Hello%20%26%20welcome!',
  );
});

test('resolveContactSubmission handles missing and configured emails', () => {
  assert.deepEqual(resolveContactSubmission('', 'Hana', 'Need help'), {
    mailtoUrl: null,
    notice: MISSING_EMAIL_MESSAGE,
  });

  const configured = resolveContactSubmission(
    'dev@example.com',
    'Hana',
    'Need help',
  );
  assert.equal(
    configured.mailtoUrl,
    'mailto:dev@example.com?subject=SMS%20Sender%3A%20Hana&body=Need%20help',
  );
  assert.equal(
    configured.notice,
    'If your email app did not open, write to dev@example.com.',
  );
});
