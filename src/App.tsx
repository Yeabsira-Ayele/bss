import { type MouseEvent, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { DESKTOP_NAV_ITEMS, SITE_CONFIG } from './data/siteData';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { resolveDownloadHref } from './utils/contact';
import {
  type AppRoute,
  getPageTitle,
  isSameTabNavigationClick,
  resolveRoute,
} from './utils/routing';

const LEGAL_LAST_UPDATED = 'December 29, 2026';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRoute(window.location.pathname),
  );

  useEffect(() => {
    document.title = getPageTitle(route, SITE_CONFIG.appName);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: AppRoute, hash?: string) => {
    const nextUrl = hash ? `${path}${hash}` : path;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;

    if (currentUrl !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setRoute(path);

    if (hash) {
      requestAnimationFrame(() => {
        const targetId = hash.replace(/^#/, '');
        const el = targetId ? document.getElementById(targetId) : null;
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  if (route === '/') {
    return (
      <HomePage
        onNavigateRoute={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  const downloadHref = resolveDownloadHref(SITE_CONFIG.apkUrl);
  const handleSubpageDownloadClick = (event?: MouseEvent<HTMLAnchorElement>) => {
    if (downloadHref.startsWith('#') && event && isSameTabNavigationClick(event)) {
      event.preventDefault();
      navigate('/', downloadHref);
    }
  };

  return (
    <>
      <Header
        appName={SITE_CONFIG.appName}
        navItems={DESKTOP_NAV_ITEMS}
        activeHref=""
        onNavigate={(href) => navigate('/', href === '#home' ? undefined : href)}
        downloadHref={downloadHref.startsWith('#') ? `/${downloadHref}` : downloadHref}
        onDownloadClick={handleSubpageDownloadClick}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {route === '/privacy' ? (
        <PrivacyPage
          ownerName={SITE_CONFIG.developerName}
          contactEmail={SITE_CONFIG.contactEmail}
          lastUpdated={LEGAL_LAST_UPDATED}
          onNavigate={navigate}
        />
      ) : (
        <TermsPage
          contactEmail={SITE_CONFIG.contactEmail}
          lastUpdated={LEGAL_LAST_UPDATED}
          onNavigate={navigate}
        />
      )}

      <Footer
        appName={SITE_CONFIG.appName}
        currentRoute={route}
        onNavigate={(path) => navigate(path)}
      />
    </>
  );
}
