import {
  Activity,
  BookUser,
  CardSim,
  CirclePause,
  FileSpreadsheet,
  Gauge,
  History,
  MessageSquareText,
  ShieldCheck,
  UserPlus,
  Users,
  WifiOff,
} from 'lucide-react';
import type { FeatureItem, RecipientFeatureIconKey } from '../../types/site';

interface FeaturesSectionProps {
  recipientFeatures: FeatureItem[];
}

function RecipientFeatureIcon({ type }: { type: RecipientFeatureIconKey }) {
  const iconProps = { size: 22, strokeWidth: 2, 'aria-hidden': true as const };

  switch (type) {
    case 'contacts':
      return <BookUser {...iconProps} />;
    case 'import':
      return <FileSpreadsheet {...iconProps} />;
    case 'manual':
      return <UserPlus {...iconProps} />;
    case 'groups':
      return <Users {...iconProps} />;
    case 'history':
      return <History {...iconProps} />;
    case 'personal':
      return <MessageSquareText {...iconProps} />;
    case 'progress':
      return <Activity {...iconProps} />;
    case 'control':
      return <CirclePause {...iconProps} />;
    case 'sim':
      return <CardSim {...iconProps} />;
    case 'limit':
      return <Gauge {...iconProps} />;
    case 'privacy':
      return <ShieldCheck {...iconProps} />;
    case 'offline':
      return <WifiOff {...iconProps} />;
  }
}

export function FeaturesSection({ recipientFeatures }: FeaturesSectionProps) {
  return (
    <section id="features" className="features-section">
      <div className="features-head">
        <h2>Powerful Features</h2>
        <p className="lead sub">
          Everything you need to manage contacts and send SMS in bulk.
        </p>
      </div>

      <div className="recipient-grid">
        {recipientFeatures.map((feature) => (
          <article key={feature.id} className="feature-card">
            <div className="feature-top">
              <div className="feat-icon">
                <RecipientFeatureIcon type={feature.id} />
              </div>
              <span className="feat-tag">{feature.tag}</span>
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
