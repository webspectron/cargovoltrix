import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TrackingEvent } from '../types/shipment';
import { historyDate, historyTime } from '../shared/trackingStages';

const PREVIEW_ROWS = 4;

/** Every recorded scan as a table, newest first (CONTENT §6.9). */
export const TrackingHistory: React.FC<{ events: TrackingEvent[] }> = ({ events }) => {
  const [showAll, setShowAll] = useState(false);
  const rows = showAll ? events : events.slice(0, PREVIEW_ROWS);

  return (
    <section id="shipment-history-section" className="ngf-tr-history" aria-labelledby="track-history-title">
      <h2 id="track-history-title">Item tracking history</h2>
      {events.length === 0 ? (
        <p className="ngf-tr-history-note">No scans recorded yet.</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
                <th scope="col">Location</th>
                <th scope="col">Tracking event</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((evt, idx) => (
                <tr key={evt.id || idx}>
                  <td>{historyDate(evt.displayDate)}</td>
                  <td>{historyTime(evt.displayTime)}</td>
                  <td>{[evt.city, evt.state].filter(Boolean).join(', ') || '—'}</td>
                  <td>
                    {evt.title}
                    {evt.description && evt.description !== evt.title && (
                      <span className="ngf-tr-history-message">{evt.description}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="ngf-tr-history-foot">
            <span className="ngf-tr-history-note">Times are local to each location.</span>
            {events.length > PREVIEW_ROWS && (
              <button type="button" className="ngf-tr-link" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
                <span>{showAll ? 'Show less' : 'Show more'}</span>
                <ChevronDown size={16} aria-hidden="true" style={{ transform: showAll ? 'rotate(180deg)' : undefined }} />
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
};
