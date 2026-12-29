import { type FormEvent, useState } from 'react';
import type { ContactChannel } from '../../types/site';
import { resolveContactSubmission } from '../../utils/contact';
import { ContactChannelIcon, SendIcon } from '../icons/SiteIcons';

interface ContactSectionProps {
  contactEmail: string;
  channels: ContactChannel[];
}

export function ContactSection({ contactEmail, channels }: ContactSectionProps) {
  const [formNotice, setFormNotice] = useState<string>('');
  const [senderName, setSenderName] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = resolveContactSubmission(contactEmail, senderName, message);
    setFormNotice(result.notice);

    if (result.mailtoUrl) {
      window.location.href = result.mailtoUrl;
    }
  };

  return (
    <section id="contact">
      <h2>Contact</h2>
      <p className="lead sub">
        Questions, problems or ideas about the app? Send a message.
      </p>

      <div className="contact">
        <form className="card" id="form" onSubmit={handleSubmit}>
          <h3>Send a message</h3>

          <label htmlFor="name">
            Your name
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              placeholder="Your name"
              value={senderName}
              onChange={(event) => setSenderName(event.target.value)}
            />
          </label>

          <label htmlFor="msg">
            Message
            <textarea
              id="msg"
              name="message"
              rows={5}
              required
              placeholder="How can I help?"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>

          <button className="dl send-btn" type="submit">
            <SendIcon />
            Open in email app
          </button>

          <p className="note" id="formnote" role="status" aria-live="polite">
            {formNotice}
          </p>
        </form>

        <nav className="social-row" aria-label="Social contact links">
          {channels.map((channel) => {
            const href = channel.href ?? `mailto:${channel.value}`;
            const isExternal = /^https?:\/\//i.test(href);
            return (
              <a
                key={channel.id}
                href={href}
                className="social-btn"
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={`${channel.label}: ${channel.value}`}
              >
                <ContactChannelIcon type={channel.id} />
                <span>{channel.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
