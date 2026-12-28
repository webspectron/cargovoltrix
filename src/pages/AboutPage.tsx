import React from 'react';
import {
  ShieldCheck,
  Eye,
  ArrowRight,
  Truck,
  Package,
  CheckCircle2,
  Lock,
  Zap,
  Car,
  Headphones,
  Compass,
  Clock,
  Globe,
  ScanBarcode,
  Shield,
  Users,
  FileText
} from 'lucide-react';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { useCompanyContact } from '../utils/useCompanyContact';
import { COMPANY, COMPANY_SHORT } from '../config/brand';
import './AboutPage.css';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

// Copy: docs/CONTENT.md §4 (stats, divisions, badges and CTA reuse approved text from §2/§3).
const STATS = [
  { value: '24/7', title: 'Global operations desk', sub: 'Someone is awake wherever your cargo is.' },
  { value: '1', title: 'Tracking ID from start to finish', sub: 'The same team from pickup to signature.' },
  { value: '5', title: 'Continents served', sub: 'Gateways across Europe, the Middle East, Asia, the Americas and Oceania.' },
  { value: 'Air · Ocean · Road', title: 'Modes connected', sub: 'Sea, sky and road, joined up.' }
];

const APPROACH: { title: string; body: string; icon: React.ReactNode; tone: string }[] = [
  { title: 'Milestone Visibility', body: 'You see each scan as it is recorded.', icon: <Eye size={22} />, tone: 'accent' },
  { title: 'Direct Routing', body: 'We plan routes with as few transfers as we can.', icon: <Compass size={22} />, tone: 'emerald' },
  { title: 'Secure Custody', body: 'Valuables are sealed, scanned and released only to a named person.', icon: <Lock size={22} />, tone: 'sky' },
  { title: 'Proactive Support', body: 'If the plan changes, you hear it from us.', icon: <Headphones size={22} />, tone: 'navy' },
  { title: 'Round-the-Clock Operations', body: 'Someone is awake wherever your cargo is.', icon: <Clock size={22} />, tone: 'accent' }
];

const SPECIALISMS: { title: string; summary: string; bullets: string[]; icon: React.ReactNode; tone: string }[] = [
  {
    title: 'Veltrix Express',
    summary: 'The quickest way we move urgent parcels and papers, to addresses around the world.',
    bullets: ['Same-day collection when booked before the cut-off', 'Fastest available air routing', 'Customs pre-alert and pre-clearance where possible'],
    icon: <Zap size={26} />,
    tone: 'accent'
  },
  {
    title: 'Global Freight Forwarding',
    summary: 'Air, sea and road capacity on set departure days, planned around volumes that repeat.',
    bullets: ['Air freight consolidations', 'Ocean FCL and LCL', 'Cross-border road linehaul'],
    icon: <Truck size={26} />,
    tone: 'emerald'
  },
  {
    title: 'Vehicle Logistics',
    summary: 'Cars, bikes and fleets moved at home or across oceans.',
    bullets: ['Container or RoRo shipping', 'Enclosed carrier option', 'Export/import documentation'],
    icon: <Car size={26} />,
    tone: 'sky'
  },
  {
    title: 'High-Security Cargo',
    summary: 'Sealed carriage and tightly controlled hand-offs for cargo you cannot afford to lose.',
    bullets: ['Tamper-evident sealed pouches and cases', 'Restricted, named hand-offs', 'Photo and seal-number verification at each stage'],
    icon: <Package size={26} />,
    tone: 'navy'
  }
];

// Shown as capabilities until the owner supplies real dates; a card shows its year only when `year` is set.
const MILESTONES: { title: string; body: string; icon: React.ReactNode; tone: string; year?: string }[] = [
  { title: 'Express Courier Lines', body: 'Urgent delivery from one door to another.', icon: <Compass size={22} />, tone: 'accent' },
  { title: 'Cross-Border Freight', body: 'Scheduled air, ocean and road departures.', icon: <Truck size={22} />, tone: 'emerald' },
  { title: 'Piece-Level Tracking', body: 'Every carton barcoded and scanned.', icon: <ScanBarcode size={22} />, tone: 'sky' },
  { title: 'Global Gateway Network', body: 'Partner gateways on five continents.', icon: <Globe size={22} />, tone: 'amber' }
];

const COMPLIANCE_BADGES: { title: string; body: string; icon: React.ReactNode }[] = [
  { title: 'By the Rulebook', body: 'Customs, export and hazardous-goods regulations are followed on every route.', icon: <Shield size={28} className="text-accent" /> },
  { title: 'Checked Partners', body: 'Drivers, agents and handlers are screened before they touch your cargo.', icon: <Users size={28} className="text-emerald" /> },
  { title: 'Discreet Tracking', body: 'Names and addresses are hidden on the public tracking page.', icon: <Lock size={28} className="text-sky" /> },
  { title: 'Paperwork Online', body: 'Download waybills, invoices and delivery proof whenever you need them.', icon: <FileText size={28} className="text-amber" /> }
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  // The admin "regulatory line" (Settings) shows only when set; no invented licence numbers.
  const { regulatoryLine } = useCompanyContact();
  return (
    <div className="cv-page-about">
      {/* =========================================================================
          1. HERO (CONTENT.md §4)
          ========================================================================= */}
      <section className="about-hero-section">
        <ResponsiveImage
          name="about-hero"
          alt="A wide warehouse aisle between orange pallet racking"
          eager
          sizes="100vw"
          className="about-hero-media"
          imgClassName="about-hero-img"
        />
        <div className="about-hero-overlay" />
        <div className="cv-container-wide about-hero-inner">
          <div className="about-hero-badge animate-fade-in">
            <span className="about-badge-dot" />
            <span>WHO WE ARE</span>
          </div>

          <h1 className="about-hero-title animate-fade-in">
            Cargo moves. <br /><span className="about-highlight-accent">So should the answers.</span>
          </h1>

          <p className="about-hero-lead animate-fade-in">
            {COMPANY} connects businesses and people to the world with express, freight and secure transport, and with the one thing logistics often forgets: accountability.
          </p>

          {regulatoryLine && (
            <div className="about-hero-credentials animate-fade-in">
              <div className="cred-badge">
                <ShieldCheck size={16} className="text-accent" />
                <span>{regulatoryLine}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          3. OUR PURPOSE + OUR APPROACH
          ========================================================================= */}
      <section className="about-story-section">
        <div className="cv-container-wide">
          <div className="about-story-grid">
            <div className="about-story-content">
              <span className="section-eyebrow">OUR PURPOSE</span>
              <h2>Why {COMPANY_SHORT} exists</h2>
              <p className="lead-p">
                {COMPANY} exists for the moment cargo crosses a border and the answers usually stop. We think updates should arrive on time and somebody should own every problem.
              </p>
              <p>
                We built {COMPANY_SHORT} to work that way: express, freight and secure transport in one network, one tracking ID, and one team answerable for the whole journey.
              </p>

              <div className="about-pillars-grid">
                {APPROACH.map((item) => (
                  <div key={item.title} className="pillar-item">
                    <div className={`pillar-icon-box ${item.tone}`}>{item.icon}</div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-visual-column">
              <div className="about-visual-card">
                <ResponsiveImage
                  name="about-story"
                  alt="An operations coordinator holding a tablet between storage racks"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="about-terminal-media"
                  imgClassName="about-terminal-img"
                />
                <div className="about-floating-badge">
                  <div className="floating-badge-header">
                    <span className="live-pulse-dot" />
                    <span className="font-mono text-xs font-bold text-white">ALWAYS ON DUTY</span>
                  </div>
                  <h3>24/7 Global operations desk</h3>
                  <p>Someone is awake wherever your cargo is.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. OUR SPECIALISMS (CONTENT.md §4 → §3.1)
          ========================================================================= */}
      <section className="about-divisions-section">
        <div className="cv-container-wide">
          <div className="section-center-header">
            <span className="section-eyebrow">SPECIALISMS</span>
            <h2>Four teams, one network</h2>
            <div className="section-header-line" />
          </div>

          <div className="about-divisions-grid">
            {SPECIALISMS.map((division) => (
              <div key={division.title} className="division-card">
                <div className={`division-icon-wrap ${division.tone}`}>{division.icon}</div>
                <h3>{division.title}</h3>
                <p>{division.summary}</p>
                <ul className="division-specs">
                  {division.bullets.map((bullet) => (
                    <li key={bullet}><CheckCircle2 size={15} className="text-emerald" /> {bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. SAFETY & COMPLIANCE (CONTENT.md §4)
          ========================================================================= */}
      <section className="about-compliance-section">
        <div className="cv-container-wide">
          <div className="compliance-banner">
            <ResponsiveImage
              name="about-compliance"
              alt=""
              sizes="(max-width: 1440px) 100vw, 1400px"
              className="compliance-banner-media"
              imgClassName="compliance-banner-img"
            />
            <div className="compliance-text-block">
              <span className="section-eyebrow light">SAFETY & COMPLIANCE</span>
              <h3>Safety and compliance on every route</h3>
              <p>
                Each route we run follows its export, import, security and hazardous-goods rules, using screened carriers and agents. Compliance documents are available on request.
              </p>
            </div>

            <div className="compliance-badges-grid">
              {regulatoryLine && (
                <div className="c-badge-item">
                  <ShieldCheck size={28} className="text-accent" />
                  <div>
                    <strong>{regulatoryLine}</strong>
                  </div>
                </div>
              )}
              {COMPLIANCE_BADGES.map((badge) => (
                <div key={badge.title} className="c-badge-item">
                  {badge.icon}
                  <div>
                    <strong>{badge.title}</strong>
                    <span>{badge.body}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WHAT WE RUN (timeline cards, undated until the owner supplies dates)
          ========================================================================= */}
      <section className="about-timeline-section">
        <div className="cv-container-wide">
          <div className="section-center-header">
            <span className="section-eyebrow">WHAT WE RUN</span>
            <h2>One operation for express, freight and secure cargo</h2>
            <div className="section-header-line" />
          </div>

          <div className="timeline-track-container">
            <div className="timeline-connector-bar" />

            <div className="timeline-cards-grid">
              {MILESTONES.map((m, i) => {
                const isLast = i === MILESTONES.length - 1;
                return (
                  <div key={m.title} className={`timeline-card ${isLast ? 'active' : ''}`}>
                    {m.year && <div className={`timeline-year-badge font-mono ${isLast ? 'active' : ''}`}>{m.year}</div>}
                    <div className={`timeline-icon-bubble ${m.tone}`}>{m.icon}</div>
                    <h3>{m.title}</h3>
                    <p>{m.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. STAT CARDS (approved stats only)
          ========================================================================= */}
      <section className="about-stats-section">
        <div className="cv-container-wide">
          <div className="about-stats-grid">
            {STATS.map((stat) => (
              <div key={stat.title} className="about-stat-card">
                <span className={`stat-value font-mono ${stat.value.length > 6 ? 'is-long' : ''}`}>{stat.value}</span>
                <strong className="stat-title">{stat.title}</strong>
                <p className="stat-subtitle">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. CTA (CONTENT.md §3.6)
          ========================================================================= */}
      <section className="about-bottom-cta">
        <div className="cv-container-wide">
          <div className="about-cta-card">
            <div className="about-cta-content">
              <h2>Put your cargo in motion with {COMPANY_SHORT}?</h2>
              <p>Ask for a rate, or talk your route through with our team.</p>
            </div>

            <div className="about-cta-action-row">
              <button
                type="button"
                className="btn-corp-primary"
                onClick={() => onNavigate('quote')}
              >
                <span>Get My Rate</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="btn-corp-ghost"
                onClick={() => onNavigate('contact')}
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
