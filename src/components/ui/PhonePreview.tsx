import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { HeroBubble, PreviewRecipient } from '../../types/site';
import {
  getNextSentCount,
  getProgressPercent,
  getRecipientStatus,
  getStatusClassName,
  getStatusLabel,
} from '../../utils/smsPreview';

interface PhonePreviewProps {
  bubbles: HeroBubble[];
  recipients: PreviewRecipient[];
  initialSentCount: number;
  intervalMs: number;
}

export function PhonePreview({
  bubbles,
  recipients,
  initialSentCount,
  intervalMs,
}: PhonePreviewProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [sentCount, setSentCount] = useState<number>(initialSentCount);

  useEffect(() => {
    if (prefersReducedMotion || recipients.length === 0) {
      return;
    }

    const timerId = window.setInterval(() => {
      setSentCount((prev) => getNextSentCount(prev, recipients.length));
    }, intervalMs);

    return () => {
      window.clearInterval(timerId);
    };
  }, [prefersReducedMotion, recipients.length, intervalMs]);

  const progressPercent = getProgressPercent(sentCount, recipients.length);

  return (
    <div className="stage">
      {bubbles.map((bubble) => (
        <span
          key={bubble.id}
          className={`bub ${bubble.id}`}
          aria-hidden="true"
        >
          {bubble.text}
        </span>
      ))}

      <div
        className="phone"
        role="img"
        aria-label="Animated example of the app sending a message to a list of people"
      >
        <div className="ph">
          Sending
          <b>
            <span data-testid="preview-count">{sentCount}</span> of{' '}
            {recipients.length}
          </b>
          <div className="prog">
            <i
              data-testid="preview-progress"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="pc" data-testid="preview-list">
          {recipients.map((recipient, index) => {
            const status = getRecipientStatus(index, sentCount);
            return (
              <div key={recipient.id} className="row">
                {recipient.name}
                <span className={getStatusClassName(status)}>
                  {getStatusLabel(status)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
