import { LegalPageLayout } from '../components/layout/LegalPageLayout';
import type { AppRoute } from '../utils/routing';

interface TermsPageProps {
  contactEmail: string;
  lastUpdated: string;
  onNavigate: (path: AppRoute, hash?: string) => void;
}

export function TermsPage({
  contactEmail,
  lastUpdated,
  onNavigate,
}: TermsPageProps) {
  return (
    <LegalPageLayout
      title="Terms of Use"
      meta={<>Last updated: {lastUpdated}</>}
      crossLinkHref="/privacy"
      crossLinkLabel="Privacy Policy"
      onNavigate={onNavigate}
    >
      <li>Message only people who agreed to receive your messages.</li>
      <li>No spam, scams, threats, harassment or unlawful content.</li>
      <li>You are responsible for your messages and SMS costs.</li>
      <li>Delivery isn&apos;t guaranteed. Carriers may limit or block your SIM.</li>
      <li>
        The app is in testing, may have bugs and may lose data. Keep your own
        copy of important lists.
      </li>
      <li>
        Each version stops sending six months after it is built. Install a newer
        version to continue.
      </li>
      <li>We may update these terms and will change the date above.</li>
      <li>
        Contact: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </li>
    </LegalPageLayout>
  );
}
