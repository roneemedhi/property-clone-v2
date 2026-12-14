export const FLOORS=[4,8,12,16,20,24].map((n,i)=>({floor:n,unit:'A',type:n>=20?'Penthouse':'3 BHK Sky Residence',area:1450+n*18,view:['Garden','River bend','City skyline','Sunset horizon','Hill ridge','Full panorama'][i],priceNote:'Demo concept — no pricing'}));
export const ROOMS=[
 {id:'living',name:'Living',desc:'Double-height glazing, sunset-facing balcony, open lounge-dining flow.',size:'22 × 14 ft'},
 {id:'kitchen',name:'Kitchen',desc:'Island counter, utility yard, morning light from the east shaft.',size:'12 × 10 ft'},
 {id:'primary',name:'Primary Suite',desc:'Corner windows, walk-in wardrobe, spa bath with soaking tub.',size:'16 × 12 ft'},
 {id:'study',name:'Study / Guest',desc:'Flexible room: work-from-home by day, guest room by night.',size:'11 × 10 ft'},
 {id:'balcony',name:'Balcony',desc:'Deep deck for plants, coffee and the evening breeze.',size:'18 × 6 ft'}];
export const KB=[
 {k:['floor','height','view'],a:'Higher floors trade garden closeness for panorama: Floor 16 faces the sunset horizon, Floor 24 is the full panorama penthouse level.'},
 {k:['room','bedroom','bhk','size','area'],a:'The demo residence is a 3 BHK sky residence (penthouse on 20+) with living, kitchen, primary suite, study/guest room and a deep balcony. Areas shown are illustrative demo figures.'},
 {k:['amenit','pool','gym','spa'],a:'Demo amenity story: sky pool, fitness deck, co-work lounge and garden court. This is a concept demo, not an official project brochure.'},
 {k:['price','cost','buy','payment'],a:'This v2 explorer is completely free with no pricing or payment gates. Any real project pricing would come from the developer directly.'},
 {k:['visit','enquiry','contact','book'],a:'Use the enquiry brief builder below to draft your questions — it stays on your device and sends nothing.'}];
export function answer(q){const s=String(q||'').toLowerCase();const hit=KB.find(e=>e.k.some(k=>s.includes(k)));return hit?hit.a:'I can answer from the demo knowledge base about floors, rooms, amenities, pricing approach and visits. Try one of the suggested questions.';}
export function brief({name,floor,interest}){const clean=v=>String(v||'').replace(/[<>"']/g,'').slice(0,80);return `Hello, I am ${clean(name)||'interested'} in Floor ${Number(floor)||16} Unit A. I would like to know about ${clean(interest)||'a site visit and availability'}. Please share next steps.`;}
