/* 原创 SVG 人物头像。每人一组外貌参数，依据书中描写的标志性特征。 */
const SK = { a:"#efcfae", b:"#deb08a", c:"#c99468", d:"#a8714a", e:"#6e4630", f:"#4e3123" };
const HC = { blk:"#1f1a17", brn:"#4a3021", red:"#7a3b22", gry:"#8d8a86", wht:"#e6e2da", gld:"#8a6a2c" };
const AV = {
 ursula:{s:"b",h:"wht",st:"bun",old:2,cl:"#3d4a44",x:["shawl"]},
 jab:{s:"c",h:"brn",st:"wild",beard:"big",cl:"#6b5a3a",x:["rope"]},
 melq:{s:"d",h:"gry",st:"crop",beard:"full",cl:"#2b2b2b",x:["crowhat"]},
 pilar:{s:"c",h:"blk",st:"long",cl:"#7b2d3a",x:["earring","cards"]},
 ja:{s:"d",h:"blk",st:"crop",cl:"#5d4b37",x:["tattoo","bull"]},
 col:{s:"c",h:"blk",st:"crop",must:1,cl:"#3a4a3c",x:["kepi","fish"]},
 amar:{s:"b",h:"blk",st:"bun",cl:"#262626",x:["bandage"]},
 reb:{s:"b",h:"brn",st:"long",cl:"#4c6b4a",x:["earth"]},
 rem:{s:"a",h:"blk",st:"long",young:1,cl:"#c9a2b4",x:["ribbon"]},
 pietro:{s:"a",h:"brn",st:"part",must:1,cl:"#2e3550",x:["bowtie"]},
 ger:{s:"c",h:"brn",st:"crop",must:1,cl:"#45503a",x:["kepi"]},
 arc:{s:"c",h:"blk",st:"crop",cl:"#55583e",x:["cap2"]},
 ssp:{s:"d",h:"blk",st:"scarf",cl:"#7d6f5c",x:[]},
 ajose:{s:"c",h:"blk",st:"crop",cl:"#4a5a3e",x:["kepi"]},
 a17:{s:"d",h:"blk",st:"crop",cl:"#5a4636",x:["cross"]},
 belle:{s:"a",h:"blk",st:"flow",cl:"#efeae0",x:["halo"]},
 ja2:{s:"c",h:"blk",st:"wild",beard:"big",cl:"#3e3a33",x:["paper"]},
 a2:{s:"b",h:"blk",st:"crop",must:1,fat:1,cl:"#7a3d2d",x:["accordion"]},
 fern:{s:"a",h:"brn",st:"bun",cl:"#3a2f48",x:["crown","collar"]},
 petra:{s:"c",h:"blk",st:"curly",cl:"#9b3b2a",x:["flower"]},
 jas:{s:"a",h:"blk",st:"part",cl:"#25262b",x:["cravat"]},
 meme:{s:"b",h:"brn",st:"bob",cl:"#5a7fa6",x:["butterfly"]},
 mau:{s:"d",h:"blk",st:"crop",cl:"#4f5b63",x:["cap","butterfly"]},
 au:{s:"b",h:"brn",st:"bob",cl:"#b0563a",x:["beads","bird"]},
 gas:{s:"a",h:"brn",st:"part",must:1,cl:"#5b5e46",x:["goggles","ribbonneck"]},
 ab:{s:"b",h:"blk",st:"wild",cl:"#3e4a52",x:["book"]},
 nig:{s:"e",h:"blk",st:"helmet",cl:"#c27a2c",x:["beads"]},
 last:{s:"a",h:"blk",st:"baby",baby:1,cl:"#e9e2d4",x:["tail"]}
};
let _avn = 0;
function avatar(id, size = 48, cls = "", pos = "") {
  const a = AV[id] || { s:"c", h:"blk", st:"crop", cl:"#555", x:[] };
  const g = (window.C && C[id]) ? C[id].gen : 0;
  const skin = SK[a.s], hair = HC[a.h], X = new Set(a.x), uid = "av" + (++_avn);
  const ink = "#2a1d16";
  let back = "", front = "", body = "", face = "", extra = "", over = "";
  const hx = 32, hy = a.baby ? 33 : 29, rx = a.baby ? 13 : (a.fat ? 12.5 : 11), ry = a.baby ? 12.5 : 13;
  // 背景
  let bg = `<rect width="64" height="64" fill="var(--g${g})" opacity=".22"/>`;
  if (X.has("halo")) bg += `<circle cx="32" cy="30" r="27" fill="#fff4c2" opacity=".75"/><circle cx="32" cy="30" r="21" fill="#fffaf0" opacity=".7"/>`;
  // 身体
  if (a.baby) body = `<path d="M14 64 C16 53 24 49 32 49 C40 49 48 53 50 64Z" fill="${a.cl}"/>`;
  else body = `<rect x="28.5" y="${hy+9}" width="7" height="9" fill="${skin}"/><path d="M8 64 C10 50 21 46 32 46 C43 46 54 50 56 64Z" fill="${a.cl}"/>`;
  if (X.has("collar")) body += `<path d="M24 46 L32 53 L40 46 L40 43 L32 49 L24 43Z" fill="#f3efe6"/>`;
  if (X.has("shawl")) body += `<path d="M10 64 C13 52 22 47 32 52 C42 47 51 52 54 64Z" fill="#6d6150"/><path d="M32 52 L29 60 L35 60Z" fill="#5a4f40"/>`;
  if (X.has("tattoo")) body += `<path d="M14 58 q4 -4 8 0 q-4 4 -8 0 M44 55 l6 2 l-3 4 M17 53 l3 -3" stroke="#2c4a5a" stroke-width="1.2" fill="none"/>`;
  if (X.has("bull")) body += `<path d="M14 64 C14 52 21 45.5 32 45.5 C43 45.5 50 52 50 64" stroke="${a.cl}" stroke-width="4" fill="none"/>`;
  if (X.has("bowtie")) body += `<path d="M27 47 L32 49.5 L37 47 L37 52 L32 49.5 L27 52Z" fill="#8b1e2b"/>`;
  if (X.has("cravat")) body += `<path d="M29 46 L32 50 L35 46 M32 50 L30 57 M32 50 L34 57" stroke="#d8d3c5" stroke-width="1.4" fill="none"/>`;
  if (X.has("ribbonneck")) body += `<path d="M28 46 C30 52 34 52 36 46 M36 48 C44 52 50 58 54 64" stroke="#b33a3a" stroke-width="1.3" fill="none"/>`;
  if (X.has("beads")) body += [24,27.5,32,36.5,40].map((x,i)=>`<circle cx="${x}" cy="${48+(i===2?2.6:i%4?1.6:0)}" r="1.4" fill="#e9c46a"/>`).join("");
  // 头发后层
  const st = a.st;
  if (st === "long" || st === "flow") back = `<path d="M${hx-12} ${hy-2} C${hx-14} ${hy-18} ${hx+14} ${hy-18} ${hx+12} ${hy-2} L${hx+14} ${st==="flow"?64:hy+22} ${st==="flow"?`C${hx+6} 60 ${hx-6} 60`:`C${hx+7} ${hy+26} ${hx-7} ${hy+26}`} ${hx-14} ${st==="flow"?64:hy+22}Z" fill="${hair}"/>`;
  if (st === "bob") back = `<path d="M${hx-13} ${hy-2} C${hx-14} ${hy-19} ${hx+14} ${hy-19} ${hx+13} ${hy-2} L${hx+13} ${hy+10} L${hx-13} ${hy+10}Z" fill="${hair}"/>`;
  if (st === "curly") back = [[-11,-6],[-12,3],[-10,11],[11,-6],[12,3],[10,11],[-6,-13],[0,-15],[6,-13]].map(([dx,dy])=>`<circle cx="${hx+dx}" cy="${hy+dy}" r="6" fill="${hair}"/>`).join("");
  if (st === "bun") back = `<circle cx="${hx}" cy="${hy-14}" r="6" fill="${hair}"/>`;
  if (st === "wild") back = `<path d="M${hx-15} ${hy+2} L${hx-17} ${hy-6} L${hx-13} ${hy-9} L${hx-15} ${hy-16} L${hx-8} ${hy-15} L${hx-5} ${hy-20} L${hx} ${hy-16} L${hx+5} ${hy-20} L${hx+8} ${hy-15} L${hx+15} ${hy-16} L${hx+13} ${hy-9} L${hx+17} ${hy-6} L${hx+15} ${hy+2}Z" fill="${hair}"/>`;
  if (st === "helmet") back = `<path d="M${hx-13} ${hy+3} C${hx-15} ${hy-20} ${hx+15} ${hy-20} ${hx+13} ${hy+3} L${hx+11} ${hy+3} L${hx+11} ${hy-5} L${hx-11} ${hy-5} L${hx-11} ${hy+3}Z" fill="${hair}"/>`;
  if (st === "scarf") back = `<path d="M${hx-14} ${hy+8} C${hx-17} ${hy-20} ${hx+17} ${hy-20} ${hx+14} ${hy+8} L${hx+12} ${hy+8} C${hx+12} ${hy-8} ${hx-12} ${hy-8} ${hx-12} ${hy+8}Z" fill="#a8463a"/><path d="M${hx+12} ${hy+6} l5 6 l-6 1Z" fill="#a8463a"/>`;
  // 脸
  face = `<ellipse cx="${hx}" cy="${hy}" rx="${rx}" ry="${ry}" fill="${skin}"/>`;
  face += `<ellipse cx="${hx-rx+.5}" cy="${hy+1}" rx="1.6" ry="2.6" fill="${skin}"/><ellipse cx="${hx+rx-.5}" cy="${hy+1}" rx="1.6" ry="2.6" fill="${skin}"/>`;
  const ey = hy + 1, ex = a.baby ? 4.2 : 4.5;
  if (a.baby) face += `<path d="M${hx-ex-1.6} ${ey} q1.6 1.4 3.2 0 M${hx+ex-1.6} ${ey} q1.6 1.4 3.2 0" stroke="${ink}" stroke-width="1" fill="none"/>`;
  else face += `<circle cx="${hx-ex}" cy="${ey}" r="1.25" fill="${ink}"/><circle cx="${hx+ex}" cy="${ey}" r="1.25" fill="${ink}"/>`;
  if (!a.baby) face += `<path d="M${hx-ex-2.2} ${ey-3.4} l4 -.7 M${hx+ex+2.2} ${ey-3.4} l-4 -.7" stroke="${a.h==="wht"||a.h==="gry"?"#9a948c":hair}" stroke-width="1.1" stroke-linecap="round"/>`;
  face += `<path d="M${hx} ${ey+2} l-1 4 l1.6 .3" stroke="#00000033" stroke-width=".9" fill="none"/>`;
  face += a.young||a.baby ? `<ellipse cx="${hx-6.5}" cy="${ey+5}" rx="2" ry="1.2" fill="#e88" opacity=".35"/><ellipse cx="${hx+6.5}" cy="${ey+5}" rx="2" ry="1.2" fill="#e88" opacity=".35"/>` : "";
  face += `<path d="M${hx-2.6} ${ey+8.6} q2.6 ${a.fat?2.2:1.4} 5.2 0" stroke="#7a3b2e" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  if (a.old) face += `<path d="M${hx-9} ${ey+1} l-1.5 1 M${hx+9} ${ey+1} l1.5 1 M${hx-5} ${hy-8} q5 -1.5 10 0 M${hx-6} ${ey+7} q-1 3 1 5 M${hx+6} ${ey+7} q1 3 -1 5" stroke="#00000030" stroke-width=".9" fill="none"/>`;
  // 胡须
  if (a.beard === "full") face += `<path d="M${hx-10} ${hy+2} C${hx-10} ${hy+18} ${hx+10} ${hy+18} ${hx+10} ${hy+2} C${hx+6} ${hy+10} ${hx-6} ${hy+10} ${hx-10} ${hy+2}Z" fill="${hair}"/>`;
  if (a.beard === "big") face += `<path d="M${hx-11} ${hy+1} C${hx-13} ${hy+22} ${hx-4} ${hy+24} ${hx} ${hy+25} C${hx+4} ${hy+24} ${hx+13} ${hy+22} ${hx+11} ${hy+1} C${hx+7} ${hy+11} ${hx-7} ${hy+11} ${hx-11} ${hy+1}Z" fill="${hair}"/>`;
  if (a.must || a.beard) face += `<path d="M${hx-5} ${ey+7.2} Q${hx} ${ey+4.5} ${hx+5} ${ey+7.2} Q${hx} ${ey+8.4} ${hx-5} ${ey+7.2}Z" fill="${hair}"/>`;
  // 头发前层
  const top = `M${hx-rx-.5} ${hy-1} C${hx-rx-1} ${hy-ry-6} ${hx+rx+1} ${hy-ry-6} ${hx+rx+.5} ${hy-1}`;
  if (["long","flow","bun","bob","curly","wild"].includes(st)) front = `<path d="${top} C${hx+rx-3} ${hy-ry+1} ${hx-rx+3} ${hy-ry+1} ${hx-rx-.5} ${hy-1}Z" fill="${hair}"/>`;
  if (st === "bob") front += `<path d="M${hx-rx} ${hy-6} L${hx+rx} ${hy-6} L${hx+rx} ${hy-10} L${hx-rx} ${hy-10}Z" fill="${hair}"/>`;
  if (st === "crop") front = `<path d="M${hx-rx-.3} ${hy-3} C${hx-rx} ${hy-ry-4} ${hx+rx} ${hy-ry-4} ${hx+rx+.3} ${hy-3} C${hx+rx-4} ${hy-ry+2} ${hx-rx+4} ${hy-ry+2} ${hx-rx-.3} ${hy-3}Z" fill="${hair}"/>`;
  if (st === "part") front = `<path d="M${hx-rx-.4} ${hy-1} C${hx-rx-1} ${hy-ry-5} ${hx-1} ${hy-ry-4} ${hx} ${hy-ry+1} C${hx+1} ${hy-ry-4} ${hx+rx+1} ${hy-ry-5} ${hx+rx+.4} ${hy-1} C${hx+rx-2} ${hy-ry+3} ${hx+3} ${hy-ry+2} ${hx} ${hy-ry+2} C${hx-3} ${hy-ry+2} ${hx-rx+2} ${hy-ry+3} ${hx-rx-.4} ${hy-1}Z" fill="${hair}"/>`;
  if (st === "baby") front = `<path d="M${hx-3} ${hy-ry+.5} q3 -4 6 -1 q-2 0 -2 2" stroke="${hair}" stroke-width="1.4" fill="none"/>`;
  // 配饰
  if (X.has("kepi")) over += `<path d="M${hx-11} ${hy-8} L${hx-10} ${hy-19} L${hx+10} ${hy-19} L${hx+11} ${hy-8}Z" fill="#33402f"/><path d="M${hx-13} ${hy-8} L${hx+13} ${hy-8} L${hx+11} ${hy-5} L${hx-11} ${hy-5}Z" fill="#1d241a"/><circle cx="${hx}" cy="${hy-13}" r="1.6" fill="#d4a72c"/>`;
  if (X.has("cap2")) over += `<path d="M${hx-12} ${hy-7} C${hx-12} ${hy-20} ${hx+12} ${hy-20} ${hx+12} ${hy-7}Z" fill="#7a2f25"/><path d="M${hx-12} ${hy-7} L${hx+16} ${hy-7} L${hx+14} ${hy-4.5} L${hx-12} ${hy-5}Z" fill="#4e1d17"/>`;
  if (X.has("cap")) over += `<path d="M${hx-12} ${hy-7} C${hx-12} ${hy-19} ${hx+12} ${hy-19} ${hx+12} ${hy-7}Z" fill="#3c4a54"/><path d="M${hx-4} ${hy-7} L${hx+17} ${hy-7} L${hx+14} ${hy-4} L${hx-4} ${hy-5}Z" fill="#26323a"/>`;
  if (X.has("crowhat")) over += `<path d="M${hx-10} ${hy-8} C${hx-10} ${hy-24} ${hx+10} ${hy-24} ${hx+10} ${hy-8}Z" fill="#141414"/><path d="M${hx-23} ${hy-6} C${hx-14} ${hy-12} ${hx+14} ${hy-12} ${hx+23} ${hy-6} C${hx+14} ${hy-8} ${hx-14} ${hy-8} ${hx-23} ${hy-6}Z" fill="#141414"/><path d="M${hx+10} ${hy-14} l9 -6 l-3 7Z M${hx-10} ${hy-14} l-9 -6 l3 7Z" fill="#202020"/>`;
  if (X.has("crown")) over += `<path d="M${hx-10} ${hy-10} L${hx-11} ${hy-21} L${hx-5} ${hy-15} L${hx} ${hy-23} L${hx+5} ${hy-15} L${hx+11} ${hy-21} L${hx+10} ${hy-10}Z" fill="#d6ad3a" stroke="#9a7a20" stroke-width=".6"/><circle cx="${hx}" cy="${hy-14}" r="1.4" fill="#a3302d"/>`;
  if (X.has("ribbon")) over += `<path d="M${hx+3} ${hy-13} l6 -4 l0 7Z M${hx+3} ${hy-13} l-6 -4 l0 7Z" fill="#e07a9b"/><circle cx="${hx+3}" cy="${hy-13}" r="1.6" fill="#c75a7d"/>`;
  if (X.has("flower")) over += `<g transform="translate(${hx+10} ${hy-11})">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-2.6" rx="1.8" ry="2.8" fill="#d9483b" transform="rotate(${r})"/>`).join("")}<circle r="1.5" fill="#f2c14e"/></g>`;
  if (X.has("cross")) over += `<path d="M${hx} ${hy-10} v6.5 M${hx-2.8} ${hy-7.6} h5.6" stroke="#4a4a4a" stroke-width="1.9" stroke-linecap="round" opacity=".85"/>`;
  if (X.has("goggles")) over += `<circle cx="${hx-4.5}" cy="${hy-9}" r="3.2" fill="#9cc6d6" stroke="#5a4a32" stroke-width="1.4"/><circle cx="${hx+4.5}" cy="${hy-9}" r="3.2" fill="#9cc6d6" stroke="#5a4a32" stroke-width="1.4"/><path d="M${hx-rx} ${hy-9} h3 M${hx+rx} ${hy-9} h-3" stroke="#5a4a32" stroke-width="1.4"/>`;
  if (X.has("earring")) over += `<circle cx="${hx-rx+.3}" cy="${hy+5}" r="1.4" fill="#e3b341"/><circle cx="${hx+rx-.3}" cy="${hy+5}" r="1.4" fill="#e3b341"/>`;
  if (X.has("butterfly")) over += `<g transform="translate(51 13) rotate(-18)"><path d="M0 0 C-7 -7 -9 2 -1 1 C-7 6 -2 9 0 2 C2 9 7 6 1 1 C9 2 7 -7 0 0Z" fill="#f2c118" stroke="#a07a00" stroke-width=".5"/></g><g transform="translate(13 22) rotate(20) scale(.6)"><path d="M0 0 C-7 -7 -9 2 -1 1 C-7 6 -2 9 0 2 C2 9 7 6 1 1 C9 2 7 -7 0 0Z" fill="#f2c118"/></g>`;
  if (X.has("fish")) over += `<g transform="translate(15 56)"><path d="M-6 0 C-2 -4.5 4 -4.5 6 0 C4 4.5 -2 4.5 -6 0Z M6 0 l4 -3.5 v7Z" fill="#e0b13a" stroke="#9c7616" stroke-width=".6"/><circle cx="-2.5" cy="-.6" r=".8" fill="#5b4310"/></g>`;
  if (X.has("bandage")) over += `<ellipse cx="50" cy="57" rx="5.5" ry="6.5" fill="${skin}"/><rect x="44.5" y="56" width="11" height="8" fill="#111"/><path d="M45 58 l10 2 M45 61 l10 2" stroke="#333" stroke-width=".8"/>`;
  if (X.has("cards")) over += `<g transform="translate(50 54) rotate(12)"><rect x="-5" y="-7" width="10" height="14" rx="1.2" fill="#fbf7ee" stroke="#6b5a4a" stroke-width=".6"/><path d="M0 -3 l2.5 3 l-2.5 3 l-2.5 -3Z" fill="#b8322b"/></g><g transform="translate(45 56) rotate(-8)"><rect x="-5" y="-7" width="10" height="14" rx="1.2" fill="#fbf7ee" stroke="#6b5a4a" stroke-width=".6"/></g>`;
  if (X.has("earth")) over += `<path d="M42 64 C42 57 46 54 52 54 C58 54 60 58 60 64Z" fill="#8a6440"/><circle cx="47" cy="57" r="1" fill="#6b4a2c"/><circle cx="54" cy="58" r="1.2" fill="#6b4a2c"/>`;
  if (X.has("rope")) over += `<path d="M6 54 C20 60 44 60 58 54" stroke="#b08c55" stroke-width="2.6" fill="none"/><path d="M6 54 C20 60 44 60 58 54" stroke="#7a5d30" stroke-width="2.6" stroke-dasharray="2 2" fill="none"/>`;
  if (X.has("paper")) over += `<g transform="translate(49 55) rotate(-10)"><rect x="-8" y="-6" width="16" height="12" fill="#e7dcc0" stroke="#8a7a5a" stroke-width=".6"/><path d="M-6 -3h12M-6 0h10M-6 3h11" stroke="#7a6a50" stroke-width=".6"/></g>`;
  if (X.has("book")) over += `<g transform="translate(48 56) rotate(-6)"><rect x="-9" y="-6" width="18" height="12" fill="#8a2f2a"/><path d="M0 -6v12" stroke="#5a1d1a" stroke-width="1"/><path d="M-7 -3h5M2 -3h5" stroke="#e7c770" stroke-width=".8"/></g>`;
  if (X.has("accordion")) over += `<g transform="translate(50 57)"><rect x="-8" y="-6" width="16" height="12" rx="1" fill="#2a4d7a"/><path d="M-4 -6v12M0 -6v12M4 -6v12" stroke="#e8e0cf" stroke-width="1"/></g>`;
  if (X.has("bird")) over += `<g transform="translate(52 14)"><ellipse cx="0" cy="0" rx="4.5" ry="3.4" fill="#f4d23c"/><circle cx="3.6" cy="-2" r="2.4" fill="#f4d23c"/><path d="M5.8 -2 l2 .6 l-2 .6Z" fill="#d98a1c"/><circle cx="4.2" cy="-2.4" r=".5" fill="#222"/><path d="M-4 0 l-4 2 l1 -3Z" fill="#e2bb24"/></g>`;
  if (X.has("tail")) over += `<path d="M47 60 c5 0 6 -5 2 -6 c-3 -1 -4 3 -1 4" stroke="${skin}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M47 60 c5 0 6 -5 2 -6 c-3 -1 -4 3 -1 4" stroke="#00000030" stroke-width=".6" fill="none"/>`;
  const label = (window.C && C[id]) ? C[id].name : "";
  return `<svg class="av ${cls}" ${pos} viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="${label}头像"><clipPath id="${uid}"><circle cx="32" cy="32" r="32"/></clipPath><g clip-path="url(#${uid})">${bg}${back}${body}${face}${front}${over}</g></svg>`;
}

/* 意象图标 */
const MICON = {
 "冰":`<rect width="64" height="64" fill="#cfe6ee"/><path d="M18 26 L32 18 L46 26 L46 42 L32 50 L18 42Z" fill="#eaf6fa" stroke="#7fb3c6" stroke-width="1.5"/><path d="M18 26 L32 34 L46 26 M32 34 V50" stroke="#7fb3c6" stroke-width="1.5" fill="none"/><path d="M22 30 l6 3.5 M38 30 l4 -2" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="48" cy="16" r="1.6" fill="#fff"/><circle cx="14" cy="20" r="1.2" fill="#fff"/>`,
 "猪尾巴":`<rect width="64" height="64" fill="#f4dde0"/><path d="M14 44 C24 44 26 34 34 34 C42 34 42 44 36 44 C30 44 30 36 38 30 C44 26 50 28 50 20" stroke="#e39aa6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 44 C24 44 26 34 34 34 C42 34 42 44 36 44 C30 44 30 36 38 30 C44 26 50 28 50 20" stroke="#c97483" stroke-width="1" fill="none" stroke-linecap="round"/>`,
 "羊皮卷":`<rect width="64" height="64" fill="#ece2c8"/><rect x="18" y="16" width="28" height="34" fill="#f6edd4" stroke="#a88f5c" stroke-width="1.2"/><ellipse cx="18" cy="33" rx="3.5" ry="17" fill="#d9c597" stroke="#a88f5c"/><ellipse cx="46" cy="33" rx="3.5" ry="17" fill="#d9c597" stroke="#a88f5c"/><path d="M23 23h18M23 28h15M23 33h18M23 38h12M23 43h16" stroke="#8a7346" stroke-width="1.2" stroke-dasharray="3 1.5"/>`,
 "小金鱼":`<rect width="64" height="64" fill="#f3e6c2"/><g transform="translate(30 33)"><path d="M-16 0 C-8 -11 8 -11 13 0 C8 11 -8 11 -16 0Z" fill="#e0b13a" stroke="#9c7616" stroke-width="1"/><path d="M13 0 l10 -8 v16Z" fill="#d9a62c" stroke="#9c7616" stroke-width="1"/><circle cx="-8" cy="-2" r="1.8" fill="#5b4310"/><path d="M-3 -6 q4 6 0 12 M3 -6 q4 6 0 12" stroke="#b88a1c" stroke-width="1" fill="none"/></g>`,
 "黄色":`<rect width="64" height="64" fill="#f7eec4"/><g transform="translate(32 30) rotate(-12)"><path d="M0 0 C-14 -15 -18 4 -2 2 C-14 12 -4 18 0 4 C4 18 14 12 2 2 C18 4 14 -15 0 0Z" fill="#f2c118" stroke="#a07a00" stroke-width="1"/><path d="M0 -6 v14" stroke="#5a4500" stroke-width="1.6"/></g>${[[14,50],[48,52],[52,14],[12,16]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-2.4" rx="1.6" ry="2.4" fill="#e9b81a" transform="rotate(${r})"/>`).join("")}<circle r="1.2" fill="#a07a00"/></g>`).join("")}`,
 "失眠与遗忘":`<rect width="64" height="64" fill="#e3e0ef"/><path d="M12 30 C20 18 44 18 52 30 C44 42 20 42 12 30Z" fill="#fff" stroke="#5f5a85" stroke-width="1.6"/><circle cx="32" cy="30" r="7" fill="#5f5a85"/><circle cx="32" cy="30" r="3" fill="#1d1b2e"/><circle cx="34.5" cy="27.5" r="1.3" fill="#fff"/><g transform="translate(38 44) rotate(-10)"><rect x="0" y="0" width="16" height="9" rx="1.5" fill="#f6edd4" stroke="#8a7346"/><circle cx="3" cy="4.5" r="1.2" fill="#8a7346"/><path d="M6 3.5h7M6 6h5" stroke="#8a7346" stroke-width=".9"/></g>`,
 "雨":`<rect width="64" height="64" fill="#d6e2e6"/><path d="M18 30 C12 30 12 21 19 21 C20 14 30 12 34 18 C40 14 48 18 46 25 C52 26 51 31 46 31Z" fill="#8da3ad"/>${[[20,38],[28,40],[36,38],[44,40],[24,48],[32,50],[40,48]].map(([x,y])=>`<path d="M${x} ${y} l-3 7" stroke="#4d7a8c" stroke-width="2" stroke-linecap="round"/>`).join("")}`,
 "蚂蚁":`<rect width="64" height="64" fill="#f1ddd6"/><g transform="translate(32 33) rotate(-20)" fill="#a33a26"><ellipse cx="-12" cy="0" rx="6" ry="5"/><ellipse cx="0" cy="0" rx="4" ry="3.4"/><ellipse cx="12" cy="0" rx="7.5" ry="6"/><path d="M-3 -2 l-6 -9 M0 -2 l0 -10 M3 -2 l6 -9 M-3 2 l-6 9 M0 2 l0 10 M3 2 l6 9 M-16 -3 l-6 -6 M-16 -2 l-7 -1" stroke="#a33a26" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`,
 "镜子":`<rect width="64" height="64" fill="#e2e8e4"/><ellipse cx="32" cy="30" rx="14" ry="19" fill="#c9a24a"/><ellipse cx="32" cy="30" rx="11" ry="16" fill="#cfe1e4"/><path d="M25 22 l6 -5 M24 30 l12 -10" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/><rect x="29" y="48" width="6" height="10" fill="#c9a24a"/>`,
 "同一个名字":`<rect width="64" height="64" fill="#e4ebe2"/>${[[22,0],[42,6]].map(([x,o])=>`<g transform="translate(${x} ${o})"><circle cx="0" cy="22" r="7" fill="#7d8f84"/><path d="M-12 46 C-12 34 12 34 12 46Z" fill="#7d8f84"/></g>`).join("")}<rect x="10" y="44" width="44" height="12" rx="2" fill="#fbf7ee" stroke="#5c6b62"/><path d="M15 50h34" stroke="#5c6b62" stroke-width="1.4" stroke-dasharray="4 2"/>`
};
function motifIcon(n, size = 56) {
  const uid = "mi" + (++_avn);
  return `<svg class="av" viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="${n}"><clipPath id="${uid}"><circle cx="32" cy="32" r="32"/></clipPath><g clip-path="url(#${uid})">${MICON[n] || ""}</g></svg>`;
}
