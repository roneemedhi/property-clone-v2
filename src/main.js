// Entry point: composition only. All markup lives in components/,
// logic in services/, state in state/, content in data/, styles in styles/.
import './styles/index.css';
import { createStore } from './state/store.js';
import { Header, mountHeader } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { mountTowerCanvas } from './components/TowerCanvas.js';
import { FloorPicker, mountFloorPicker } from './components/FloorPicker.js';
import { RoomExplorer, mountRoomExplorer } from './components/RoomExplorer.js';
import { AskProperty, mountAskProperty } from './components/AskProperty.js';
import { EnquiryBrief, mountEnquiryBrief } from './components/EnquiryBrief.js';
import { BuildNotes, Footer } from './components/Footer.js';

const store = createStore();
const app = document.querySelector('#app');

app.innerHTML = `
${Header()}
<main>
  ${Hero()}
  ${FloorPicker()}
  ${RoomExplorer()}
  <section class="grid2">
    ${AskProperty()}
    ${EnquiryBrief()}
  </section>
  ${BuildNotes()}
</main>
${Footer()}`;

mountHeader(app, store);
mountTowerCanvas(app, store);
mountFloorPicker(app, store);
mountRoomExplorer(app, store);
mountAskProperty(app);
mountEnquiryBrief(app, store);
