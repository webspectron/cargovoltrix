import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/fonts';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { COMPANY } from './config/brand';
import { loadLiveChat } from './services/liveChat';
// Last, so the brand layer wins over page styles.
import './styles/veltrix.css';
import './styles/veltrix-pages.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary label={COMPANY}>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

loadLiveChat();
