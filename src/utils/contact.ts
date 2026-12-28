export interface DownloadActionResult {
  href: string;
  notice: string | null;
}

export interface ContactSubmissionResult {
  mailtoUrl: string | null;
  notice: string;
}

export const MISSING_DOWNLOAD_MESSAGE =
  'The download link has not been added yet.';
export const MISSING_EMAIL_MESSAGE =
  'The contact email has not been added yet.';
export const COPIED_MESSAGE = 'Copied';
export const COPY_FALLBACK_MESSAGE =
  'Text selected. Copy it from your phone menu.';

export function resolveDownloadHref(apkUrl: string): string {
  const trimmed = apkUrl.trim();
  return trimmed.length > 0 ? trimmed : '#download';
}

export function resolveDownloadAction(apkUrl: string): DownloadActionResult {
  const trimmed = apkUrl.trim();
  if (!trimmed) {
    return {
      href: '#download',
      notice: MISSING_DOWNLOAD_MESSAGE,
    };
  }
  return {
    href: trimmed,
    notice: null,
  };
}

export function buildMailtoUrl(
  email: string,
  senderName: string,
  message: string,
): string {
  const subject = encodeURIComponent(`SMS Sender: ${senderName}`);
  const body = encodeURIComponent(message);
  return `mailto:${email.trim()}?subject=${subject}&body=${body}`;
}

export function resolveContactSubmission(
  contactEmail: string,
  senderName: string,
  message: string,
): ContactSubmissionResult {
  const trimmedEmail = contactEmail.trim();
  if (!trimmedEmail) {
    return {
      mailtoUrl: null,
      notice: MISSING_EMAIL_MESSAGE,
    };
  }

  return {
    mailtoUrl: buildMailtoUrl(trimmedEmail, senderName, message),
    notice: `If your email app did not open, write to ${trimmedEmail}.`,
  };
}
