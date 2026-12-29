import { Menu, Moon, Sun, X } from 'lucide-react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';
import type { NavItem } from '../../types/site';
import type { ThemeMode } from '../../utils/theme';
import { DownloadIcon, LogoIcon } from '../icons/SiteIcons';

interface HeaderProps {
  appName: string;
  navItems: NavItem[];
  activeHref: string;
  onNavigate: (href: string) => void;
  downloadHref: string;
  onDownloadClick: (event?: MouseEvent<HTMLAnchorElement>) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  appName,
  navItems,
  activeHref,
  onNavigate,
  downloadHref,
  onDownloadClick,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 820px)');
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleBreakpoint);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [isMenuOpen]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setIsMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="top" id="home" ref={headerRef}>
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

        <div className="top-actions">
          <button
            type="button"
            className="theme-toggle"
            data-theme-mode={theme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            aria-pressed={theme === 'dark'}
            title={
              theme === 'dark' ? 'Dark mode (switch to light)' : 'Light mode (switch to dark)'
            }
            onClick={onToggleTheme}
          >
            <Sun
              size={20}
              strokeWidth={2}
              className={`theme-icon theme-icon-sun${theme === 'light' ? ' is-active' : ''}`}
              aria-hidden="true"
            />
            <Moon
              size={19}
              strokeWidth={2}
              className={`theme-icon theme-icon-moon${theme === 'dark' ? ' is-active' : ''}`}
              aria-hidden="true"
            />
          </button>

          <a
            className="dl"
            href={downloadHref}
            onClick={(event) => {
              setIsMenuOpen(false);
              onDownloadClick(event);
            }}
          >
            <DownloadIcon />
            Download
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-menu"
        className={`mobile-menu${isMenuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
      >
        <div className="wrap mobile-menu-list">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                tabIndex={isMenuOpen ? undefined : -1}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleNavClick(event, item.href)}
              >
                <span className="mobile-link-label">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
