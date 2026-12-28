import React from 'react';
import { Home, PackageSearch } from 'lucide-react';
import './NotFoundPage.css';

interface NotFoundPageProps {
  onNavigate: (page: string, param?: string) => void;
}

// Any address the site doesn't have (CONTENT §1.1a). The server answers these with status 404.
export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => (
  <div className="cv-page-notfound">
    <section className="cv-container cv-notfound-inner">
      <p className="cv-notfound-eyebrow">Error 404</p>
      <h1>Off the map</h1>
      <p className="cv-notfound-sub">
        This route leads nowhere. Check the address, or pick up the trail from one of these links.
      </p>
      <div className="cv-notfound-actions">
        <button type="button" className="cv-btn-primary" onClick={() => onNavigate('home')}>
          <Home size={18} aria-hidden="true" /> Back to Home
        </button>
        <button type="button" className="cv-btn-secondary" onClick={() => onNavigate('track')}>
          <PackageSearch size={18} aria-hidden="true" /> Track My Cargo
        </button>
      </div>
      <p className="cv-notfound-help">
        Need help?{' '}
        <button type="button" className="cv-notfound-link" onClick={() => onNavigate('contact')}>
          Contact us
        </button>
      </p>
    </section>
  </div>
);
