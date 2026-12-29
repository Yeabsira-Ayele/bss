import type { MouseEvent } from 'react';
import type { AppRoute } from '../../utils/routing';
import { isSameTabNavigationClick } from '../../utils/routing';

interface FooterProps {
  appName: string;
  currentRoute: AppRoute;
  onNavigate: (path: AppRoute) => void;
}

const LEGAL_LINKS: { href: AppRoute; label: string }[] = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
];

export function Footer({ appName, currentRoute, onNavigate }: FooterProps) {
  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
  ) => {
    if (!isSameTabNavigationClick(event)) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-bar">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {appName}. All rights reserved.
        </p>
        <nav className="footer-links" aria-label="Legal">
          {LEGAL_LINKS.map((item, index) => (
            <span key={item.href} className="footer-link-item">
              {index > 0 && (
                <span className="footer-sep" aria-hidden="true">
                  |
                </span>
              )}
              <a
                href={item.href}
                className="footer-link"
                aria-current={currentRoute === item.href ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, item.href)}
              >
                {item.label}
              </a>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
