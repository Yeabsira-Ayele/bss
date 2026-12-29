import { LegalPageLayout } from '../components/layout/LegalPageLayout';
import type { AppRoute } from '../utils/routing';

interface PrivacyPageProps {
  ownerName: string;
  contactEmail: string;
  lastUpdated: string;
  onNavigate: (path: AppRoute, hash?: string) => void;
}

export function PrivacyPage({
  ownerName,
  contactEmail,
  lastUpdated,
  onNavigate,
}: PrivacyPageProps) {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      meta={
        <>
          Owner: {ownerName}. Contact:{' '}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Last updated:{' '}
          {lastUpdated}.
        </>
      }
      crossLinkHref="/terms"
      crossLinkLabel="Terms of Use"
      onNavigate={onNavigate}
    >
      <li>The SMS Sender app needs no account and has no internet permission.</li>
      <li>
        Contacts you add, messages, groups and history are stored on your phone.
        We don&apos;t receive them.
      </li>
      <li>
        Permissions: SMS to send messages; Contacts to let you pick recipients;
        Phone to choose a SIM; Notifications to show progress; biometrics only if
        you turn on app lock.
      </li>
      <li>
        Messages travel through your mobile carrier and may also be saved in
        your phone&apos;s Messages app.
      </li>
      <li>
        Delete data by clearing history, deleting groups, clearing app data or
        uninstalling. Uninstalling doesn&apos;t remove texts saved in the
        Messages app.
      </li>
      <li>
        This website: our hosting provider may record technical data such as IP
        address and visit time. If you contact us, we use your details only to
        reply.
      </li>
    </LegalPageLayout>
  );
}
