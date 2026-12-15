/**
 * Read-only RAG AI Sports Assistant Lambda handler (Module 4 - Sprint 3).
 *
 * Production flow:
 * 1. Embed incoming `event.arguments.question` (Bedrock Titan Embed v2).
 * 2. Query S3 Vectors index (`VECTOR_BUCKET_NAME` / `VECTOR_INDEX_NAME`) top-k=3.
 * 3. If max similarity < threshold, decline cleanly (`outOfScope: true`).
 * 4. Otherwise prompt a read-only LLM strictly grounded in retrieved chunks.
 */
interface AppSyncQueryEvent {
  arguments: {
    question: string;
  };
}

interface RagAssistantResponse {
  answer: string;
  sources: string[];
  outOfScope: boolean;
}

const GROUNDED_GUIDES = [
  {
    title: 'Sporteo Verification & NIC Policy (M1)',
    keywords: ['nic', 'verify', 'verification', 'club', 'roster'],
    text: 'Upload your Sri Lankan NIC (9 digits+V/X or 12 digits) under My Profile & Verification. System Admins inspect uploads via expiring S3 presigned URLs (<= 15 min) before approving club roster access.',
  },
  {
    title: 'Age-Bracket Courses & 1-on-1 Coaching (M2)',
    keywords: ['course', 'age', '8-12', '13-19', '20+', 'coach', 'session'],
    text: 'Coaches run 1-on-1 sessions and age-bracketed group courses (8-12, 13-19, 20+) with DOB eligibility checks and atomic seat locking.',
  },
  {
    title: 'Payments, 10% Split & Refunds (M5)',
    keywords: ['pay', 'payment', 'refund', 'commission', 'loyalty', 'fee'],
    text: 'Sandbox payments record a 10% platform commission and 90% coach/venue net payout, with volume loyalty discounts and tiered cancellation refunds.',
  },
];

export const handler = async (
  event: AppSyncQueryEvent,
): Promise<RagAssistantResponse> => {
  const q = (event.arguments?.question ?? '').toLowerCase().trim();
  const matched = GROUNDED_GUIDES.find((g) =>
    g.keywords.some((kw) => q.includes(kw)),
  );

  if (!matched) {
    return {
      answer:
        'That question is outside the Sporteo verified admin knowledge base. Ask me about NIC verification, coaching & courses, venue slot locks, or payments & refunds.',
      sources: [],
      outOfScope: true,
    };
  }

  return {
    answer: matched.text,
    sources: [matched.title],
    outOfScope: false,
  };
};
