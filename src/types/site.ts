export type NavIconKey = 'home' | 'features' | 'how' | 'contact' | 'download';

export type ContactIconKey = 'email' | 'phone' | 'telegram' | 'x' | 'linkedin';

export type RecipientFeatureIconKey =
  | 'contacts'
  | 'import'
  | 'manual'
  | 'groups'
  | 'history'
  | 'personal'
  | 'progress'
  | 'control'
  | 'sim'
  | 'limit'
  | 'privacy'
  | 'offline';

export interface SiteConfig {
  appName: string;
  developerName: string;
  apkUrl: string;
  contactEmail: string;
  location: string;
}

export interface NavItem {
  label: string;
  mobileLabel: string;
  href: string;
  icon: NavIconKey;
  isMain?: boolean;
}

export interface HeroBubble {
  id: 'b1' | 'b2' | 'b3';
  text: string;
}

export interface PreviewRecipient {
  id: string;
  name: string;
}

export type RecipientStatus = 'sent' | 'sending' | 'queued';

export interface HowItWorksStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface InstallStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface FeatureItem {
  id: RecipientFeatureIconKey;
  title: string;
  description: string;
  tag: string;
}

export interface ContactChannel {
  id: ContactIconKey;
  label: string;
  value: string;
  href?: string;
}
