export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'sms-sender-theme';

export function parseStoredTheme(raw: string | null | undefined): ThemeMode | null {
  if (raw === 'light' || raw === 'dark') {
    return raw;
  }
  return null;
}

export function resolveInitialTheme(
  stored: string | null | undefined,
  prefersDark: boolean,
): ThemeMode {
  return parseStoredTheme(stored) ?? (prefersDark ? 'dark' : 'light');
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}
