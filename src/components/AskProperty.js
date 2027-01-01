import { SUGGESTED_QUESTIONS } from '../data/knowledge.js';
import { answerQuestion } from '../services/qaService.js';

// Ask-the-Property panel: suggested chips + free-text question.
// All answering logic lives in services/qaService.js.
export function AskProperty() {
  return `
<article class="panel" id="ask">
  <h2>03 — Ask the property</h2>
  <p class="muted">Local retrieval demo (RAG concept): answers are grounded in a small on-device knowledge base, no API keys, nothing leaves your browser.</p>
  <div class="chips">${SUGGESTED_QUESTIONS.map((q) => `<button type="button" class="chip">${q}</button>`).join('')}</div>
  <form id="askForm">
    <input id="q" maxlength="140" placeholder="Ask about floors, rooms, amenities…" aria-label="Your question">
    <button type="submit" class="btn">Ask</button>
  </form>
  <p class="answer" id="ans" aria-live="polite"></p>
</article>`;
}

export function mountAskProperty(root) {
  const answer = root.querySelector('#ans');
  const ask = (question) => {
    answer.textContent = answerQuestion(question);
  };
  root.querySelectorAll('#ask .chip').forEach((chip) => {
    chip.addEventListener('click', () => ask(chip.textContent));
  });
  root.querySelector('#askForm').addEventListener('submit', (event) => {
    event.preventDefault();
    ask(root.querySelector('#q').value);
  });
}
