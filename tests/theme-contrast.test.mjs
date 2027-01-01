import assert from "node:assert";
function lum(hex){const c=hex.replace('#','').match(/../g).map(v=>{v=parseInt(v,16)/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]}
function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
// Light theme text pairs (ink, ink-soft, muted, brass-2, turquoise on bg/card)
const light=[["#14231f","#f7f1e3"],["#33463f","#f7f1e3"],["#43564e","#f7f1e3"],
["#7c5a14","#f7f1e3"],["#0b6e57","#f7f1e3"],["#14231f","#fffaf0"],["#33463f","#fffaf0"],
["#43564e","#fffaf0"],["#7c5a14","#fffaf0"],["#0b6e57","#fffaf0"],["#171106","#c9a24b"],
["#171106","#e6c87a"],["#14231f","#efe6d2"],["#43564e","#efe6d2"]];
// Dark theme text pairs
const dark=[["#f6efdd","#0a1f1c"],["#ddd2b8","#0a1f1c"],["#a8b8a6","#0a1f1c"],
["#e6c87a","#0a1f1c"],["#38d9b0","#0a1f1c"],["#f6efdd","#122e29"],["#ddd2b8","#173830"],
["#a8b8a6","#122e29"],["#e6c87a","#122e29"],["#38d9b0","#122e29"],["#f6efdd","#05120f"]];
for(const [fg,bg] of [...light,...dark])
  assert.ok(ratio(fg,bg)>=4.5,`${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("property-clone-v2 theme contrast tests passed");
