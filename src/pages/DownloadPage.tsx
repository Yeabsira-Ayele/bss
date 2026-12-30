import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  RefreshCw,
} from 'lucide-react';
import { type MouseEvent, useEffect, useState } from 'react';
import type { ReleaseState } from '../hooks/useReleaseInfo';
import {
  isReleaseExpired,
  parseInstalledVersionCode,
  resolveUpdateStatus,
} from '../utils/release';
import { type AppRoute, isSameTabNavigationClick } from '../utils/routing';

interface DownloadPageProps {
  appName: string;
  releaseState: ReleaseState;
  onRetry: () => void;
  onNavigate: (path: AppRoute, hash?: string) => void;
}

const UPDATE_STEPS = [
  {
    stepNumber: 1,
    title: 'Download',
    description: 'Download the APK file.',
  },
  {
    stepNumber: 2,
    title: 'Open',
    description: 'Open the downloaded file.',
  },
  {
    stepNumber: 3,
    title: 'Allow installs from the browser',
    description: 'Allow installation from your browser if Android asks.',
  },
  {
    stepNumber: 4,
    title: 'Tap Update',
    description: 'Tap Update to install the new version over your existing app.',
  },
];

export function DownloadPage({
  appName,
  releaseState,
  onRetry,
  onNavigate,
}: DownloadPageProps) {
  const [search, setSearch] = useState(() => window.location.search);
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setSearch(window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const installedVersion = parseInstalledVersionCode(search);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
  ) => {
    if (!isSameTabNavigationClick(event)) return;
    event.preventDefault();
    onNavigate(path);
  };

  const handleCopyHash = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2000);
    } catch {
      setCopiedHash(false);
    }
  };

  const release = releaseState.status === 'ready' ? releaseState.release : null;
  const updateStatus = release
    ? resolveUpdateStatus(installedVersion, release.versionCode)
    : null;
  const expired = release ? isReleaseExpired(release.expiresAt) : false;

  const hasMeta =
    release !== null &&
    Boolean(
      release.releasedAt || release.expiresAt || release.size || release.sha256,
    );

  return (
    <main className="legal-main">
      <div className="wrap legal-wrap">
        <a
          href="/"
          className="legal-back"
          onClick={(event) => handleLinkClick(event, '/')}
        >
          <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to home</span>
        </a>

        <article className="legal-card">
          <header className="legal-head">
            <h1>Download {appName}</h1>
            {release && (
              <p className="legal-meta">
                Latest version: {release.versionName} (version code{' '}
                {release.versionCode})
                {installedVersion !== null && (
                  <> · Installed: version code {installedVersion}</>
                )}
              </p>
            )}
          </header>

          {releaseState.status === 'loading' && (
            <div className="download-state" role="status" aria-live="polite">
              <p className="download-state-text">
                Checking the latest version...
              </p>
            </div>
          )}

          {releaseState.status === 'error' && (
            <div className="download-error-box" role="alert">
              <div className="download-error-head">
                <AlertTriangle size={20} strokeWidth={2} aria-hidden="true" />
                <strong>Unable to check for updates</strong>
              </div>
              <p>{releaseState.message}</p>
              <button
                type="button"
                className="download-retry-btn"
                onClick={onRetry}
              >
                <RefreshCw size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {release && updateStatus && (
            <>
              <div
                className={`download-status download-status-${updateStatus}`}
                role="status"
                aria-live="polite"
              >
                {updateStatus === 'update-available' && (
                  <>
                    <ArrowUpCircle
                      size={20}
                      strokeWidth={2.1}
                      aria-hidden="true"
                    />
                    <span>New version available</span>
                  </>
                )}
                {updateStatus === 'up-to-date' && (
                  <>
                    <CheckCircle2
                      size={20}
                      strokeWidth={2.1}
                      aria-hidden="true"
                    />
                    <span>You&apos;re up to date</span>
                  </>
                )}
                {updateStatus === 'latest' && (
                  <>
                    <Download size={20} strokeWidth={2.1} aria-hidden="true" />
                    <span>Latest version</span>
                  </>
                )}
              </div>

              {expired && (
                <div className="download-warning-box" role="note">
                  <AlertTriangle
                    size={18}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="download-warning-icon"
                  />
                  <p>
                    This release&apos;s listed expiry date ({release.expiresAt})
                    has passed. Check back for a newer build.
                  </p>
                </div>
              )}

              <div className="download-action">
                {release.apkUrl ? (
                  <a
                    className="dl download-primary-btn"
                    href={release.apkUrl}
                    download
                  >
                    <Download size={20} strokeWidth={2.2} aria-hidden="true" />
                    <span>
                      {updateStatus === 'up-to-date'
                        ? 'Download APK again'
                        : 'Download APK'}
                    </span>
                  </a>
                ) : (
                  <p className="download-unavailable" role="status">
                    The download link has not been added yet.
                  </p>
                )}
              </div>

              {hasMeta && (
                <dl className="download-meta-list">
                  {release.releasedAt && (
                    <div className="download-meta-row">
                      <dt>Released</dt>
                      <dd>{release.releasedAt}</dd>
                    </div>
                  )}
                  {release.expiresAt && (
                    <div className="download-meta-row">
                      <dt>Expires</dt>
                      <dd>{release.expiresAt}</dd>
                    </div>
                  )}
                  {release.size && (
                    <div className="download-meta-row">
                      <dt>Size</dt>
                      <dd>{release.size}</dd>
                    </div>
                  )}
                  {release.sha256 && (
                    <div className="download-meta-row download-meta-hash">
                      <dt>SHA-256</dt>
                      <dd className="download-hash-wrap">
                        <code className="download-hash">{release.sha256}</code>
                        <button
                          type="button"
                          className="download-copy-btn"
                          onClick={() => handleCopyHash(release.sha256)}
                          aria-label="Copy SHA-256 checksum"
                        >
                          {copiedHash ? (
                            <>
                              <Check size={14} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {release.notes && (
                <div className="download-notes">
                  <h2>What&apos;s new</h2>
                  <p>{release.notes}</p>
                </div>
              )}
            </>
          )}

          <div className="download-guide">
            <h2>How to install or update</h2>
            <ol className="download-steps-list">
              {UPDATE_STEPS.map((step) => (
                <li key={step.stepNumber} className="download-step-item">
                  <span className="download-step-num" aria-hidden="true">
                    {step.stepNumber}
                  </span>
                  <div className="download-step-body">
                    <strong>{step.title}</strong>
                    <span>{step.description}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="download-warning-box" role="note">
              <AlertTriangle
                size={18}
                strokeWidth={2}
                aria-hidden="true"
                className="download-warning-icon"
              />
              <p>
                <strong>Do not uninstall the old app</strong>, or your saved
                data will be lost.
              </p>
            </div>
          </div>

          <div className="legal-foot download-foot">
            <a
              href="/privacy"
              className="legal-cross-link"
              onClick={(event) => handleLinkClick(event, '/privacy')}
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="legal-cross-link"
              onClick={(event) => handleLinkClick(event, '/terms')}
            >
              Terms of Use
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
