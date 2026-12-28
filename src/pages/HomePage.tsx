import { useState } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { MobileTabBar } from '../components/layout/MobileTabBar';
import { ContactSection } from '../components/sections/ContactSection';
import { DownloadSection } from '../components/sections/DownloadSection';
import { FeaturesSection } from '../components/sections/FeaturesSection';
import { HeroSection } from '../components/sections/HeroSection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import {
  APP_FACTS,
  CONTACT_CHANNELS,
  DESKTOP_NAV_ITEMS,
  HERO_BUBBLES,
  HOW_IT_WORKS_STEPS,
  INITIAL_SENT_COUNT,
  INSTALL_STEPS,
  MOBILE_TAB_ITEMS,
  PREVIEW_INTERVAL_MS,
  PREVIEW_RECIPIENTS,
  RECIPIENT_FEATURES,
  SITE_CONFIG,
} from '../data/siteData';
import { useActiveSection } from '../hooks/useActiveSection';
import {
  resolveDownloadAction,
  resolveDownloadHref,
} from '../utils/contact';

export function HomePage() {
  const [downloadNotice, setDownloadNotice] = useState<string>('');
  const { activeHref, selectSection } = useActiveSection(DESKTOP_NAV_ITEMS);
  const downloadHref = resolveDownloadHref(SITE_CONFIG.apkUrl);

  const handleDownloadClick = () => {
    const result = resolveDownloadAction(SITE_CONFIG.apkUrl);
    if (result.notice) {
      setDownloadNotice(result.notice);
    }
  };

  return (
    <>
      <Header
        appName={SITE_CONFIG.appName}
        navItems={DESKTOP_NAV_ITEMS}
        activeHref={activeHref}
        onNavigate={selectSection}
        downloadHref={downloadHref}
        onDownloadClick={handleDownloadClick}
      />

      <main>
        <HeroSection
          bubbles={HERO_BUBBLES}
          recipients={PREVIEW_RECIPIENTS}
          initialSentCount={INITIAL_SENT_COUNT}
          intervalMs={PREVIEW_INTERVAL_MS}
          downloadHref={downloadHref}
          onDownloadClick={handleDownloadClick}
        />

        <div className="wrap">
          <FeaturesSection recipientFeatures={RECIPIENT_FEATURES} />

          <HowItWorksSection steps={HOW_IT_WORKS_STEPS} facts={APP_FACTS} />

          <DownloadSection
            downloadHref={downloadHref}
            installSteps={INSTALL_STEPS}
            notice={downloadNotice}
            onDownloadClick={handleDownloadClick}
          />

          <ContactSection contactEmail={SITE_CONFIG.contactEmail} />
        </div>
      </main>

      <Footer
        appName={SITE_CONFIG.appName}
        developerName={SITE_CONFIG.developerName}
        location={SITE_CONFIG.location}
        navItems={DESKTOP_NAV_ITEMS}
        channels={CONTACT_CHANNELS}
        downloadHref={downloadHref}
        onDownloadClick={handleDownloadClick}
      />

      <MobileTabBar
        items={MOBILE_TAB_ITEMS}
        activeHref={activeHref}
        onNavigate={selectSection}
        downloadHref={downloadHref}
        onDownloadClick={handleDownloadClick}
      />
    </>
  );
}
