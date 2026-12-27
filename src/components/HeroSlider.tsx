import React, { useEffect, useState } from 'react';
import { ArrowRight, Calculator, ChevronLeft, ChevronRight, Pause, Play, Search } from 'lucide-react';
import { ResponsiveImage } from './ResponsiveImage';
import { SiteImageName } from '../data/siteImages';
import './HeroSlider.css';

// Copy: CONTENT.md §2.1.
const SLIDES: { image: SiteImageName; alt: string; badge: string; title: string; highlight: string; text: string }[] = [
  {
    image: 'hero-home',
    alt: 'A loaded container ship crossing open water, seen from above',
    badge: 'WORLDWIDE LOGISTICS NETWORK',
    title: 'Fast • Safe •',
    highlight: 'Reliable',
    text: 'Express parcels, freight, vehicles and high-value cargo, moved across borders by a team that answers, with one tracking ID from pickup to signed delivery.'
  },
  {
    image: 'services-hero',
    alt: 'A loaded container ship sailing on calm, clear water',
    badge: 'AIR · OCEAN · ROAD',
    title: 'Every mode. Every border.',
    highlight: 'One accountable team.',
    text: 'Air, ocean and road departures on fixed schedules. Consolidated or dedicated, with one booking, one tracking ID and one invoice.'
  },
  {
    image: 'track-hero',
    alt: 'A courier unloading parcels from a van at a warehouse',
    badge: 'LIVE TRACKING',
    title: 'Visibility at every',
    highlight: 'checkpoint.',
    text: 'Every scan, hand-off and customs milestone appears on your tracking page as it happens. No chasing, no guesswork.'
  }
];

const INTERVAL_MS = 6500;
const SWIPE_PX = 50;

interface HeroSliderProps {
  onNavigate: (page: string) => void;
  /** Panel shown beside the slide text; it re-enters with each slide. */
  children: React.ReactNode;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate, children }) => {
  const [index, setIndex] = useState(0);
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [engaged, setEngaged] = useState(false); // pointer over, or focus in, the text and controls
  // Only the first photo loads with the page; each later one is fetched just before it's needed.
  const [loaded, setLoaded] = useState([0]);
  const touchStart = React.useRef<number | null>(null);

  const go = (next: number) => setIndex((next + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const wanted = [index, (index + 1) % SLIDES.length];
    const timer = window.setTimeout(
      () => setLoaded((prev) => (wanted.every((i) => prev.includes(i)) ? prev : [...new Set([...prev, ...wanted])])),
      index === 0 ? 2500 : 0
    );
    return () => window.clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (!playing || engaged) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [playing, engaged, index]);

  const engage = {
    onMouseEnter: () => setEngaged(true),
    onMouseLeave: () => setEngaged(false),
    onFocus: () => setEngaged(true),
    onBlur: () => setEngaged(false)
  };

  return (
    <section
      className="corp-hero-section"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - (touchStart.current ?? e.changedTouches[0].clientX);
        if (Math.abs(moved) > SWIPE_PX) go(index + (moved < 0 ? 1 : -1));
      }}
    >
      {SLIDES.map((slide, i) => (
        <div key={slide.image} className={`hero-slide-bg${i === index ? ' is-active' : ''}`} aria-hidden={i !== index}>
          {(loaded.includes(i) || i === index) && (
            <ResponsiveImage
              name={slide.image}
              alt={slide.alt}
              eager
              sizes="100vw"
              className="corp-hero-media"
              imgClassName="corp-hero-img"
            />
          )}
        </div>
      ))}
      <div className="corp-hero-overlay" />

      <div className="ngf-container-wide corp-hero-inner">
        <div className="corp-hero-content animate-fade-in" {...engage}>
          <div className="hero-slide-stack" aria-live={playing ? 'off' : 'polite'}>
            {SLIDES.map((slide, i) => {
              const Title = i === 0 ? 'h1' : 'h2';
              return (
                <div key={slide.badge} className={`hero-slide-text${i === index ? ' is-active' : ''}`}>
                  <div className="corp-hero-badge">
                    <span className="badge-pulse-dot" />
                    <span>{slide.badge}</span>
                  </div>
                  <Title className="corp-hero-title">
                    {slide.title} <br />
                    <span className="ngf-highlight">{slide.highlight}</span>
                  </Title>
                  <p className="corp-hero-subtitle">{slide.text}</p>
                </div>
              );
            })}
          </div>

          <div className="corp-hero-cta-row">
            <button type="button" className="btn-corp-primary" onClick={() => onNavigate('quote')}>
              <Calculator size={18} />
              <span>Get a Rate Quote</span>
              <ArrowRight size={16} />
            </button>
            <button type="button" className="btn-corp-ghost" onClick={() => onNavigate('track')}>
              <Search size={18} />
              <span>Track a Shipment</span>
            </button>
          </div>

          <div className="hero-slider-controls">
            <button type="button" className="hero-slider-btn" onClick={() => go(index - 1)} aria-label="Previous slide">
              <ChevronLeft size={18} />
            </button>
            {SLIDES.map((slide, i) => (
              <button
                key={slide.badge}
                type="button"
                className={`hero-slider-dot${i === index ? ' is-active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1} of ${SLIDES.length}`}
                aria-current={i === index}
              />
            ))}
            <button type="button" className="hero-slider-btn" onClick={() => go(index + 1)} aria-label="Next slide">
              <ChevronRight size={18} />
            </button>
            <button type="button" className="hero-slider-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slides' : 'Play slides'}>
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>
          </div>
        </div>

        {/* Keyed by slide, so the panel slides in again from the left each time. */}
        <div key={index} className="hero-panel-motion" {...engage}>
          {children}
        </div>
      </div>
    </section>
  );
};
