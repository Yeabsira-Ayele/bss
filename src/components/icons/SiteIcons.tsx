import { Linkedin, Mail, Phone, Send, Twitter } from 'lucide-react';
import type { ContactIconKey } from '../../types/site';

export function LogoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
    </svg>
  );
}

export function HeroWaveDivider() {
  return (
    <svg
      className="wave"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 40C240 90 480 0 720 24s480 70 720 8v48H0z" />
    </svg>
  );
}

export function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
    </svg>
  );
}

export function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 4 3 11l7 3 3 7zM10 14l11-10" />
    </svg>
  );
}

export function ContactChannelIcon({ type }: { type: ContactIconKey }) {
  const iconProps = {
    size: 28,
    strokeWidth: 1.9,
    'aria-hidden': true as const,
  };

  switch (type) {
    case 'email':
      return <Mail {...iconProps} />;
    case 'phone':
      return <Phone {...iconProps} />;
    case 'telegram':
      return <Send {...iconProps} />;
    case 'x':
      return <Twitter {...iconProps} />;
    case 'linkedin':
      return <Linkedin {...iconProps} />;
  }
}
