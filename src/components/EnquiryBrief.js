import { buildBrief } from '../services/briefService.js';

// Enquiry brief builder panel. Drafting logic lives in services/briefService.js;
// this component only collects input and handles copy-to-clipboard.
export function EnquiryBrief() {
  return `
<article class="panel" id="brief">
  <h2>04 — Enquiry brief builder</h2>
  <p class="muted">Drafts a message on your device. It sends nothing — copy it wherever you like.</p>
  <label>Your name<input id="bName" maxlength="60" placeholder="e.g. Asha"></label>
  <label>I want to know about<input id="bInterest" maxlength="80" placeholder="a site visit this weekend"></label>
  <button type="button" class="btn" id="makeBrief">Build my brief</button>
  <textarea id="briefOut" rows="4" readonly aria-label="Your enquiry brief"></textarea>
  <button type="button" class="btn ghost" id="copyBrief">Copy brief</button>
</article>`;
}

export function mountEnquiryBrief(root, store) {
  const output = root.querySelector('#briefOut');
  root.querySelector('#makeBrief').addEventListener('click', () => {
    output.value = buildBrief({
      name: root.querySelector('#bName').value,
      floor: store.getState().selectedFloor.floor,
      interest: root.querySelector('#bInterest').value,
    });
  });
  root.querySelector('#copyBrief').addEventListener('click', async (event) => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    event.target.textContent = 'Copied ✓';
  });
}
