import { type FormEvent, useRef, useState } from 'react';
import type { ContactChannel } from '../../types/site';
import {
  COPIED_MESSAGE,
  COPY_FALLBACK_MESSAGE,
  resolveContactSubmission,
} from '../../utils/contact';
import {
  ContactChannelIcon,
  LocationIcon,
  SendIcon,
} from '../icons/SiteIcons';

interface ContactSectionProps {
  channels: ContactChannel[];
  location: string;
  contactEmail: string;
}

export function ContactSection({
  channels,
  location,
  contactEmail,
}: ContactSectionProps) {
  const [copyNotice, setCopyNotice] = useState<string>('');
  const [formNotice, setFormNotice] = useState<string>('');
  const [senderName, setSenderName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const valueRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const selectValueForManualCopy = (id: string) => {
    const element = valueRefs.current[id];
    const selection = window.getSelection();
    if (element && selection) {
      selection.selectAllChildren(element);
    }
    setCopyNotice(COPY_FALLBACK_MESSAGE);
  };

  const handleCopy = async (channel: ContactChannel) => {
    if (!navigator.clipboard) {
      selectValueForManualCopy(channel.id);
      return;
    }

    try {
      await navigator.clipboard.writeText(channel.value);
      setCopyNotice(COPIED_MESSAGE);
    } catch {
      selectValueForManualCopy(channel.id);
    }
  };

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
      <h2>Contact us</h2>
      <p className="lead sub">
        Questions, problems or ideas about the app? Send a message.
      </p>

      <div className="contact">
        <div className="reach">
          <h3>Reach me directly</h3>

          {channels.map((channel) => (
            <div key={channel.id} className="line">
              <i className="ci">
                <ContactChannelIcon type={channel.id} />
              </i>
              <div>
                <small>{channel.label}</small>
                <span
                  ref={(node) => {
                    valueRefs.current[channel.id] = node;
                  }}
                >
                  {channel.value}
                </span>
              </div>
              <button
                className="copy"
                type="button"
                aria-label={`Copy ${channel.label}`}
                onClick={() => void handleCopy(channel)}
              >
                Copy
              </button>
            </div>
          ))}

          <p className="loc">
            <LocationIcon />
            {location}
          </p>
          <p className="note" id="copynote" role="status" aria-live="polite">
            {copyNotice}
          </p>
        </div>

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
      </div>
    </section>
  );
}
