import type { NavItem } from '../../types/site';
import { NavIcon } from '../icons/SiteIcons';

interface MobileTabBarProps {
  items: NavItem[];
  downloadHref: string;
  onDownloadClick: () => void;
}

export function MobileTabBar({
  items,
  downloadHref,
  onDownloadClick,
}: MobileTabBarProps) {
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

        return (
          <a key={item.href} href={item.href}>
            <NavIcon type={item.icon} />
            {item.mobileLabel}
          </a>
        );
      })}
    </nav>
  );
}
