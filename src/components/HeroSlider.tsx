import React, { useEffect, useState } from 'react';
import { ArrowRight, Calculator, ChevronLeft, ChevronRight, Pause, Play, Search } from 'lucide-react';
import { ResponsiveImage } from './ResponsiveImage';
import { SiteImageName } from '../data/siteImages';
import './HeroSlider.css';

// Copy: CONTENT.md §2.1.
const SLIDES: { image: SiteImageName; alt: string; badge: string; title: string; highlight: string; text: string }[] = [
  {
    image: 'hero-home',
    alt: 'A busy container port at sunset',
    badge: 'GLOBAL LOGISTICS SOLUTIONS',
    title: 'Cargo with',
    highlight: 'momentum.',
    text: 'Parcels, freight, vehicles and valuables carried between continents, followed on a single tracking ID until someone signs for them.'
  },
  {
    image: 'services-hero',
    alt: 'An aerial view of ships loading at a container terminal',
    badge: 'SEA · SKY · ROAD',
    title: 'Ships, planes and trucks,',
    highlight: 'planned as one.',
    text: 'We line up sea, air and road legs under a single booking, whether you share the space or take all of it.'
  },
  {
    image: 'track-hero',
    alt: 'Two warehouse staff carrying boxes down a racking aisle',
    badge: 'SHIPMENT VISIBILITY',
    title: 'Know where it is,',
    highlight: 'leg by leg.',
    text: 'Scans, departures and customs releases land on your tracking page as they happen, so you never have to ask around.'
  }
];

const INTERVAL_MS = 6500;
const SWIPE_PX = 50;

interface HeroSliderProps {
  onNavigate: (page: string) => void;
  /** Dock shown along the bottom of the hero (the quick tracking bar). */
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

      <div className="cv-container-wide corp-hero-inner">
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
                    <span className="cv-highlight">{slide.highlight}</span>
                  </Title>
                  <p className="corp-hero-subtitle">{slide.text}</p>
                </div>
              );
            })}
          </div>

          <div className="corp-hero-cta-row">
            <button type="button" className="btn-corp-primary" onClick={() => onNavigate('quote')}>
              <Calculator size={18} />
              <span>Price My Shipment</span>
              <ArrowRight size={16} />
            </button>
            <button type="button" className="btn-corp-ghost" onClick={() => onNavigate('track')}>
              <Search size={18} />
              <span>Track My Cargo</span>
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

        <div className="hero-dock" {...engage}>
          {children}
        </div>
      </div>
    </section>
  );
};
