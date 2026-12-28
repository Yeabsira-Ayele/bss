import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { NavItem } from '../types/site';
import {
  normalizeSectionId,
  resolveActiveSection,
  type SectionMetric,
} from '../utils/scrollSpy';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

const SCROLL_LOCK_MS = 750;
const ACTIVATION_OFFSET_PX = 140;

export function useActiveSection(navItems: NavItem[]) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionIds = useMemo(
    () => navItems.map((item) => normalizeSectionId(item.href)),
    [navItems],
  );

  const [activeHref, setActiveHref] = useState<string>(
    navItems[0]?.href ?? '#home',
  );
  const lockRef = useRef<{ href: string; until: number } | null>(null);

  const measureAndUpdate = useCallback(() => {
    const lock = lockRef.current;
    if (lock) {
      if (Date.now() < lock.until) {
        return;
      }
      lockRef.current = null;
    }

    const scrollY = window.scrollY;
    const metrics: SectionMetric[] = [];

    for (const id of sectionIds) {
      if (id === 'home') {
        metrics.push({ id, top: 0 });
        continue;
      }
      const element = document.getElementById(id);
      if (element) {
        metrics.push({
          id,
          top: element.getBoundingClientRect().top + scrollY,
        });
      }
    }

    const activeId = resolveActiveSection({
      sectionIds,
      metrics,
      scrollY,
      viewportHeight: window.innerHeight,
      documentHeight: document.documentElement.scrollHeight,
      activationOffset: ACTIVATION_OFFSET_PX,
    });

    setActiveHref(`#${activeId}`);
  }, [sectionIds]);

  useEffect(() => {
    let rafId: number | null = null;

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        measureAndUpdate();
      });
    };

    const releaseLock = () => {
      lockRef.current = null;
    };

    measureAndUpdate();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchmove', releaseLock, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchmove', releaseLock);
    };
  }, [measureAndUpdate]);

  const selectSection = useCallback(
    (href: string) => {
      const id = normalizeSectionId(href);
      const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

      setActiveHref(href);
      lockRef.current = prefersReducedMotion
        ? null
        : { href, until: Date.now() + SCROLL_LOCK_MS };

      if (id === 'home') {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' });
      }
    },
    [prefersReducedMotion],
  );

  return { activeHref, selectSection };
}
