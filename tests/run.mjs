import assert from 'node:assert';import {FLOORS,ROOMS,answer,brief} from '../src/data.js';
assert.equal(FLOORS.length,6);assert.equal(ROOMS.length,5);
assert.match(answer('What is the price?'),/free/i);
assert.match(answer('tell me about amenities'),/pool/i);
assert.match(answer('???'),/knowledge base/i);
assert.doesNotMatch(brief({name:'<script>x',floor:16,interest:'visit'}),/</);
assert.match(brief({name:'Asha',floor:20,interest:'tour'}),/Floor 20/);
console.log('All tests passed: floors, rooms, Q&A grounding, brief sanitisation.');
