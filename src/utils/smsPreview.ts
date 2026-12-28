import type { RecipientStatus } from '../types/site';

export function getNextSentCount(currentDone: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return currentDone >= total ? 0 : currentDone + 1;
}

export function getRecipientStatus(
  index: number,
  sentCount: number,
): RecipientStatus {
  if (index < sentCount) {
    return 'sent';
  }
  if (index === sentCount) {
    return 'sending';
  }
  return 'queued';
}

export function getStatusLabel(status: RecipientStatus): string {
  switch (status) {
    case 'sent':
      return '✓ Sent';
    case 'sending':
      return 'Sending';
    case 'queued':
      return 'Queued';
  }
}

export function getStatusClassName(status: RecipientStatus): string {
  switch (status) {
    case 'sent':
      return 'tag';
    case 'sending':
      return 'tag s';
    case 'queued':
      return 'tag q';
  }
}

export function getProgressPercent(sentCount: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  const clamped = Math.max(0, Math.min(sentCount, total));
  return (clamped / total) * 100;
}
