import { KNOWLEDGE_BASE, FALLBACK_ANSWER } from '../data/knowledge.js';

// Local retrieval: match the question against knowledge-base keywords and
// return the grounded answer, or the honest fallback. No network, no keys.
export function answerQuestion(question) {
  const text = String(question ?? '').toLowerCase();
  const hit = KNOWLEDGE_BASE.find((entry) =>
    entry.keywords.some((keyword) => text.includes(keyword)),
  );
  return hit ? hit.answer : FALLBACK_ANSWER;
}
