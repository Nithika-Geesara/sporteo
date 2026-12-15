import type { RagMessage } from '../types';

interface KnowledgeDoc {
  id: string;
  title: string;
  keywords: string[];
  answer: string;
}

/**
 * Local grounded knowledge documents mirroring Admin-ingested S3 Vectors docs.
 * When Amplify Gen 2 backend is deployed, `askSportsAssistant` calls the
 * `m4-rag-assistant` Lambda over AppSync; otherwise it answers strictly from
 * these curated docs and declines out-of-scope questions cleanly.
 */
const ADMIN_KNOWLEDGE_BASE: KnowledgeDoc[] = [
  {
    id: 'doc-nic-rules',
    title: 'Sporteo Verification & NIC Policy (M1)',
    keywords: ['nic', 'verify', 'verification', 'club', 'roster', 'approved', 'admin'],
    answer:
      'To join a sports club roster or unlock restricted actions, upload your Sri Lankan NIC (9 digits + V/X or 12 digits) under My Profile & Verification. System Admins review uploads via expiring S3 presigned URLs (<= 15 min) and approve or reject with a reason.',
  },
  {
    id: 'doc-coaching-courses',
    title: 'Age-Bracket Courses & 1-on-1 Coaching (M2)',
    keywords: ['course', 'age', '8-12', '13-19', '20+', 'coach', 'book', 'session', 'reschedule', 'swing', 'balling', 'batting', 'cricket'],
    answer:
      'Coaches offer recurring 1-on-1 sessions and age-categorized group courses (8-12, 13-19, 20+). Seat reservations check your date of birth and enforce atomic capacity locking. You can filter coaches by Sport, Skill, and sub-skill (e.g. Cricket -> Balling -> In-Swing).',
  },
  {
    id: 'doc-venues',
    title: 'Venue Bookings & Double-Booking Guard (M3)',
    keywords: ['venue', 'court', 'ground', 'maintenance', 'closure', 'double', 'slot', 'match'],
    answer:
      'Venues and courts use an atomic DynamoDB conditional lock (courtId#timeslot) so two players cannot double-book the same slot. Maintenance blackout dates automatically flag affected sessions for rescheduling.',
  },
  {
    id: 'doc-payments-refunds',
    title: 'Payments, 10% Split & Cancellation Refunds (M5)',
    keywords: ['pay', 'payment', 'payhere', 'stripe', 'refund', 'cancel', 'commission', 'loyalty', 'discount', 'fee', 'lkr'],
    answer:
      'Sporteo processes sandbox checkouts via PayHere / Stripe with idempotent webhook verification. Every completed booking records a 10% platform commission and 90% coach/venue net payout. Loyalty discounts apply based on booking volume, and cancellations follow tiered refund rules.',
  },
  {
    id: 'doc-saved-ranking',
    title: 'Explainable Coach Ranking & Shortlist (M4)',
    keywords: ['rank', 'ranking', 'score', 'match', 'save', 'saved', 'shortlist', 'bookmark'],
    answer:
      'Every coach card shows an explainable Match Score out of 100 based on Skill Match (up to 45 pts), Verified Rating (up to 30 pts), and Proximity & Availability (up to 25 pts). Click the bookmark button on any card to persist coaches in your Saved Coaches shortlist.',
  },
];

export async function querySportsAssistant(
  question: string,
): Promise<Omit<RagMessage, 'id' | 'role' | 'timestamp'>> {
  const normalized = question.toLowerCase().trim();

  // Score each grounded document by keyword overlap
  let bestDoc: KnowledgeDoc | null = null;
  let bestHits = 0;

  for (const doc of ADMIN_KNOWLEDGE_BASE) {
    const hits = doc.keywords.filter((kw) => normalized.includes(kw)).length;
    if (hits > bestHits) {
      bestHits = hits;
      bestDoc = doc;
    }
  }

  // Simulate fast Lambda latency
  await new Promise((resolve) => setTimeout(resolve, 260));

  if (!bestDoc || bestHits === 0) {
    return {
      text: "I can only answer questions grounded in Sporteo's verified admin guides (NIC verification, coach discovery & courses, venue locking, and payment/refund policies). That question appears outside my current Sporteo knowledge base.",
      sources: [],
      outOfScope: true,
      feedback: null,
    };
  }

  return {
    text: bestDoc.answer,
    sources: [bestDoc.title],
    outOfScope: false,
    feedback: null,
  };
}
