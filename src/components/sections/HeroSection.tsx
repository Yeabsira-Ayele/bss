import type { HeroBubble, PreviewRecipient } from '../../types/site';
import { DownloadIcon, HeroWaveDivider } from '../icons/SiteIcons';
import { PhonePreview } from '../ui/PhonePreview';

interface HeroSectionProps {
  bubbles: HeroBubble[];
  recipients: PreviewRecipient[];
  initialSentCount: number;
  intervalMs: number;
  downloadHref: string;
  onDownloadClick: () => void;
}

export function HeroSection({
  bubbles,
  recipients,
  initialSentCount,
  intervalMs,
  downloadHref,
  onDownloadClick,
}: HeroSectionProps) {
  return (
    <div className="hero">
      <i className="orb o1" aria-hidden="true" />
      <i className="orb o2" aria-hidden="true" />
      <i className="grid-bg" aria-hidden="true" />

      <div className="wrap">
        <div className="copyside">
          <span className="pill">
            <i aria-hidden="true" />
            For Android · sends from your SIM
          </span>
          <h1>
            Write once.
            <br />
            <em>Reach everyone.</em>
          </h1>
          <p>
            Send one message to your whole list, one person at a time. No
            account and no internet needed.
          </p>
          <a
            className="dl big"
            href={downloadHref}
            onClick={onDownloadClick}
          >
            <DownloadIcon />
            Download the app
          </a>
          <span className="small">Android APK</span>
        </div>

        <PhonePreview
          bubbles={bubbles}
          recipients={recipients}
          initialSentCount={initialSentCount}
          intervalMs={intervalMs}
        />
      </div>

      <HeroWaveDivider />
    </div>
  );
}
