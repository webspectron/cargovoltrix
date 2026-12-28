import React, { useState } from 'react';
import {
  Package,
  Truck,
  MapPin,
  Clock,
  Globe,
  Warehouse,
  ShieldCheck,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Activity,
  Zap,
  Lock,
  FileText,
  FileCheck,
  Shield,
  Users,
  Car,
  ChevronDown,
  ChevronUp,
  Plane,
  Ship,
  ScanBarcode
} from 'lucide-react';
import { Barcode } from '../components/Barcode';
import { HomeNetworkMap } from '../components/HomeNetworkMap';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { HeroSlider } from '../components/HeroSlider';
import { SiteImageName } from '../data/siteImages';
import { GATEWAYS, getGateway, getLanePartners, formatGatewayTime } from '../data/gateways';
import { useNow } from '../utils/useNow';
import { COMPANY, COMPANY_SHORT, TRACKING_ID_EXAMPLE } from '../config/brand';
import { api } from '../services/api';
import './HomePage.css';

interface HomePageProps {
  onTrack: (trackingNumber: string) => void;
  onNavigate: (page: string) => void;
}

type IndustryTab = 'auto' | 'medical' | 'ecommerce' | 'tech';

// Copy: docs/CONTENT.md §2. Alt text: CONTENT.md §12.
const SERVICES: { title: string; body: string; cta: string; image: SiteImageName; alt: string }[] = [
  {
    title: 'Veltrix Express',
    body: 'Urgent parcels and papers go straight to the quickest route, door to door, with customs cleared ahead of arrival where the lane allows.',
    cta: 'See Express',
    image: 'service-priority-express',
    alt: 'A courier stacking boxes beside a delivery van'
  },
  {
    title: 'Global Freight Forwarding',
    body: 'Full or shared containers, air cargo and trucking on set departure days, so repeat volumes arrive when you planned for them.',
    cta: 'See Freight',
    image: 'service-freight-linehaul',
    alt: 'A container ship being loaded by cranes, seen from above'
  },
  {
    title: 'Vehicle Logistics',
    body: 'From a single motorcycle to a whole fleet, shipped by RoRo, container or covered transporter with the export paperwork done for you.',
    cta: 'See Vehicle Logistics',
    image: 'service-vehicle-transport',
    alt: 'A car transporter trailer loaded with cars beside a road'
  },
  {
    title: 'High-Security Cargo',
    body: 'Numbered seals and named hand-offs protect valuables, confidential files, medicines and premium electronics from door to door.',
    cta: 'See High-Security',
    image: 'service-secure-vault',
    alt: 'A padlocked latch on a yellow cargo door'
  }
];

const INDUSTRIES: { id: IndustryTab; icon: React.ReactNode; title: string; body: string; bullets: string[]; image: SiteImageName; alt: string }[] = [
  {
    id: 'auto',
    icon: <Car size={16} />,
    title: 'Automotive & Vehicles',
    body: 'Keep assembly lines fed and showrooms stocked, from a single component to finished cars.',
    bullets: ['Line-side parts express', 'Vehicle export & import documentation', 'Enclosed and container shipping'],
    image: 'industry-automotive',
    alt: 'Rows of new vehicles waiting for shipment at a port terminal'
  },
  {
    id: 'medical',
    icon: <ShieldCheck size={16} />,
    title: 'Healthcare & Life Sciences',
    body: 'Traceable, carefully handled movement for devices, medicines and laboratory samples.',
    bullets: ['Temperature-sensitive handling (on request)', 'Sealed chain of custody', 'Priority customs lodgement'],
    image: 'industry-healthcare',
    alt: 'A courier holding a box labelled for medical delivery'
  },
  {
    id: 'ecommerce',
    icon: <Package size={16} />,
    title: 'E-Commerce & Retail',
    body: 'International orders, restocking runs and returns for online sellers and retailers.',
    bullets: ['Multi-piece shipments under one ID', 'Scheduled consolidations', 'Simple returns with linked tracking'],
    image: 'industry-ecommerce',
    alt: 'Couriers loading parcel boxes into a delivery van'
  },
  {
    id: 'tech',
    icon: <Zap size={16} />,
    title: 'Technology & Electronics',
    body: 'Servers, boards and devices carried under tight security, with insurance available when you ask.',
    bullets: ['Secure vault option', 'Anti-static, protected packing guidance', 'Signature-only release'],
    image: 'industry-technology',
    alt: 'A warehouse worker handling a parcel marked fragile'
  }
];

const STEPS: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: 'Plan the Route',
    body: `Book online or with our team and receive an 8-character ${COMPANY_SHORT} tracking ID plus a barcode label for each piece.`,
    icon: <FileText size={22} className="text-accent" />
  },
  {
    title: 'Pick Up & Check',
    body: 'Your cargo is collected, weighed and scanned at the first gateway while we assemble the export paperwork.',
    icon: <Warehouse size={22} className="text-accent" />
  },
  {
    title: 'In Motion',
    body: 'Sea, air or road, whichever suits the deadline and the budget, with every transfer and customs step logged.',
    icon: <Globe size={22} className="text-accent" />
  },
  {
    title: 'Signed For',
    body: 'The last mile ends with a signature, and the digital proof of delivery reaches you straight away.',
    icon: <ShieldCheck size={22} className="text-accent" />
  }
];

const TRUST_TILES: { title: string; body: string; icon: React.ReactNode }[] = [
  { title: 'Count In, Count Out', body: 'Pieces are counted and sealed at pickup, then checked and signed for at delivery.', icon: <ShieldCheck size={22} className="text-accent" /> },
  { title: 'Dates We Stand By', body: 'We agree the window up front and tell you early if it shifts.', icon: <Clock size={22} className="text-accent" /> },
  { title: 'Checked Partners', body: 'Drivers, agents and handlers are screened before they touch your cargo.', icon: <Users size={22} className="text-accent" /> },
  { title: 'Discreet Tracking', body: 'Names and addresses are hidden on the public tracking page.', icon: <Lock size={22} className="text-accent" /> },
  { title: 'By the Rulebook', body: 'Customs, export and hazardous-goods regulations are followed on every route.', icon: <Shield size={22} className="text-accent" /> },
  { title: 'Paperwork Online', body: 'Download waybills, invoices and delivery proof whenever you need them.', icon: <FileText size={22} className="text-accent" /> },
  { title: 'A Barcode per Box', body: 'Each carton gets its own label, all tied to one tracking ID.', icon: <ScanBarcode size={22} className="text-accent" /> },
  { title: 'Help Around the Clock', body: 'Reach a person at any hour, from any time zone.', icon: <Headphones size={22} className="text-accent" /> }
];

// CONTENT.md §2.10 Option A: stands in for testimonials until real, permitted ones exist.
const COMMITMENTS: { quote: string; body: string }[] = [
  { quote: 'Your cargo stays in view.', body: 'Every shipment gets live milestones.' },
  { quote: 'Your questions get a human.', body: 'Someone who knows the consignment, in any time zone.' },
  { quote: 'Changes reach you early.', body: 'When plans shift, we call before you need to.' }
];

// CONTENT.md §2.11: replaces the client-logo strip. Real partner logos only with written permission.
const MODES: { label: string; icon: React.ReactNode }[] = [
  { label: 'Air Freight', icon: <Plane size={20} className="text-accent" /> },
  { label: 'Ocean Freight', icon: <Ship size={20} className="text-accent" /> },
  { label: 'Road Freight', icon: <Truck size={20} className="text-accent" /> },
  { label: 'Express Courier', icon: <Package size={20} className="text-accent" /> },
  { label: 'Customs Brokerage', icon: <FileCheck size={20} className="text-accent" /> },
  { label: 'Secure Transport', icon: <Lock size={20} className="text-accent" /> }
];

const FAQS = [
  {
    q: 'Can I track without signing up?',
    a: `No. Enter your 8-character tracking ID (for example ${TRACKING_ID_EXAMPLE}) on the Track page to see the status and milestones immediately. Personal details stay hidden.`
  },
  {
    q: 'Where does the live position come from?',
    a: 'Each hand-off is scanned, from pickup through customs to delivery. Between those scans the map shows an estimated position along the route.'
  },
  {
    q: 'What if my shipment has several boxes?',
    a: `Yes. They travel under one tracking ID, and every box has its own label (for example ${TRACKING_ID_EXAMPLE}-01, -02), so you can follow each one.`
  },
  {
    q: 'Who deals with customs?',
    a: 'We do. We build the export and import documents with you and handle clearance, billing duties and taxes the way you agreed at booking.'
  },
  {
    q: 'Can I download my paperwork?',
    a: 'Yes. Waybill, invoice and signed delivery proof are all on your tracking page.'
  }
];

export const HomePage: React.FC<HomePageProps> = ({ onTrack, onNavigate }) => {
  const [trackId, setTrackId] = useState('');

  // Industry Solutions Interactive Tab State
  const [industryTab, setIndustryTab] = useState<IndustryTab>('auto');
  const activeIndustry = INDUSTRIES.find((ind) => ind.id === industryTab) ?? INDUSTRIES[0];

  // Callback Form State
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbTime, setCbTime] = useState('');
  const [cbReference, setCbReference] = useState<string | null>(null);
  const [cbSubmitting, setCbSubmitting] = useState(false);
  const [cbError, setCbError] = useState<string | null>(null);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Global network map: selected gateway
  const [activeGatewayCode, setActiveGatewayCode] = useState(GATEWAYS[0].code);
  const activeGateway = getGateway(activeGatewayCode) ?? GATEWAYS[0];
  const now = useNow();
  const activeGatewayTime = formatGatewayTime(activeGateway.timeZone, now);
  const activeGatewayLanes = getLanePartners(activeGateway.code).map((code) => getGateway(code)?.city ?? code);

  // Stored as a message in the admin inbox; the server issues the CV-TKT reference.
  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim() || cbSubmitting) return;
    setCbSubmitting(true);
    setCbError(null);
    try {
      const saved = await api.submitContactMessage({
        name: cbName.trim(),
        email: '',
        phone: cbPhone.trim(),
        subject: 'Callback request',
        priority: 'urgent',
        message: cbTime.trim()
          ? `Callback requested from the Home page. Preferred time: ${cbTime.trim()}`
          : 'Callback requested from the Home page. No preferred time given.'
      });
      setCbReference(saved.id);
      setCbName('');
      setCbPhone('');
      setCbTime('');
    } catch (err) {
      setCbError(err instanceof Error && err.message ? err.message : 'We couldn’t send your request. Please try again.');
    } finally {
      setCbSubmitting(false);
    }
  };

  return (
    <div className="cv-homepage-container">
      {/* =========================================================================
          1. HERO (CONTENT.md §2.1)
          ========================================================================= */}
      <HeroSlider onNavigate={onNavigate}>
        <form
          className="hero-track"
          onSubmit={(e) => {
            e.preventDefault();
            const id = trackId.trim();
            if (id) onTrack(id);
          }}
        >
          <label htmlFor="hero-track-id">Already shipped? Follow it here</label>
          <input
            id="hero-track-id"
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
            placeholder={`Tracking ID, e.g. ${TRACKING_ID_EXAMPLE}`}
            autoComplete="off"
            required
          />
          <button type="submit" className="btn-corp-primary">
            <span>Track</span>
            <ArrowRight size={16} />
          </button>
        </form>
      </HeroSlider>

      {/* =========================================================================
          11. SEA · SKY · ROAD AND BEYOND (CONTENT.md §2.11)
          ========================================================================= */}
      <section className="corp-partners-strip">
        <div className="cv-container-wide">
          <div className="partners-label">SEA · SKY · ROAD AND BEYOND</div>
          <div className="modes-ticker">
            {[false, true].map((copy) => (
              <ul key={String(copy)} className="modes-row" aria-hidden={copy || undefined}>
                {MODES.map((mode) => (
                  <li key={mode.label} className="mode-card">
                    {mode.icon}
                    <span>{mode.label}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. SERVICES (CONTENT.md §2.5)
          ========================================================================= */}
      <section className="corp-services-section">
        <div className="cv-container-wide">
          <div className="section-center-header light">
            <span className="section-eyebrow text-accent">OUR SERVICES</span>
            <h2>Four ways we carry your cargo</h2>
            <div className="section-header-line accent" />
          </div>

          <div className="services-showcase-grid">
            {SERVICES.map((service, i) => (
              <div key={service.title} className="service-card">
                <ResponsiveImage
                  name={service.image}
                  alt={service.alt}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="service-card-media"
                  imgClassName="service-card-img"
                />
                <div className="service-card-overlay" />
                <div className="service-card-content">
                  <span className="service-num font-mono">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <button
                    type="button"
                    className="btn-service-arrow"
                    onClick={() => onNavigate('services')}
                  >
                    <span>{service.cta}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. HOW IT WORKS (CONTENT.md §2.3)
          ========================================================================= */}
      <section className="corp-how-it-works-section">
        <div className="cv-container-wide">
          <div className="section-center-header">
            <span className="section-eyebrow">HOW IT WORKS</span>
            <h2>From your door to theirs</h2>
            <p className="section-desc-sub">
              Four checkpoints on one route, each one recorded under your tracking ID.
            </p>
            <div className="section-header-line" />
          </div>

          <div className="kinetic-pipeline-container">
            <div className="pipeline-laser-beam"><span className="pipeline-laser-track" aria-hidden="true" /></div>
            <div className="pipeline-nodes-row">
              {STEPS.map((step, i) => {
                const num = String(i + 1).padStart(2, '0');
                return (
                  <div key={step.title} className="pipeline-step-node">
                    <div className="pipeline-connector-top">
                      <div className="node-ring font-mono">
                        <span className="node-num">{num}</span>
                        <div className="node-ring-pulse" />
                      </div>
                      <div className="node-icon-bubble">{step.icon}</div>
                    </div>
                    <div className="node-body">
                      <span className="node-eyebrow font-mono">STEP {num}</span>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA strip: CONTENT.md §3.6 */}
          <div className="how-it-works-action-strip">
            <div className="flex items-center gap-3">
              <Sparkles size={20} className="text-accent" />
              <span>Have cargo waiting? Ask for a rate, or talk your route through with our team.</span>
            </div>
            <div className="flex gap-3">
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
                className="btn-corp-ghost-dark"
                onClick={() => onNavigate('contact')}
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. WHY SHIPPERS CHOOSE US (CONTENT.md §2.2)
          ========================================================================= */}
      <section className="corp-why-choose-section">
        <div className="cv-container-wide">
          <div className="section-center-header">
            <span className="section-eyebrow">THE VELTRIX DIFFERENCE</span>
            <h2>Built to keep your cargo moving</h2>
            <p className="section-desc-sub">
              Distance is the easy part. Keeping every consignment visible and on course is where we put our effort.
            </p>
            <div className="section-header-line" />
          </div>

          <div className="why-choose-grid">
            {/* Card 1 */}
            <div className="why-card">
              <div className="why-icon-bubble">
                <Zap size={24} />
              </div>
              <h3>Urgent Means Now</h3>
              <p>
                Book in minutes and we collect, clear and deliver your urgent parcel inside the window we agreed with you.
              </p>
              <button
                type="button"
                className="btn-why-readmore"
                onClick={() => onNavigate('services')}
              >
                <span>Read more</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 2 */}
            <div className="why-card">
              <div className="why-icon-bubble">
                <Truck size={24} />
              </div>
              <h3>Freight With a Timetable</h3>
              <p>
                We line up sea, air and road legs under a single booking, whether you share the space or take all of it.
              </p>
              <button
                type="button"
                className="btn-why-readmore"
                onClick={() => onNavigate('services')}
              >
                <span>Read more</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 3 */}
            <div className="why-card">
              <div className="why-icon-bubble">
                <Activity size={24} />
              </div>
              <h3>Nothing Out of Sight</h3>
              <p>
                Scans, departures and customs releases land on your tracking page as they happen, so you never have to ask around.
              </p>
              <button
                type="button"
                className="btn-why-readmore"
                onClick={() => onNavigate('track')}
              >
                <span>Read more</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. INDUSTRIES (CONTENT.md §2.6)
          ========================================================================= */}
      <section className="corp-industry-section">
        <div className="cv-container-wide">
          <div className="section-center-header">
            <span className="section-eyebrow">INDUSTRIES</span>
            <h2>Know-how for the goods you ship</h2>
            <div className="section-header-line" />
          </div>

          <div className="industry-tabs-bar">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                className={`ind-tab-btn ${industryTab === ind.id ? 'active' : ''}`}
                onClick={() => setIndustryTab(ind.id)}
              >
                {ind.icon}
                <span>{ind.title}</span>
              </button>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className="industry-content-card animate-fade-in">
            <div key={activeIndustry.id} className="industry-tab-grid">
              <div className="ind-text-col">
                <h3>{activeIndustry.title}</h3>
                <p>{activeIndustry.body}</p>
                <ul className="ind-feature-list">
                  {activeIndustry.bullets.map((bullet) => (
                    <li key={bullet}><CheckCircle2 size={16} className="text-emerald" /> {bullet}</li>
                  ))}
                </ul>
                <button className="btn-corp-primary mt-4" onClick={() => onNavigate('quote')}>
                  Price My Shipment
                </button>
              </div>
              <div className="ind-img-col">
                <ResponsiveImage
                  name={activeIndustry.image}
                  alt={activeIndustry.alt}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  imgClassName="ind-showcase-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. GLOBAL NETWORK MAP (CONTENT.md §2.7)
          ========================================================================= */}
      <section className="corp-hubs-map-section">
        <div className="cv-container-wide">
          <div className="hubs-map-header">
            <div>
              <span className="section-eyebrow text-accent">GLOBAL NETWORK</span>
              <h2>Gateways on the routes that matter</h2>
            </div>
            <div className="hubs-selector-pills" role="group" aria-label="Select a gateway">
              {GATEWAYS.map((gw) => (
                <button
                  key={gw.code}
                  type="button"
                  className={`hub-pill-btn ${activeGatewayCode === gw.code ? 'active' : ''}`}
                  onClick={() => setActiveGatewayCode(gw.code)}
                  aria-pressed={activeGatewayCode === gw.code}
                  title={`${gw.city}, ${gw.country}`}
                >
                  <MapPin size={13} />
                  <span>{gw.code}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hubs-preview-grid">
            <div className="hub-info-card">
              <div className="hub-status-strip">
                <span className="hub-dot-pulse" />
                <strong>{activeGateway.city}, {activeGateway.country} ({activeGateway.code})</strong>
              </div>

              <div className="hub-metrics-grid-2x2">
                <div className="hm-box">
                  <small>MODES</small>
                  <strong>{activeGateway.modes.join(' · ')}</strong>
                </div>
                <div className="hm-box">
                  <small>LOCAL TIME</small>
                  <strong>{activeGatewayTime.time}{activeGatewayTime.offset && <span className="hm-offset"> {activeGatewayTime.offset}</span>}</strong>
                </div>
                {activeGatewayLanes.length > 0 && (
                  <div className="hm-box hm-box-wide">
                    <small>DIRECT TRADE LANES</small>
                    <strong>{activeGatewayLanes.join(' · ')}</strong>
                  </div>
                )}
              </div>

              <p className="hub-description-text">
                Choose a gateway to see its modes, local time and direct lanes across Europe, the Middle East, Asia, the Americas and Oceania.
              </p>

              <div className="network-side-stats">
                <div><strong>5</strong><small>Continents served</small></div>
                <div><strong>Air · Ocean · Road</strong><small>Modes connected</small></div>
                <div><strong>24/7</strong><small>Operations desk</small></div>
              </div>

              <button
                type="button"
                className="btn-why-readmore"
                onClick={() => onNavigate('locations')}
              >
                <span>View our network</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Interactive Leaflet Gateway Map */}
            <HomeNetworkMap activeCode={activeGatewayCode} onSelectGateway={setActiveGatewayCode} />
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. BARCODE SPOTLIGHT (CONTENT.md §2.9)
          ========================================================================= */}
      <section className="corp-barcode-spotlight-section">
        <div className="cv-container-wide barcode-spotlight-grid">
          <div className="barcode-text-col">
            <span className="section-eyebrow text-accent">SCAN BY SCAN</span>
            <h2>The label is the thread through the whole journey.</h2>
            <p>
              {COMPANY_SHORT} prints a Code 128 barcode for every piece. Scan it at pickup, gateway, customs or doorstep and your tracking page moves with it.
            </p>
            <div className="barcode-specs-row">
              <div className="b-spec">
                <strong>8-character</strong>
                <small>Tracking ID</small>
              </div>
              <div className="b-spec">
                <strong>Every piece</strong>
                <small>Individually scanned</small>
              </div>
              <div className="b-spec">
                <strong>Live</strong>
                <small>Milestone updates</small>
              </div>
            </div>
          </div>

          <div className="barcode-visual-col">
            <div className="thermal-label-card">
              <div className="thermal-perforation-top" />
              <div className="thermal-header-strip">
                <div>
                  <strong className="thermal-brand font-mono">{COMPANY.toUpperCase()}</strong>
                </div>
                <img src="/brand/mark.png" alt="" className="thermal-mark" width={40} height={40} loading="lazy" />
              </div>

              <div className="thermal-body-grid font-mono">
                <div className="th-cell">
                  <small>ORIGIN</small>
                  <strong>SIN (SINGAPORE)</strong>
                </div>
                <div className="th-cell">
                  <small>DESTINATION</small>
                  <strong>LHR (LONDON)</strong>
                </div>
                <div className="th-cell">
                  <small>WEIGHT</small>
                  <strong>20.4 KG</strong>
                </div>
                <div className="th-cell">
                  <small>SERVICE</small>
                  <strong>VELTRIX EXPRESS</strong>
                </div>
              </div>

              <div className="bc-canvas-wrap-thermal">
                <div className="laser-sweep-line" />
                <Barcode value={TRACKING_ID_EXAMPLE} width={2.2} height={68} />
              </div>

              <div className="thermal-footer font-mono">
                <span>TRACKING ID: {TRACKING_ID_EXAMPLE}</span>
                <span>PIECE 01/01</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. ABOUT STRIP (CONTENT.md §2.4)
          ========================================================================= */}
      <section className="corp-about-section">
        <div className="cv-container-wide corp-about-grid">
          {/* Left Stacked Image Stage */}
          <div className="about-image-stage">
            <div className="about-main-img-wrapper">
              <ResponsiveImage
                name="about-operations"
                alt="A warehouse worker scanning stock while holding a tablet"
                sizes="(max-width: 1024px) 100vw, 45vw"
                imgClassName="about-main-img"
              />
            </div>

            {/* Floating Secondary Thumbnail */}
            <div className="about-thumb-overlap">
              <ResponsiveImage
                name="about-team"
                alt="A warehouse coordinator checking a tablet"
                sizes="72px"
                imgClassName="about-thumb-img"
              />
              <div className="about-thumb-caption">
                <strong>A Team That Answers</strong>
                <small>One contact stays with your cargo</small>
              </div>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="about-text-content">
            <span className="section-eyebrow">WHO WE ARE</span>
            <h2>A world of routes, run like one well-planned journey.</h2>
            <p className="about-lead">
              {COMPANY} brings express, freight, vehicle and high-security transport together. The team that books your cargo stays with it until it is signed for, so you have one place to ask and one answer.
            </p>

            {/* "Years moving cargo" stays hidden until the owner confirms the founding year;
                "Continents served" (CONTENT §2.7) fills the third tile. */}
            <div className="about-stats-strip">
              <div className="about-stat-item">
                <strong className="font-mono text-accent">24/7</strong>
                <span>Global operations desk</span>
              </div>
              <div className="about-stat-item">
                <strong className="font-mono text-accent">1</strong>
                <span>Tracking ID from start to finish</span>
              </div>
              <div className="about-stat-item">
                <strong className="font-mono text-accent">5</strong>
                <span>Continents served</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-corp-primary"
              onClick={() => onNavigate('about')}
            >
              <span>Meet {COMPANY_SHORT}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          10. OUR PROMISES (CONTENT.md §2.10, Option A)
          ========================================================================= */}
      <section className="corp-testimonial-section">
        <div className="cv-container-wide">
          <div className="section-center-header">
            <span className="section-eyebrow">OUR PROMISES</span>
            <h2>Three things we will always do</h2>
            <div className="section-header-line" />
          </div>

          <div className="commitments-grid">
            {COMMITMENTS.map((item) => (
              <div key={item.quote} className="testimonial-card-frame commitment-card">
                <div className="quote-mark-icon" aria-hidden="true">“</div>
                <p className="testimonial-quote-text">“{item.quote}”</p>
                <p className="commitment-body">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. TRUST MATRIX (CONTENT.md §2.8)
          ========================================================================= */}
      <section className="corp-trust-matrix-section">
        <div className="cv-container-wide">
          <div className="section-center-header">
            <span className="section-eyebrow">CARGO CARE</span>
            <h2>How we look after your goods</h2>
            <div className="section-header-line" />
          </div>

          <div className="trust-matrix-grid">
            {TRUST_TILES.map((tile) => (
              <div key={tile.title} className="trust-pillar-card">
                <div className="trust-pillar-icon">{tile.icon}</div>
                <div>
                  <h3>{tile.title}</h3>
                  <p>{tile.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          13. FAQ (CONTENT.md §2.13)
          ========================================================================= */}
      <section className="corp-faq-section">
        <div className="cv-container">
          <div className="section-center-header">
            <span className="section-eyebrow">GOOD TO KNOW</span>
            <h2>Questions we hear often</h2>
            <div className="section-header-line" />
          </div>

          <div className="faq-accordion-list">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className={`faq-item-card ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question-toggle"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={18} className="text-accent" /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && (
                    <div className="faq-answer-pane animate-fade-in">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          12. CALLBACK BANNER (CONTENT.md §2.12)
          ========================================================================= */}
      <section className="corp-callback-banner">
        <ResponsiveImage
          name="callback-banner"
          alt=""
          sizes="100vw"
          className="callback-banner-media"
          imgClassName="callback-banner-img"
        />
        <div className="callback-banner-overlay" />
        <div className="cv-container callback-inner">
          <div className="callback-text-block">
            <h3>Time-critical pickup or unusual cargo?</h3>
            <p>Leave a number and our team calls you back, usually within 30 minutes in business hours.</p>
          </div>

          {cbReference ? (
            <div className="callback-success-alert animate-fade-in" role="status">
              <CheckCircle2 size={24} className="text-emerald" />
              <div>
                <strong>Request received!</strong>
                <p>A coordinator will call you shortly. Your reference is <span className="font-mono">{cbReference}</span>.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCallbackSubmit} className="callback-form-row">
              <input
                type="text"
                placeholder="Name"
                aria-label="Name"
                value={cbName}
                onChange={(e) => setCbName(e.target.value)}
                className="cb-input"
                required
              />

              <input
                type="tel"
                placeholder="Phone (with country code)"
                aria-label="Phone (with country code)"
                value={cbPhone}
                onChange={(e) => setCbPhone(e.target.value)}
                className="cb-input"
                required
              />

              <input
                type="text"
                placeholder="Preferred time"
                aria-label="Preferred time"
                value={cbTime}
                onChange={(e) => setCbTime(e.target.value)}
                className="cb-input"
              />

              <button type="submit" className="btn-callback-submit" disabled={cbSubmitting}>
                <span>{cbSubmitting ? 'Sending…' : 'Call Me Back'}</span>
                <ArrowRight size={16} />
              </button>
            </form>
          )}
          {cbError && !cbReference && (
            <p className="callback-error" role="alert">{cbError}</p>
          )}
        </div>
      </section>

    </div>
  );
};
