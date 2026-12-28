import type { InstallStep } from '../../types/site';
import { DownloadIcon } from '../icons/SiteIcons';

interface DownloadSectionProps {
  downloadHref: string;
  installSteps: InstallStep[];
  notice: string;
  onDownloadClick: () => void;
}

export function DownloadSection({
  downloadHref,
  installSteps,
  notice,
  onDownloadClick,
}: DownloadSectionProps) {
  return (
    <section id="download">
      <div className="cta">
        <h2>Download SMS Sender</h2>
        <p className="cta-lead">Install the APK on your Android phone.</p>
        <a className="dl" href={downloadHref} onClick={onDownloadClick}>
          <DownloadIcon />
          Download APK
        </a>
        <p className="note" id="dlnote" role="status" aria-live="polite">
          {notice}
        </p>
        <ol className="install-steps" aria-label="Installation steps">
          {installSteps.map((step) => (
            <li key={step.stepNumber} className="install-step">
              <span className="install-num" aria-hidden="true">
                {step.stepNumber}
              </span>
              <strong className="install-title">{step.title}</strong>
              <span className="install-desc">{step.description}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
