export interface ReleaseInfo {
  versionCode: number;
  versionName: string;
  releasedAt: string;
  expiresAt: string;
  apkUrl: string;
  size: string;
  sha256: string;
  notes: string;
}

export type UpdateStatus = 'update-available' | 'up-to-date' | 'latest';

const PLACEHOLDER_PATTERN =
  /^(?:<[^>]*>|\[[^\]]*\]|tbd|todo|n\/a|none|placeholder|example)$/i;

export function sanitizeReleaseText(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  const trimmed = value.trim();
  if (!trimmed || PLACEHOLDER_PATTERN.test(trimmed)) {
    return '';
  }
  return trimmed;
}

export function sanitizeApkUrl(value: unknown): string {
  const cleaned = sanitizeReleaseText(value);
  if (!cleaned) {
    return '';
  }
  if (/^https?:\/\//i.test(cleaned)) {
    try {
      const parsed = new URL(cleaned);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:'
        ? cleaned
        : '';
    } catch {
      return '';
    }
  }
  if (cleaned.startsWith('/') && !cleaned.startsWith('//')) {
    return cleaned;
  }
  return '';
}

export function parseReleaseInfo(raw: unknown): ReleaseInfo | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const data = raw as Record<string, unknown>;
  const versionCode = data.versionCode;
  if (
    typeof versionCode !== 'number' ||
    !Number.isInteger(versionCode) ||
    versionCode < 1
  ) {
    return null;
  }
  const versionName = sanitizeReleaseText(data.versionName);
  if (!versionName) {
    return null;
  }

  return {
    versionCode,
    versionName,
    releasedAt: sanitizeReleaseText(data.releasedAt),
    expiresAt: sanitizeReleaseText(data.expiresAt),
    apkUrl: sanitizeApkUrl(data.apkUrl),
    size: sanitizeReleaseText(data.size),
    sha256: sanitizeReleaseText(data.sha256),
    notes: sanitizeReleaseText(data.notes),
  };
}

export function parseInstalledVersionCode(search: string): number | null {
  const params = new URLSearchParams(search);
  const raw = params.get('v');
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    return null;
  }
  return parsed;
}

export function resolveUpdateStatus(
  installedVersionCode: number | null,
  latestVersionCode: number,
): UpdateStatus {
  if (installedVersionCode === null) {
    return 'latest';
  }
  return installedVersionCode < latestVersionCode
    ? 'update-available'
    : 'up-to-date';
}

export function isReleaseExpired(
  expiresAt: string,
  now: Date = new Date(),
): boolean {
  if (!expiresAt) {
    return false;
  }
  const timestamp = Date.parse(expiresAt);
  if (Number.isNaN(timestamp)) {
    return false;
  }
  return now.getTime() > timestamp;
}
