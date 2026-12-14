import assert from 'node:assert';
import { FLOORS } from '../src/data/floors.js';
import { ROOMS } from '../src/data/rooms.js';
import { answerQuestion } from '../src/services/qaService.js';
import { buildBrief } from '../src/services/briefService.js';
import { cleanText } from '../src/utils/sanitise.js';
import { formatArea, floorLabel } from '../src/utils/format.js';
import { createStore } from '../src/state/store.js';

// Data
assert.equal(FLOORS.length, 6);
assert.equal(ROOMS.length, 5);

// Q&A service grounding
assert.match(answerQuestion('What is the price?'), /free/i);
assert.match(answerQuestion('tell me about amenities'), /pool/i);
assert.match(answerQuestion('???'), /knowledge base/i);
assert.match(answerQuestion(''), /knowledge base/i);

// Brief service + sanitisation
assert.doesNotMatch(buildBrief({ name: '<script>x', floor: 16, interest: 'visit' }), /</);
assert.match(buildBrief({ name: 'Asha', floor: 20, interest: 'tour' }), /Floor 20/);
assert.equal(cleanText('<b>"Asha"</b>'), 'bAsha/b');
assert.equal(cleanText(null), '');

// Format utils
assert.equal(formatArea(1738), '1738 sq ft');
assert.equal(floorLabel(FLOORS[3]), 'Floor 16 · Unit A');

// Store: defaults, setState, subscribe/unsubscribe
const store = createStore();
assert.equal(store.getState().selectedFloor.floor, 16);
assert.equal(store.getState().night, false);
let seen = 0;
const unsubscribe = store.subscribe(() => { seen += 1; });
store.setState({ night: true });
assert.equal(store.getState().night, true);
assert.equal(seen, 1);
unsubscribe();
store.setState({ night: false });
assert.equal(seen, 1);

console.log('All tests passed: data, Q&A grounding, brief sanitisation, utils, store.');
