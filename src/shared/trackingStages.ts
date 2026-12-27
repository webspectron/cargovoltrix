// The vertical progress timeline on the public Track Result page (CONTENT §6.9): files a
// shipment's recorded scans under five delivery stages. Stages not yet reached stay empty;
// nothing here invents a scan.
import { canonicalStatus } from './shipmentStatus.js';

export type TrackingStageId = 'booked' | 'accepted' | 'transit' | 'preparing' | 'out' | 'delivered';

export const TRACKING_STAGE_LABELS: Record<TrackingStageId, string> = {
  booked: 'Booked',
  accepted: 'Accepted',
  transit: 'In transit',
  preparing: 'Preparing for delivery',
  out: 'Out for delivery',
  delivered: 'Delivered',
};

const ORDER: readonly TrackingStageId[] = ['booked', 'accepted', 'transit', 'preparing', 'out', 'delivered'];

// Hold, delay, return and cancellation have no stage of their own: they happen at whatever
// stage the shipment had reached.
const STAGE_BY_STATUS: Record<string, TrackingStageId> = {
  BOOKED: 'booked',
  RECEIVED: 'accepted',
  PROCESSING: 'accepted',
  DEPARTED_FACILITY: 'transit',
  IN_TRANSIT: 'transit',
  DESTINATION_PROCESSING: 'preparing',
  CUSTOMS_CLEARANCE: 'preparing',
  OUT_FOR_DELIVERY: 'out',
  DELIVERED: 'delivered',
};

export function stageForStatus(status: unknown): TrackingStageId | undefined {
  return STAGE_BY_STATUS[canonicalStatus(status)];
}

export interface StageEvent {
  status?: string;
  timestamp?: string;
  occurredAt?: string;
}

export interface TrackingStage<E> {
  id: TrackingStageId;
  label: string;
  state: 'done' | 'current' | 'upcoming';
  /** Newest first. */
  events: E[];
}

// Oldest first. Older rows without a parseable time keep the order the server sent them in.
function chronological<E extends StageEvent>(events: readonly E[]): E[] {
  const timed = events.map((event) => ({ event, at: Date.parse(event.occurredAt || event.timestamp || '') }));
  if (timed.some((t) => Number.isNaN(t.at))) return [...events];
  return timed.sort((a, b) => a.at - b.at).map((t) => t.event);
}

/**
 * Stages from "Delivered" down to the start, the order the page draws them in.
 * "Booked" is listed only while the shipment has not been accepted yet; afterwards the
 * booking scans sit under "Accepted".
 */
export function buildTrackingStages<E extends StageEvent>(status: unknown, events: readonly E[]): TrackingStage<E>[] {
  const scans: { event: E; stage: TrackingStageId }[] = [];
  let reached: TrackingStageId = 'booked';
  for (const event of chronological(events)) {
    reached = stageForStatus(event.status) ?? reached;
    scans.push({ event, stage: reached });
  }

  const current = stageForStatus(status) ?? (reached === 'booked' && scans.length === 0 ? 'booked' : reached);
  const currentIndex = ORDER.indexOf(current);
  const first: TrackingStageId = current === 'booked' ? 'booked' : 'accepted';

  return ORDER.slice(ORDER.indexOf(first))
    .map((id) => {
      const index = ORDER.indexOf(id);
      const own = scans
        .filter(({ stage }) => {
          // A scan from a later stage than the current one (status moved back by staff) is
          // still shown, under the current stage.
          const shown = ORDER[Math.max(Math.min(ORDER.indexOf(stage), currentIndex), ORDER.indexOf(first))];
          return shown === id;
        })
        .map(({ event }) => event)
        .reverse();
      return {
        id,
        label: TRACKING_STAGE_LABELS[id],
        state: index < currentIndex ? 'done' as const : index === currentIndex ? 'current' as const : 'upcoming' as const,
        events: own,
      };
    })
    .reverse();
}

/** Every scan, newest first, for the history table. */
export function newestFirst<E extends StageEvent>(events: readonly E[]): E[] {
  return chronological(events).reverse();
}

/** "Dec 27, 2026" -> "27 Dec 2026"; anything else is shown as stored. */
export function historyDate(text: string | undefined): string {
  const match = /^([A-Z][a-z]{2})[a-z]* (\d{1,2}), (\d{4})$/.exec((text ?? '').trim());
  return match ? `${match[2]} ${match[1]} ${match[3]}` : text || '—';
}

/** "1:26 PM UTC+1" -> "13:26" (the zone is the location's own); anything else as stored. */
export function historyTime(text: string | undefined): string {
  const match = /^(\d{1,2}):(\d{2})\s*([AP])M\b/i.exec((text ?? '').trim());
  if (!match) return text || '—';
  const hour = (Number(match[1]) % 12) + (match[3].toUpperCase() === 'P' ? 12 : 0);
  return `${String(hour).padStart(2, '0')}:${match[2]}`;
}
