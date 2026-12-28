import type { NavItem } from '../../types/site';
import { DownloadIcon, LogoIcon } from '../icons/SiteIcons';

interface HeaderProps {
  appName: string;
  navItems: NavItem[];
  downloadHref: string;
  onDownloadClick: () => void;
}

export function Header({
  appName,
  navItems,
  downloadHref,
  onDownloadClick,
}: HeaderProps) {
  return (
    <header className="top" id="home">
      <div className="wrap bar">
        <a className="brand" href="#home" aria-label={`${appName} home`}>
          <span className="logo">
            <LogoIcon />
          </span>
          {appName}
        </a>

        <nav className="desk" aria-label="Sections">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="dl" href={downloadHref} onClick={onDownloadClick}>
          <DownloadIcon />
          Download
        </a>
      </div>
    </header>
  );
}
