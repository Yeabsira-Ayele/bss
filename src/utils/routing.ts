export type AppRoute = '/' | '/privacy' | '/terms' | '/download';

export function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withoutTrailing = trimmed.replace(/\/+$/, '');
  return withoutTrailing || '/';
}

export function resolveRoute(pathname: string): AppRoute {
  const normalized = normalizePathname(pathname).toLowerCase();
  if (normalized === '/privacy') {
    return '/privacy';
  }
  if (normalized === '/terms') {
    return '/terms';
  }
  if (normalized === '/download') {
    return '/download';
  }
  return '/';
}

export function getPageTitle(route: AppRoute, appName: string): string {
  switch (route) {
    case '/privacy':
      return `Privacy Policy — ${appName}`;
    case '/terms':
      return `Terms of Use — ${appName}`;
    case '/download':
      return `Download — ${appName}`;
    case '/':
      return `${appName} website`;
  }
}

export function isSameTabNavigationClick(event: {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  defaultPrevented: boolean;
}): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}
