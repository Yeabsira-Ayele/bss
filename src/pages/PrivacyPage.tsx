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
      asList={false}
      meta={
        <>
          Last updated: {lastUpdated}
          <br />
          Owner: {ownerName}. Contact:{' '}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </>
      }
      crossLinkHref="/terms"
      crossLinkLabel="Terms of Use"
      onNavigate={onNavigate}
    >
      <div className="legal-sections">
        <div className="legal-section">
          <h2 className="legal-section-heading">Your data stays on your phone</h2>
          <p className="legal-prose">
            The OneSend app has no account, server, ads, analytics or internet
            permission. We do not receive your contacts, messages, groups or
            history.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">How data enters the app</h2>
          <p className="legal-prose">
            Only you add it: by typing, choosing an Excel or CSV file, choosing
            phone contacts after giving permission, or writing a message. Files
            are read on your phone and not changed. Contacts are read to show
            the list; only those you add are saved.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">Where it is kept</h2>
          <p className="legal-prose">
            On your phone. Drafts, recipients, groups, history (names, numbers,
            messages, status, time, error codes) and daily SMS counts are in an
            encrypted database. Settings, including the latest date the app has
            seen, are stored without separate encryption and contain no names,
            numbers or messages.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">Where it goes</h2>
          <p className="legal-prose">
            When you send, the number and message go from your SIM through your
            mobile carrier to the recipient, who sees your number. Your Messages
            app may keep a copy. &quot;Check for updates&quot; opens your
            browser with the app version number in the link. Your carrier and
            Messages app have their own privacy rules.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">Permissions</h2>
          <ul className="legal-list">
            <li>Send SMS: sends messages.</li>
            <li>Phone: detects SIM cards so you can choose one.</li>
            <li>Contacts: lets you pick recipients.</li>
            <li>Notifications: show progress and alerts, without names or numbers.</li>
            <li>
              Background and restart: keep sending with the screen off and alert
              you about interrupted sends. It never resends automatically.
            </li>
            <li>Biometric or device lock: only when app lock is on.</li>
          </ul>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">Logs and backups</h2>
          <p className="legal-prose">
            Names, numbers and messages are not written to app logs. Android
            backup and device transfer are turned off.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">Keeping and deleting</h2>
          <p className="legal-prose">
            Data stays until you delete it; updating keeps it. Clear history
            removes finished and cancelled campaigns but keeps groups and your
            draft. Clearing app storage or uninstalling removes app data, but
            not texts in your Messages app or your original files. We cannot
            recover lost data.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">This website</h2>
          <p className="legal-prose">
            The hosting provider may record technical data such as your IP
            address and visit time. If you contact us, we use your details only
            to reply.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">Children and security</h2>
          <p className="legal-prose">
            OneSend is not intended for children. No app can guarantee complete
            security. Keep your phone locked and updated.
          </p>
        </div>

        <div className="legal-section">
          <h2 className="legal-section-heading">Changes</h2>
          <p className="legal-prose">
            We may update this policy and will change the date above.
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}
