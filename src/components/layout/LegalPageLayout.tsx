import { ArrowLeft } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import type { AppRoute } from '../../utils/routing';
import { isSameTabNavigationClick } from '../../utils/routing';

interface LegalPageLayoutProps {
  title: string;
  meta: ReactNode;
  children: ReactNode;
  asList?: boolean;
  crossLinkHref: AppRoute;
  crossLinkLabel: string;
  onNavigate: (path: AppRoute, hash?: string) => void;
}

export function LegalPageLayout({
  title,
  meta,
  children,
  asList = true,
  crossLinkHref,
  crossLinkLabel,
  onNavigate,
}: LegalPageLayoutProps) {
  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
  ) => {
    if (!isSameTabNavigationClick(event)) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="legal-main">
      <div className="wrap legal-wrap">
        <a
          href="/"
          className="legal-back"
          onClick={(event) => handleLinkClick(event, '/')}
        >
          <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to home</span>
        </a>

        <article className="legal-card">
          <header className="legal-head">
            <h1>{title}</h1>
            <p className="legal-meta">{meta}</p>
          </header>

          {asList ? <ul className="legal-list">{children}</ul> : children}

          <div className="legal-foot">
            <a
              href={crossLinkHref}
              className="legal-cross-link"
              onClick={(event) => handleLinkClick(event, crossLinkHref)}
            >
              Read {crossLinkLabel}
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
