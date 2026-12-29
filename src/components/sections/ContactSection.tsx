import type { ContactChannel } from '../../types/site';
import { ContactChannelIcon } from '../icons/SiteIcons';

interface ContactSectionProps {
  channels: ContactChannel[];
}

export function ContactSection({ channels }: ContactSectionProps) {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact</h2>
      <p className="lead sub">
        Questions, problems or ideas about the app? Send a message.
      </p>

      <nav className="social-row" aria-label="Social contact links">
        {channels.map((channel) => {
          const href = channel.href ?? `mailto:${channel.value}`;
          const isExternal = /^https?:\/\//i.test(href);
          const accessibleLabel = `${channel.label}: ${channel.value}`;
          return (
            <a
              key={channel.id}
              href={href}
              className={`social-tile social-tile-${channel.id}`}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={accessibleLabel}
              title={accessibleLabel}
            >
              <ContactChannelIcon type={channel.id} />
            </a>
          );
        })}
      </nav>
    </section>
  );
}
