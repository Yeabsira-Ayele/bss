import type { MouseEvent } from 'react';
import type { NavItem } from '../../types/site';
import { NavIcon } from '../icons/SiteIcons';

interface MobileTabBarProps {
  items: NavItem[];
  activeHref: string;
  onNavigate: (href: string) => void;
  downloadHref: string;
  onDownloadClick: () => void;
}

export function MobileTabBar({
  items,
  activeHref,
  onNavigate,
  downloadHref,
  onDownloadClick,
}: MobileTabBarProps) {
  const handleTabClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <nav className="tabs" aria-label="Main">
      {items.map((item) => {
        if (item.isMain) {
          return (
            <a
              key={item.href}
              className="main"
              href={downloadHref}
              aria-label={item.label}
              onClick={onDownloadClick}
            >
              <span>
                <NavIcon type={item.icon} />
              </span>
              {item.mobileLabel}
            </a>
          );
        }

        const isActive = activeHref === item.href;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'location' : undefined}
            onClick={(event) => handleTabClick(event, item.href)}
          >
            <NavIcon type={item.icon} />
            {item.mobileLabel}
          </a>
        );
      })}
    </nav>
  );
}
