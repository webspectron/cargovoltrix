import { useEffect, useRef } from 'react';
import './motion.css';

// Blocks and cards on the public pages that move in as they're scrolled to. The home hero has its
// own motion; the tracking result and admin console are left still on purpose.
const TARGETS = [
  '.section-center-header', '.hubs-map-header', '.why-card', '.pipeline-step-node', '.about-image-stage',
  '.about-text-content', '.service-card', '.industry-tabs-bar', '.hubs-preview-grid > *', '.trust-pillar-card',
  '.barcode-text-col', '.barcode-visual-col', '.commitment-card', '.mode-card', '.callback-inner', '.faq-item-card',
  '.ngf-pro-footer-wrapper [class*="-col"]',
  // Only when it's below the fold (phones and tablets); on desktop the slider moves it.
  '.corp-hero-service-showcase',
  // About
  '.about-story-grid > *', '.about-stat-card', '.division-card', '.about-pillars-grid > *', '.timeline-cards-grid > *',
  '.compliance-badges-grid > *', '.about-cta-card',
  // Services
  '.showcase-header', '.active-service-showcase-card', '.lifecycle-step-card', '.matrix-table-card', '.addon-card-cool',
  '.industry-showcase-card', '.services-cta-card',
  // Contact, Help, Locations, Reviews, Track, Quote, Ship
  '.contact-info-col', '.contact-form-card', '.help-pillar-card', '.ngf-help-cta-box', '.facility-card',
  '.rv-card', '.rv-side-card', '.rv-cta-card', '.reference-card', '.track-support-card', '.quote-sidebar-col',
  '.form-section-card', '.p-step-card'
].join(', ');

/** Which side an element comes from: its side of the screen, or alternating when cards are stacked. */
function direction(el: HTMLElement, index: number, count: number): 'left' | 'right' | 'up' {
  if (el.classList.contains('corp-hero-service-showcase')) return 'left';
  const { left, width } = el.getBoundingClientRect();
  if (width > window.innerWidth * 0.7) {
    if (window.innerWidth >= 768 || count < 2) return 'up';
    return index % 2 === 0 ? 'left' : 'right';
  }
  const centre = (left + width / 2) / window.innerWidth;
  if (centre < 0.42) return 'left';
  return centre > 0.58 ? 'right' : 'up';
}

/**
 * Scroll-triggered motion (MOTION_3D_SPEC §4). Elements that start below the screen slide in from
 * the left, right or bottom, once. State is kept in data attributes so React re-renders don't undo
 * it. Nothing is hidden without IntersectionObserver or when the visitor asks for reduced motion.
 * `page` re-runs the scan on navigation; lazily loaded page code is picked up as it renders.
 */
export function useReveal<T extends HTMLElement>(page: string) {
  const root = useRef<T>(null);

  useEffect(() => {
    const container = root.current?.parentElement;
    if (!container || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const seen = new WeakSet<Element>();
    const clear = (el: HTMLElement) => {
      delete el.dataset.reveal;
      delete el.dataset.from;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          (entry.target as HTMLElement).dataset.reveal = 'in';
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    const scan = () => {
      container.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Already on screen, or inside a block that moves as a whole: leave it alone.
        if (el.getBoundingClientRect().top <= window.innerHeight || el.parentElement?.closest(TARGETS)) return;
        const siblings = Array.from(el.parentElement?.children ?? []).filter((child) => child.matches(TARGETS));
        const index = siblings.indexOf(el);
        el.style.setProperty('--reveal-i', String(index % 4));
        el.dataset.from = direction(el, index, siblings.length);
        el.dataset.reveal = 'pending';
        observer.observe(el);
      });
    };

    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutations.observe(container, { childList: true, subtree: true });
    scan();

    // Drop the attributes when done, so the element's own hover transforms work as before.
    const done = (e: AnimationEvent) => {
      if (e.animationName.startsWith('ngf-reveal')) clear(e.target as HTMLElement);
    };
    container.addEventListener('animationend', done);

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
      container.removeEventListener('animationend', done);
      container.querySelectorAll<HTMLElement>('[data-reveal]').forEach(clear);
    };
  }, [page]);

  return root;
}
