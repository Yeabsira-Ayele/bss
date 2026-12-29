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
  switch (type) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 4h4l2 5-2.500 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
      );
    case 'telegram':
      return (
        <svg className="fill-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21.94 4.34a1 1 0 0 0-1.06-.2L2.6 11.2a1 1 0 0 0 .06 1.88l4.74 1.58 1.82 5.46a1 1 0 0 0 1.66.4l2.74-2.6 4.74 3.49a1 1 0 0 0 1.57-.6l2.8-15.46a1 1 0 0 0-.79-1.01zm-4.18 3.85-7.45 6.72-.3 3.12-1.2-3.6 8.95-6.24z" />
        </svg>
      );
    case 'x':
      return (
        <svg className="fill-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="fill-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-2.5 14v-5.3c0-1.8-.95-2.65-2.22-2.65-1.02 0-1.48.56-1.74.96V9.25H10v7.75h2.54v-3.84c0-.2.02-.4.08-.55.16-.4.54-.82 1.16-.82.82 0 1.15.63 1.15 1.54V17H16.5zM6.9 8.2a1.48 1.48 0 1 0 0-2.96 1.48 1.48 0 0 0 0 2.96zM8.16 17V9.25H5.63V17h2.53z" />
        </svg>
      );
  }
}
