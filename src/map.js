/* ---------- 事件地图 ---------- */
const RP = (lat, lon) => [(lon + 75.5) / 4.1 * 1000, (12.55 - lat) / 2.7 * 671];
const WP = (lat, lon) => [(lon + 180) / 360 * 1000, (80 - lat) / 138 * 383];
const TOWN = { "m-house":[330,160], "m-plaza":[330,295], "m-river":[92,240], "m-cemetery":[150,440], "m-rebhouse":[258,440], "m-crespi":[452,335],
  "m-theater":[192,300], "m-petra":[452,440], "m-station":[300,522], "m-company":[470,588], "m-bookstore":[440,135], "m-pilar":[535,215], "m-catarino":[452,262],
  "h-workshop":[960,135], "h-chestnut":[820,292], "h-corridor":[772,378], "h-melq":[960,195], "h-bath":[960,380], "h-kitchen":[720,452], "h-garden":[887,505] };
const evAt = id => EVENTS.map((e, i) => ({ ...e, i })).filter(e => (e.loc || []).includes(id)).sort((a, b) => a.ch - b.ch || a.i - b.i);
function evMarker(id, x, y, lab, side) { const n = evAt(id).length; return n ? marker(id, x, y, lab, side, n, st.loc === id, "loc") : ""; }
function marker(id, x, y, lab, side, n, sel, kind) {
  const tx = side === "l" ? x - 15 : x + 15, anc = side === "l" ? "end" : "start";
  return `<g class="mk${sel ? " sel" : ""}" data-${kind}="${id}" tabindex="0" role="button" aria-label="${LOCS[id].n}，${n}${kind === "loc" ? "件事" : "章"}">
    <circle cx="${x}" cy="${y}" r="${sel ? 13 : 11}"/><text class="mkn" x="${x}" y="${y + 4}">${n}</text>
    <text class="mkl" x="${tx}" y="${y + 4}" text-anchor="${anc}">${lab || LOCS[id].n}</text></g>`;
}
function townSVG(mk = evMarker) {
  const labL = { "m-cemetery":"l", "m-river":"r", "m-theater":"l", "h-kitchen":"r", "h-workshop":"l", "h-melq":"l", "h-bath":"l" };
  let s = `<svg viewBox="0 0 1000 640" role="img" aria-label="马孔多镇与布恩迪亚宅示意图">
  <rect width="1000" height="640" fill="var(--land)"/>
  <path d="M70 0 C125 120 40 240 92 360 C135 460 60 560 104 640" stroke="var(--water)" stroke-width="26" fill="none"/>
  ${[[78,60],[96,150],[70,230],[104,330],[96,420],[86,520]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="var(--surface)"/>`).join("")}
  <g stroke="var(--line)" stroke-width="10" fill="none" stroke-linecap="round"><path d="M160 100 H600 M160 230 H600 M160 380 H600 M230 60 V500 M410 60 V500 M520 60 V500"/></g>
  <rect x="270" y="122" width="120" height="76" rx="4" fill="var(--surface)" stroke="var(--g1)" stroke-width="2"/>
  <rect x="268" y="250" width="124" height="90" rx="4" fill="var(--surface)" stroke="var(--line)"/><path d="M330 258 v14 M324 264 h12" stroke="var(--muted)" stroke-width="2"/><text class="tlab" x="330" y="333" text-anchor="middle">广场</text>
  <rect x="100" y="410" width="90" height="70" fill="var(--surface)" stroke="var(--line)"/>${[[118,428],[140,450],[162,428],[118,466],[162,466]].map(([x,y])=>`<path d="M${x} ${y-6}v12M${x-4} ${y-2}h8" stroke="var(--muted)" stroke-width="1.4"/>`).join("")}
  <g stroke="var(--ink)" stroke-width="2.5"><path d="M0 522 H620"/></g><g stroke="var(--ink)" stroke-width="1.5">${Array.from({length:31},(_,i)=>`<path d="M${i*20+4} 516 v12"/>`).join("")}</g>
  <text class="tlab" x="590" y="512" text-anchor="end">铁路</text>
  <rect x="360" y="545" width="235" height="85" rx="4" fill="none" stroke="var(--g6)" stroke-dasharray="5 4" stroke-width="1.6"/>
  ${[[385,600],[420,575],[455,610],[510,575],[550,605]].map(([x,y])=>`<path d="M${x-10} ${y} h20 v-10 l-10 -7 l-10 7Z" fill="var(--surface)" stroke="var(--g6)"/>`).join("")}
  <path d="M390 160 C470 160 560 130 640 110" stroke="var(--g1)" stroke-dasharray="4 4" fill="none"/>
  <text class="tlab" x="170" y="40" text-anchor="start">马孔多镇（示意）</text>
  <rect x="640" y="60" width="345" height="540" fill="var(--surface)" stroke="var(--g1)" stroke-width="2"/>
  <text class="tlab" x="650" y="48" text-anchor="start">布恩迪亚宅平面（依书中描写推想）</text>
  ${[["客厅",650,70,100,80],["饭厅",755,70,100,80],["作坊",860,70,115,80],["卧室",650,160,90,240],["梅尔基亚德斯的房间",900,160,75,110],["浴室",900,280,75,120],["厨房",650,410,140,80],["",800,410,175,180]].map(([t,x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--bg)" stroke="var(--line)"/>${t&&!["作坊","梅尔基亚德斯的房间","浴室","厨房"].includes(t)?`<text class="tlab" x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle">${t}</text>`:""}`).join("")}
  <rect x="750" y="160" width="140" height="240" fill="var(--band)" stroke="var(--line)"/><rect x="760" y="170" width="120" height="220" fill="var(--land)" stroke="var(--accent)" stroke-dasharray="3 3"/>
  <circle cx="820" cy="292" r="30" fill="var(--g1)" opacity=".3"/><circle cx="805" cy="282" r="18" fill="var(--g1)" opacity=".35"/>
  <rect x="800" y="410" width="175" height="180" fill="var(--land)" stroke="var(--line)"/>${[[830,440],[950,450],[840,560],[940,565]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#c9506a" opacity=".55"/>`).join("")}
  `;
  Object.entries(TOWN).forEach(([id, [x, y]]) => s += mk(id, x, y, {"h-melq":"梅尔基亚德斯的房间","h-bath":"浴室","h-workshop":"作坊"}[id] || null, labL[id] || "r"));
  return s + "</svg>";
}
function regionSVG(mk = evMarker) {
  const P = RP, lab = (t, la, lo, c = "rlab") => { const [x, y] = P(la, lo); return `<text class="${c}" x="${x}" y="${y}">${t}</text>`; };
  const dot = (t, la, lo) => { const [x, y] = P(la, lo); return `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--muted)"/><text class="rlab sm" x="${x + 7}" y="${y + 4}" text-anchor="start">${t}</text>`; };
  const route = [[11.544,-72.907],[11.0,-72.98],[10.5,-73.3],[10.36,-73.85],[10.592,-74.19]].map(p => P(...p).map(v => v.toFixed(0)).join(" "));
  const [sx, sy] = P(10.85, -73.7), [lx, ly] = P(10.85, -74.45);
  const riv = [[11.1,-74.85],[10.7,-74.83],[10.3,-74.9],[9.85,-74.82]].map(p => P(...p).map(v => v.toFixed(0)).join(" "));
  const off = { "r-galleon":"r", "r-riohacha":"r", "r-manaure":"r", "r-aracataca":"r", "r-cienaga":"l", "r-neerlandia":"r", "r-swamp":"l", "r-zone":"l", "r-trek":"r", "r-interior":"r" };
  let s = `<svg viewBox="0 0 1000 671" role="img" aria-label="哥伦比亚加勒比海岸地图">
  <rect width="1000" height="671" fill="var(--water)"/>
  <path d="${GEO_REGION}" fill="var(--land)" stroke="var(--muted)" stroke-width=".6" fill-rule="evenodd"/>
  <ellipse cx="${sx}" cy="${sy}" rx="128" ry="96" fill="var(--g7)" opacity=".18"/><ellipse cx="${sx}" cy="${sy}" rx="70" ry="52" fill="var(--g7)" opacity=".2"/>
  ${lab("圣玛尔塔内华达山脉", 10.86, -73.7, "rlab mt")}
  <ellipse cx="${lx}" cy="${ly}" rx="34" ry="30" fill="var(--water)"/>
  <path d="M${riv.join("L")}" stroke="var(--water)" stroke-width="5" fill="none"/>${lab("马格达莱纳河", 10.25, -75.15, "rlab sm")}
  <path d="M${route.join("L")}" stroke="var(--g1)" stroke-width="2.4" stroke-dasharray="7 5" fill="none"/>
  ${lab("加勒比海", 12.25, -74.3, "rlab sea")}${lab("委内瑞拉", 10.3, -71.9, "rlab cty")}${lab("哥伦比亚", 10.1, -73.1, "rlab cty")}
  ${dot("圣玛尔塔", 11.241, -74.199)}${dot("巴兰基亚", 10.964, -74.796)}`;
  Object.keys(LOCS).filter(k => k[0] === "r").forEach(id => { const L = LOCS[id], [x, y] = P(L.lat, L.lon); s += mk(id, x, y, L.n + (L.off ? "（" + L.off + "）" : ""), off[id]); });
  const [ix, iy] = P(9.92, -74.07); s += `<path d="M${ix} ${iy + 14} v16 m-6 -7 l6 7 l6 -7" stroke="var(--accent)" stroke-width="2" fill="none"/>`;
  return s + `<text class="rlab sm" x="990" y="662" text-anchor="end">海岸线：Natural Earth 1:10m</text></svg>`;
}
function worldSVG() {
  let s = `<svg viewBox="0 0 1000 383" role="img" aria-label="世界地图"><rect width="1000" height="383" fill="var(--water)"/><path d="${GEO_WORLD}" fill="var(--land)"/>`;
  const [mx, my] = WP(10.6, -74.2);
  const side = { "巴黎":"l", "加泰罗尼亚":"l", "布鲁塞尔":"l", "罗马":"r", "克拉科夫":"r" }, dy = { "巴黎":-6, "布鲁塞尔":-16, "加泰罗尼亚":6, "罗马":8, "克拉科夫":-10 };
  WORLD.forEach(w => { const [x, y] = WP(w.lat, w.lon); if (!w.home) s += `<path d="M${mx} ${my} Q${(mx + x) / 2} ${Math.min(my, y) - 60} ${x} ${y}" stroke="var(--accent)" stroke-width="1.2" fill="none" opacity=".7"/>`; });
  WORLD.forEach(w => { const [x, y] = WP(w.lat, w.lon), l = side[w.n] === "l"; s += `<circle cx="${x}" cy="${y}" r="${w.home ? 6 : 4}" fill="${w.home ? "var(--g1)" : "var(--accent)"}" stroke="var(--ink)" stroke-width=".8"/><text class="rlab sm" x="${x + (l ? -8 : 8)}" y="${y + 4 + (dy[w.n] || 0)}" text-anchor="${l ? "end" : "start"}">${w.n}</text>`; });
  return s + `</svg>`;
}
function locPanel() {
  const L = LOCS[st.loc], evs = evAt(st.loc);
  return `<div class="card locp"><h3>${L.n}</h3><p>${L.d}</p>${L.h ? `<p class="hist"><b>史实：</b>${L.h}</p>` : ""}
  ${evs.length ? `<div class="locev">${evs.map(e => `<div class="lev"><span class="chno">${chNo(e.ch)}</span><div><b>${e.t}</b><p>${e.d}</p><div>${e.who.map(w => chip(w)).join("")}</div></div></div>`).join("")}</div>` : `<p class="muted">这里没有收录单独的事件。</p>`}</div>`;
}
function renderMap() {
  const tab = st.mapTab, ids = Object.keys(LOCS).filter(k => (tab === "region" ? k[0] === "r" : k[0] !== "r") && evAt(k).length);
  if (tab !== "world" && !ids.includes(st.loc)) st.loc = tab === "region" ? "r-cienaga" : "m-station";
  $("#map").innerHTML = `
  <h1>事件地图</h1>
  <p class="lead">马孔多是虚构的，但它有一个真实的位置：哥伦比亚加勒比海岸的香蕉区。第一张图画的是镇子和布恩迪亚宅，依书中描写推想布局；第二张是真实的海岸线，标出小说地名与现实原型；第三张是人物离开马孔多后去过的地方。圆点里的数字是在那里发生的大事数量，点开查看。</p>
  <div class="toolbar"><div class="seg" role="group" aria-label="地图">
    <button data-tab="town" aria-pressed="${tab === "town"}">马孔多镇与布恩迪亚宅</button><button data-tab="region" aria-pressed="${tab === "region"}">哥伦比亚加勒比海岸</button><button data-tab="world" aria-pressed="${tab === "world"}">马孔多之外</button></div></div>
  <div class="mapbox">${tab === "town" ? townSVG() : tab === "region" ? regionSVG() : worldSVG()}</div>
  ${tab === "world" ? `<div class="grid g2" style="margin-top:14px">${WORLD.filter(w => !w.home).map(w => `<div class="card wcard">${avatar(w.who, 48)}<div><h3>${w.n}</h3><p>${w.d}</p></div></div>`).join("")}</div>` :
  `<div class="toolbar">${ids.map(id => `<button class="chip" data-loc="${id}" aria-pressed="${st.loc === id}">${LOCS[id].n}<span class="cnt">${evAt(id).length}</span></button>`).join("")}</div>${locPanel()}`}`;
  $("#map").querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { st.mapTab = b.dataset.tab; renderMap(); });
  const pick = id => { st.loc = id; renderMap(); const p = $(".locp"); if (p && p.getBoundingClientRect().top > innerHeight - 60) p.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  $("#map").querySelectorAll("[data-loc]").forEach(n => { n.onclick = e => { e.preventDefault(); pick(n.dataset.loc); }; n.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(n.dataset.loc); } }; });
}

/* ---------- 地点（世界页里的地图） ---------- */
const PKEY = { "栗树":"h-chestnut", "梅尔基亚德斯的房间":"h-melq", "金银器作坊":"h-workshop", "秋海棠长廊":"h-corridor", "墓地对面的房子":"m-rebhouse",
  "卡塔利诺的店":"m-catarino", "火车站":"m-station", "香蕉公司住宅区":"m-company", "加泰罗尼亚智者的书店":"m-bookstore", "里奥阿查":"r-riohacha",
  "西班牙大帆船":"r-galleon", "尼兰迪亚":"r-neerlandia", "内陆高原的城市":"r-interior" };
const PBY = Object.fromEntries(PLACES.map(p => [PKEY[p.n], p]));
const pMarker = (id, x, y, lab, side) => PBY[id] ? marker(id, x, y, PBY[id].n, side, PBY[id].ch.length, st.place === id, "place") : "";
function placesBlock() {
  const tab = st.pTab, ids = Object.keys(PBY).filter(k => tab === "region" ? k[0] === "r" : k[0] !== "r");
  if (!ids.includes(st.place)) st.place = ids[0];
  const p = PBY[st.place];
  return `<div class="toolbar"><div class="seg" role="group" aria-label="地点地图">
    <button data-ptab="town" aria-pressed="${tab === "town"}">马孔多镇与布恩迪亚宅</button><button data-ptab="region" aria-pressed="${tab === "region"}">哥伦比亚加勒比海岸</button></div>
    <span class="muted" style="font-size:13px">圆点里的数字是这个地点出现的主要章节数，点开查看</span></div>
  <div class="placewrap">
    <div class="mapbox">${tab === "town" ? townSVG(pMarker) : regionSVG(pMarker)}</div>
    <div class="card placep" id="placep"><p class="eyebrow2">${p.k}</p><h3>${p.n}</h3><p>${p.d}</p>
      <h4>出现在这些章节</h4>
      ${p.ch.map(n => `<a class="pch" href="#chapters"><span class="chno">${chNo(n)}</span><span><b>${CHAPTERS[n - 1].t}</b><small>${CHAPTERS[n - 1].s}</small></span></a>`).join("")}
    </div>
  </div>`;
}
function bindPlaces(root) {
  root.querySelectorAll("[data-ptab]").forEach(b => b.onclick = () => { st.pTab = b.dataset.ptab; renderWorld(); });
  const pick = id => { st.place = id; renderWorld(); const p = $("#placep"); if (p && p.getBoundingClientRect().top > innerHeight - 60) p.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  root.querySelectorAll("[data-place]").forEach(n => { n.onclick = () => pick(n.dataset.place); n.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(n.dataset.place); } }; });
}
