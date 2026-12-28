import type { ContactChannel, NavItem } from '../../types/site';
import {
  ContactChannelIcon,
  LocationIcon,
  LogoIcon,
} from '../icons/SiteIcons';

interface FooterProps {
  appName: string;
  developerName: string;
  location: string;
  navItems: NavItem[];
  channels: ContactChannel[];
  downloadHref: string;
  onDownloadClick: () => void;
}

function getChannelHref(channel: ContactChannel): string {
  switch (channel.id) {
    case 'email':
      return `mailto:${channel.value}`;
    case 'phone':
      return `tel:${channel.value}`;
    case 'telegram':
      return `https://t.me/${channel.value.replace(/^@/, '')}`;
    case 'x':
      return `https://x.com/${channel.value.replace(/^@/, '')}`;
  }
}

export function Footer({
  appName,
  developerName,
  location,
  navItems,
  channels,
  downloadHref,
  onDownloadClick,
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#home" aria-label={`${appName} home`}>
              <span className="logo">
                <LogoIcon />
              </span>
              {appName}
            </a>
            <p className="footer-tagline">
              Send one message to your whole list, one person at a time. No
              account and no internet needed.
            </p>
            <p className="footer-loc">
              <LocationIcon />
              {location}
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={downloadHref} onClick={onDownloadClick}>
                  Download APK
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <ul className="footer-contacts">
              {channels.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={getChannelHref(channel)}
                    target={channel.id === 'telegram' ? '_blank' : undefined}
                    rel={
                      channel.id === 'telegram'
                        ? 'noopener noreferrer'
                        : undefined
                    }
                  >
                    <ContactChannelIcon type={channel.id} />
                    <span>{channel.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>SMS Sender for Android</span>
          <span>Built by {developerName}</span>
        </div>
      </div>
    </footer>
  );
}
