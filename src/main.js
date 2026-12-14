import './style.css';import {FLOORS,ROOMS,answer,brief} from './data.js';
let sel=FLOORS[3],night=false,room=ROOMS[0],zoom=1;
const app=document.querySelector('#app');
app.innerHTML=`
<header><a class="brand" href="#">AURORA<span>HEIGHTS</span></a><nav><a href="#explore">Explore</a><a href="#rooms">Rooms</a><a href="#ask">Ask</a><a href="#brief">Enquiry</a></nav><button id="theme" aria-label="Toggle day night">🌙 Night</button></header>
<main>
<section class="hero"><div class="hero-copy"><p class="eyebrow">Free demo concept · Original reimagining · No pricing gates</p><h1>Pick a floor.<br><em>Fly home.</em></h1><p class="lede">An interactive property explorer rebuilt with an editorial design system: choose your level, glide into the residence, and watch the windows wake up at dusk.</p><div class="cta"><a class="btn" href="#explore">Start exploring ↓</a><a class="btn ghost" href="#ask">Ask the property</a></div><dl class="stats"><div><dt>6</dt><dd>demo floors</dd></div><div><dt>5</dt><dd>rooms</dd></div><div><dt>₹0</dt><dd>fully free</dd></div></dl></div>
<div class="stage" id="explore"><canvas id="cv" width="720" height="760" aria-label="Animated tower visualisation"></canvas><div class="stage-card" id="stageCard"></div></div></section>
<section class="panel"><h2>01 — Choose your floor</h2><div class="floors" id="floors"></div></section>
<section class="panel" id="rooms"><h2>02 — Room explorer</h2><div class="rooms" id="roomBtns"></div><article class="room-card" id="roomCard"></article></section>
<section class="grid2">
<article class="panel" id="ask"><h2>03 — Ask the property</h2><p class="muted">Local retrieval demo (RAG concept): answers are grounded in a small on-device knowledge base, no API keys, nothing leaves your browser.</p><div class="chips">${['Which floor has the best view?','What amenities are there?','What is the price?','How do I book a visit?'].map(q=>`<button class="chip">${q}</button>`).join('')}</div><form id="askForm"><input id="q" maxlength="140" placeholder="Ask about floors, rooms, amenities…" aria-label="Your question"><button class="btn">Ask</button></form><p class="answer" id="ans" aria-live="polite"></p></article>
<article class="panel" id="brief"><h2>04 — Enquiry brief builder</h2><p class="muted">Drafts a message on your device. It sends nothing — copy it wherever you like.</p><label>Your name<input id="bName" maxlength="60" placeholder="e.g. Asha"></label><label>I want to know about<input id="bInterest" maxlength="80" placeholder="a site visit this weekend"></label><button class="btn" id="makeBrief">Build my brief</button><textarea id="briefOut" rows="4" readonly aria-label="Your enquiry brief"></textarea><button class="btn ghost" id="copyBrief">Copy brief</button></article>
</section>
<section class="panel notes"><h2>How this was built</h2><p><strong>DIRECT</strong> buyer pain → 60-second aha (floor → fly-in). <strong>CONNECT</strong> local knowledge base, no keys. <strong>CREATE</strong> minimal Vite/vanilla, canvas tower, design tokens. <strong>CHECK</strong> unit tests, build, flow checklist in README.</p></section>
</main><footer>Aurora Heights Reimagined · Free demo concept, not an official project site · Built with the AI App Building skill</footer>`;
const cv=document.querySelector('#cv'),ctx=cv.getContext('2d');let t=0;
function draw(){t+=.008;const W=cv.width,H=cv.height;const sky=ctx.createLinearGradient(0,0,0,H);if(night){sky.addColorStop(0,'#0b1026');sky.addColorStop(1,'#2b2140')}else{sky.addColorStop(0,'#bfe3f2');sky.addColorStop(.7,'#f6e3c5');sky.addColorStop(1,'#f2c99a')}ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
if(night){ctx.fillStyle='#fff';for(let i=0;i<70;i++){ctx.globalAlpha=.4+((i*37)%60)/100;ctx.fillRect((i*97)%W,(i*53)%360,2,2)}ctx.globalAlpha=1;ctx.beginPath();ctx.arc(610,90,34,0,7);ctx.fillStyle='#f5edd8';ctx.fill()}else{ctx.beginPath();ctx.arc(600,110,46,0,7);ctx.fillStyle='#ffd98a';ctx.fill()}
ctx.fillStyle=night?'#141a2e':'#8fae94';ctx.beginPath();ctx.ellipse(360,760,520,120,0,Math.PI,0);ctx.fill();
const tw=210*zoom,th=560*zoom,x=360-tw/2,y=700-th;ctx.fillStyle=night?'#1c2338':'#e8e2d4';ctx.fillRect(x,y,tw,th);ctx.fillStyle=night?'#252e49':'#d8cfba';ctx.fillRect(x+tw*.62,y,tw*.38,th);
for(let r=0;r<24;r++)for(let c=0;c<6;c++){const wx=x+14*zoom+c*(tw-28*zoom)/6,wy=y+16*zoom+r*(th-32*zoom)/24,lit=night&&((r*7+c*13)%5<3),isSel=(24-r)===sel.floor;ctx.fillStyle=isSel?'#ffb84d':lit?'#ffd98a':night?'#39466b':'#9fc6d8';ctx.fillRect(wx,wy,(tw-28*zoom)/6-6*zoom,(th-32*zoom)/24-6*zoom)}
ctx.strokeStyle='#c9973f';ctx.lineWidth=3;ctx.strokeRect(x,y,tw,th);
ctx.fillStyle=night?'#f5edd8':'#243044';ctx.font='600 20px Georgia';ctx.textAlign='center';ctx.fillText(`Floor ${sel.floor} · Unit ${sel.unit}`,360,738);
requestAnimationFrame(draw)}draw();
function renderFloors(){document.querySelector('#floors').innerHTML=FLOORS.map(f=>`<button class="floor ${f.floor===sel.floor?'on':''}" data-f="${f.floor}"><strong>${f.floor}</strong><span>${f.type}</span><small>${f.area} sq ft · ${f.view}</small></button>`).join('');
document.querySelectorAll('.floor').forEach(b=>b.onclick=()=>{sel=FLOORS.find(f=>f.floor==b.dataset.f);zoom=1;let i=setInterval(()=>{zoom=Math.min(1.45,zoom+.03);if(zoom>=1.45)clearInterval(i)},30);renderFloors();renderCard()});}
function renderCard(){document.querySelector('#stageCard').innerHTML=`<strong>Floor ${sel.floor} · Unit ${sel.unit}</strong><span>${sel.type} · ${sel.area} sq ft</span><span>${sel.view} view · ${night?'Dusk mode':'Day mode'}</span>`}
function renderRooms(){document.querySelector('#roomBtns').innerHTML=ROOMS.map(r=>`<button class="chip ${r.id===room.id?'on':''}" data-r="${r.id}">${r.name}</button>`).join('');document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{room=ROOMS.find(r=>r.id===b.dataset.r);renderRooms()});
document.querySelector('#roomCard').innerHTML=`<h3>${room.name}</h3><p>${room.desc}</p><p class="muted">Illustrative size: ${room.size}</p>`}
renderFloors();renderCard();renderRooms();
document.querySelector('#theme').onclick=e=>{night=!night;document.body.classList.toggle('night',night);e.target.textContent=night?'☀️ Day':'🌙 Night';renderCard()};
const ask=q=>{document.querySelector('#ans').textContent=answer(q)};
document.querySelectorAll('.chip[data-r]');document.querySelectorAll('#ask .chip').forEach(c=>c.onclick=()=>ask(c.textContent));
document.querySelector('#askForm').onsubmit=e=>{e.preventDefault();ask(document.querySelector('#q').value)};
document.querySelector('#makeBrief').onclick=()=>{document.querySelector('#briefOut').value=brief({name:document.querySelector('#bName').value,floor:sel.floor,interest:document.querySelector('#bInterest').value})};
document.querySelector('#copyBrief').onclick=async e=>{const v=document.querySelector('#briefOut').value;if(v){await navigator.clipboard.writeText(v);e.target.textContent='Copied ✓'}};
