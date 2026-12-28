import type { MouseEvent } from 'react';
import type { NavItem } from '../../types/site';
import { DownloadIcon, LogoIcon } from '../icons/SiteIcons';

interface HeaderProps {
  appName: string;
  navItems: NavItem[];
  activeHref: string;
  onNavigate: (href: string) => void;
  downloadHref: string;
  onDownloadClick: () => void;
}

export function Header({
  appName,
  navItems,
  activeHref,
  onNavigate,
  downloadHref,
  onDownloadClick,
}: HeaderProps) {
  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="top" id="home">
      <div className="wrap bar">
        <a
          className="brand"
          href="#home"
          aria-label={`${appName} home`}
          onClick={(event) => handleNavClick(event, '#home')}
        >
          <span className="logo">
            <LogoIcon />
          </span>
          {appName}
        </a>

        <nav className="desk" aria-label="Sections">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleNavClick(event, item.href)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a className="dl" href={downloadHref} onClick={onDownloadClick}>
          <DownloadIcon />
          Download
        </a>
      </div>
    </header>
  );
}
