// Help Centre knowledge base (docs/CONTENT.md §8.2). Used by the Help page and by the
// "Quick answers" block on the Contact page (§8.3).

import { TRACKING_ID_EXAMPLE, TRACKING_PREFIX } from '../config/brand';

export type HelpCategory = 'tracking' | 'booking' | 'customs' | 'documents';

export interface HelpArticle {
  id: string;
  category: HelpCategory;
  question: string;
  answer: string;
}

export const HELP_CATEGORIES: { id: HelpCategory; label: string }[] = [
  { id: 'tracking', label: 'Tracking' },
  { id: 'booking', label: 'Booking & collection' },
  { id: 'customs', label: 'Customs & international' },
  { id: 'documents', label: 'Documents & delivery' },
];

// Answers marked [confirm] in CONTENT §8.2 are shown as written, pending the owner (tracker Blocked).
export const HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'find-id',
    category: 'tracking',
    question: 'Where do I find my tracking ID?',
    answer: `Look at your booking confirmation, the head of your waybill or any piece label: 8 characters beginning with ${TRACKING_PREFIX} (e.g. ${TRACKING_ID_EXAMPLE}).`,
  },
  {
    id: 'not-updated',
    category: 'tracking',
    question: "Why hasn't my tracking updated?",
    answer: 'New entries appear when a scan is made. Long sea and air legs can go hours without one, while the estimated position keeps advancing.',
  },
  {
    id: 'multi-piece',
    category: 'tracking',
    question: 'How do multi-piece shipments work?',
    answer: 'The whole consignment uses one tracking ID, and labels are numbered -01, -02 onwards.',
  },
  {
    id: 'cut-off',
    category: 'booking',
    question: "What's the cut-off for same-day collection?",
    answer: 'Cut-off times vary by city and service; we confirm yours when you book.',
  },
  {
    id: 'packing',
    category: 'booking',
    question: 'How should I pack my shipment?',
    answer: 'Choose a sturdy box, pad each item and tape every seam. Ask about high-security packaging for valuables.',
  },
  {
    id: 'change-address',
    category: 'booking',
    question: 'Can I change the delivery address?',
    answer: 'You can, until it arrives at the destination gateway. Send us your tracking ID.',
  },
  {
    id: 'duties',
    category: 'customs',
    question: 'Who pays duties and taxes?',
    answer: "You decide at booking whether the sender pays (duties paid) or the recipient does (duties unpaid).",
  },
  {
    id: 'customs-documents',
    category: 'customs',
    question: 'What documents do I need?',
    answer: "A commercial invoice in most cases, plus permits or certificates for certain goods. We list what your route requires.",
  },
  {
    id: 'prohibited',
    category: 'customs',
    question: "What can't I ship?",
    answer: 'Each country bans or restricts different goods. Read the Shipping Terms or check with us first.',
  },
  {
    id: 'pod',
    category: 'documents',
    question: "Where's my proof of delivery?",
    answer: 'It appears on your tracking page on delivery, as a downloadable PDF.',
  },
  {
    id: 'damaged',
    category: 'documents',
    question: 'What if my shipment is damaged?',
    answer: "Send photos within 7 days of delivery and we open a claim and report back.",
  },
];

// Contact page "Quick answers" (§8.3: 3–4 items from §8.2).
export const CONTACT_QUICK_ANSWER_IDS = ['find-id', 'change-address', 'duties', 'damaged'];
