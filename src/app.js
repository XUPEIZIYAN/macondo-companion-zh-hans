const $ = (s, r = document) => r.querySelector(s);
const C = Object.fromEntries(CHARS.map(c => [c.id, c]));
const VIEWS = ["overview", "lifelines", "relations", "map", "events", "chapters", "world"];
const st = { P: 20, mode: "yr", pTab: "town", place: "h-chestnut", sel: "ursula", voice: "ursula", evType: "全部", evWho: "", unlocked: {}, loc: "m-station", mapTab: "town" };

const gcol = c => `var(--g${c.gen})`;
const chip = (id, extra = "") => { const c = C[id]; return `<a class="chip pchip" href="#voices" data-sel="${id}"${extra}>${avatar(id, 20)}${c.short}</a>`; };
const chNo = n => `第${n}章`;

/* ---------- 总览 ---------- */
function renderOverview() {
  const ic = {
    lifelines:`<path d="M6 10h26M6 20h18M6 30h30" stroke-width="5" stroke-linecap="round"/><path d="M28 4v32" stroke-dasharray="3 3" stroke-width="1.5"/>`,
    relations:`<rect x="14" y="3" width="12" height="9" rx="2"/><rect x="3" y="28" width="12" height="9" rx="2"/><rect x="25" y="28" width="12" height="9" rx="2"/><path d="M20 12v8M9 28v-8h22v8" fill="none"/>`,
    map:`<path d="M20 37s-11-11-11-19a11 11 0 0 1 22 0c0 8-11 19-11 19Z" fill="none"/><circle cx="20" cy="17" r="4"/>`,
    voices:`<path d="M5 8h30v19H17l-8 7v-7H5Z" fill="none"/><path d="M11 15h18M11 21h12" fill="none"/>`,
    events:`<circle cx="9" cy="9" r="3"/><circle cx="9" cy="20" r="3"/><circle cx="9" cy="31" r="3"/><path d="M16 9h18M16 20h14M16 31h18" fill="none"/>`,
    chapters:`<path d="M20 9c-5-4-11-4-16-3v27c5-1 11-1 16 3 5-4 11-4 16-3V6c-5-1-11-1-16 3Z M20 9v27" fill="none"/>`,
    world:`<circle cx="20" cy="20" r="15" fill="none"/><path d="M5 20h30M20 5c-6 7-6 23 0 30M20 5c6 7 6 23 0 30" fill="none"/>`
  };
  const sec = [
    ["relations","书中人物","人物群像、七代家谱和每个人的第一人称自述，另有共用名字的人对照。"],
    ["lifelines","生卒对照","每个人一条进度条，从出生画到离世，全部与乌尔苏拉的一生对齐。"],
    ["map","事件地图","马孔多镇、布恩迪亚宅、真实的加勒比海岸，每件事标在发生的地方，并注明历史原型。"],
    ["events","大事年表","四十件大事的章节、估算年份、地点和在场人物，可以筛选。"],
    ["chapters","逐章导读","给没有标题的二十章起名，写梗概和每章值得留意的地方。"],
    ["world","书中意象","冰块、黄蝴蝶、猪尾巴、羊皮卷，反复出现的物件各指向什么。"]
  ];
  const lineup = ["jab","col","arc","a2","au","ab","last"];
  $("#overview").innerHTML = `
  <header class="hero">
    <p class="eyebrow">加西亚·马尔克斯　1967　范晔译本</p>
    <h1 class="htitle">百年孤独</h1>
    <p class="hsub">Cien años de soledad · 伴读</p>
    <div class="lineup">${lineup.map((id, i) => `<a href="#voices" data-sel="${id}" style="z-index:${10 - i}" title="${C[id].short}，${GEN[C[id].gen]}">${avatar(id, 76)}</a>`).join("")}</div>
  </header>
  <div class="stats">
    <div><b>7</b><span>代人</span></div><div><b>20</b><span>章</span></div><div><b>${CHARS.length}</b><span>位主要人物</span></div><div><b>${EVENTS.length}</b><span>件大事</span></div>
  </div>
  <section class="hsec">
    <div class="navgrid">${sec.map(([k, t, d]) => `<a class="ncard" href="#${k}"><svg viewBox="0 0 40 40" class="nic" aria-hidden="true">${ic[k]}</svg><h3>${t}</h3><p>${d}</p><span class="go">进入 →</span></a>`).join("")}</div>
  </section>`;
}

/* ---------- 生命线 ---------- */
function renderLifelines() {
  const yr = st.mode === "yr";
  const lo = yr ? 1810 : 0, hi = yr ? 1952 : 20, span = hi - lo;
  const cut = yr ? CHY[st.P - 1] : st.P;
  const pct = v => ((Math.min(Math.max(v, lo), hi) - lo) / span * 100);
  const uEnd = yr ? U_END_Y : U_END;
  const ticks = yr ? [1820,1840,1860,1880,1900,1920,1940].map(y => `<span style="left:${pct(y)}%">${y}</span>`).join("")
                   : Array.from({length:20}, (_, i) => `<span style="left:${pct(i + .5)}%">${i + 1}</span>`).join("");
  let hidden = 0;
  const rows = CHARS.map(c => {
    if (c.intro > st.P) { hidden++; return ""; }
    const s = yr ? c.y0 : c.s;
    const eRaw = yr ? c.y1 : c.e, last = yr ? c.lastY : c.last;
    const known = eRaw !== null && eRaw <= cut + (yr ? 0 : 0);
    const solidEnd = eRaw !== null ? Math.min(eRaw, cut) : Math.min(last, cut);
    const col = gcol(c);
    let bars = `<div class="ll-bar" style="left:${pct(s)}%;width:${Math.max(pct(solidEnd) - pct(s), .6)}%;background:${col}"></div>`;
    (yr ? c.gapsY : c.gaps || []) && (yr ? c.gapsY || [] : c.gaps || []).forEach(g => {
      const a = g[0], b = Math.min(g[1], cut); if (b > a) bars += `<div class="ll-bar gap" title="${c.gapTxt}" style="left:${pct(a)}%;width:${pct(b) - pct(a)}%;border-color:${col};color:${col}"></div>`;
    });
    if (eRaw === null && last < cut) bars += `<div class="ll-bar fade" style="left:${pct(last)}%;width:${pct(cut) - pct(last)}%;background:${col}"></div>`;
    if (known) bars += `<span class="ll-mark" style="left:${pct(eRaw)}%;color:${col}">${c.endKind === "ascend" ? "↑" : c.endKind === "leave" ? "→" : "†"}</span>`;
    // 与乌尔苏拉比较
    let cmp = "";
    const unit = yr ? "年" : "章", fmt = v => yr ? Math.round(v) : (Math.round(v * 10) / 10);
    const uAlive = cut < uEnd;
    if (c.id === "ursula") {
      cmp = known ? `<b>参照线。</b>黄色底带和虚线标出她的一生。${c.endTxt}。` : `<b>参照线。</b>读到这里她仍在世。`;
    } else {
      const bits = [c.startTxt];
      if (known || (eRaw === null && (yr ? c.lastY : c.last) <= cut)) bits.push(c.endTxt); else bits.push("读到这里仍在世");
      let k = "";
      if (yr && c.startKind === "born" && c.y0 >= U_BORN_Y + 15 && c.y0 <= U_END_Y) k += `出生时乌尔苏拉约${c.y0 - U_BORN_Y}岁。`;
      if (yr && known && c.endKind !== "leave" && c.startKind === "born" && c.y1 > c.y0) k += `享年约${c.y1 - c.y0}岁。`;
      if (known && eRaw <= uEnd) {
        k += uAlive ? `乌尔苏拉送走了${c.gen ? "这个后辈" : "这位故人"}，此时她仍在世。`.replace("这个后辈", c.gen === 1 ? "丈夫" : "这个后辈")
                    : (fmt(uEnd - eRaw) < 1 ? `<b>两人在同一年去世。</b>` : `<b>乌尔苏拉比${c.gen === 1 ? "丈夫" : "此人"}多活了${fmt(uEnd - eRaw)}${unit}。</b>`);
        if (c.gen >= 2 && c.startKind === "born") k += "从出生到离世都在她眼前。";
      } else if (!uAlive) {
        k += s >= uEnd ? "<b>登场时乌尔苏拉已经去世，两人没有交集。</b>" : `<b>乌尔苏拉去世时此人仍在</b>，两人共处${fmt(uEnd - s)}${unit}。`;
      }
      cmp = bits.join("。") + "。" + k;
    }
    return `<div class="ll-row${c.id === "ursula" ? " ref" : ""}"><div class="ll-name">${avatar(c.id, 34)}<span>${c.short}<small>${c.gen ? GEN[c.gen] + " · " : ""}${c.role}</small></span></div><div><div class="ll-track">${bars}</div></div><div class="ll-cmp">${cmp}</div></div>`;
  }).join("");
  const uPct = pct(Math.min(uEnd, cut));
  const outlived = CHARS.filter(c => c.id !== "ursula" && c.intro <= st.P && c.e !== null && c.e <= Math.min(U_END, st.P));
  const kin = outlived.filter(c => c.gen >= 2);
  $("#lifelines").innerHTML = `
  <h1>生卒对照</h1>
  <p class="lead">横轴是估算年份，推算方法见页面底部。每条横条从人物出生或登场画到离世。黄色底带是乌尔苏拉活着的时间，竖虚线是她去世的位置，所有人都与它对齐。${st.P >= 17 ? `她一共送走了 ${outlived.length} 位主要人物，其中 ${kin.length} 位是自己的子孙后辈（十七个奥雷里亚诺按一位计）。` : ""}</p>
  <div class="legend"><span><i style="background:var(--g2)"></i>在场</span><span><i style="background:repeating-linear-gradient(90deg,var(--g2) 0 3px,transparent 3px 6px)"></i>离开马孔多期间</span><span><i style="background:var(--g2);opacity:.35"></i>书中未写其死</span><span>† 去世</span><span>↑ 升天</span><span>→ 离开后不再出现</span><span><i style="background:var(--band);border:1px dashed var(--accent)"></i>乌尔苏拉在世</span></div>
  <div class="ll" style="--u:${uPct}%">
    <div class="ll-axis"><div class="sp">${yr ? "估算年份" : "章"}</div><div class="ll-ticks">${ticks}</div></div>
    ${rows}
  </div>
  ${hidden ? `<p class="locked">还有 ${hidden} 位人物在第 ${st.P} 章之后登场，已隐藏。</p>` : ""}
  <h2>关于年份</h2>
  <p>小说里几乎没有年份，时间也有意对不齐。按估算年份的视图用三个锚点推出：车站屠杀对应1928年的史实；内战以1902年的尼兰迪亚和约结束，书中说打了近二十年；乌尔苏拉去世时被认为在115到122岁之间。其余年份按人物年龄和事件先后往中间填，误差可达数年。</p>
  <p>这样排出来有两处明显对不上，正好说明作者没打算让它对上。其一，长子何塞·阿尔卡蒂奥出走时在书中是少年，按年份算却已二十出头。其二，庇拉尔·特尔内拉书中说活过了145岁，任何年表都放不下她。图中她的横条画到第20章开头她去世的时间，岁数则无从对齐。</p>`;
}

/* ---------- 关系图 ---------- */
const AR = 46, AY = -14;
function treeSVG() {
  const vis = id => C[id].intro <= st.P;
  let edges = "", nodes = "";
  const top = id => [POS[id][0], POS[id][1] + AY - AR - 4], bot = id => [POS[id][0], POS[id][1] + 80], cy = id => POS[id][1] + AY;
  UNIONS.forEach(u => {
    if (u.ch > st.P || !u.p.every(vis)) return;
    let mid;
    if (u.p.length === 1) { const b = bot(u.p[0]); mid = [b[0] + 24, b[1]]; }
    else {
      const [a, b] = u.p.map(id => POS[id]);
      if (u.diag) { const x1 = a[0] + AR * .72, y1 = a[1] + AY - AR * .72, x2 = b[0] - AR * .72, y2 = b[1] + AY + AR * .72; edges += `<path class="e ${u.type}" d="M${x1} ${y1}L${x2} ${y2}"/>`; mid = [(x1 + x2) / 2, (y1 + y2) / 2]; }
      else if (u.arc) { const y = a[1] + 80, x1 = a[0] + 20, x2 = b[0] - 24, d = 12; edges += `<path class="e ${u.type}" d="M${x1} ${y}C${x1} ${y + d * 1.34},${x2} ${y + d * 1.34},${x2} ${y}"/>`; mid = [(x1 + x2) / 2, y + d]; }
      else { const y = a[1] + AY, x1 = a[0] + AR + 6, x2 = b[0] - AR - 6; edges += `<path class="e ${u.type}" d="M${x1} ${y}L${x2} ${y}"/>`; mid = [(x1 + x2) / 2, y]; }
    }
    u.kids.forEach(([k, ch, ad]) => {
      if (ch > st.P) return;
      const t = top(k), by = t[1] - 31;
      const d = u.diag ? `M${mid[0]} ${mid[1]}L${t[0]} ${t[1]}` : `M${mid[0]} ${mid[1]}L${mid[0]} ${by}L${t[0]} ${by}L${t[0]} ${t[1]}`;
      edges += `<path class="e ${ad ? "adopt" : ""}" d="${d}"/>`;
    });
  });
  SUITORS.forEach(([a, b, ch], i) => { if (ch > st.P || !vis(a) || !vis(b)) return; const [ax] = POS[a], [bx] = POS[b];
    edges += i === 0 ? `<path class="e suitor" d="M${ax + AR + 6} ${cy(a)}L${bx - AR - 6} ${cy(b)}"/>` : `<path class="e suitor" d="M${ax} ${top(a)[1]}Q${(ax + bx) / 2} ${top(a)[1] - 70} ${bx} ${top(b)[1]}"/>`; });
  Object.keys(POS).forEach(id => {
    const c = C[id], [x, y] = POS[id];
    nodes += `<g class="node${st.sel === id ? " sel" : ""}" data-id="${id}" tabindex="0" role="button" aria-label="${c.name}">
      <circle class="ring" cx="${x}" cy="${y + AY}" r="${AR + 3}" stroke="${gcol(c)}"/>
      ${avatar(id, AR * 2, "", `x="${x - AR}" y="${y + AY - AR}"`)}
      <text x="${x}" y="${y + 54}" text-anchor="middle">${c.tree || c.short}</text><text class="sub" x="${x}" y="${y + 72}" text-anchor="middle">${c.role}</text></g>`;
  });
  const labs = [[80,1],[280,2],[480,3],[680,4],[880,5],[1080,6],[1260,7]].map(([y, g]) => `<text class="genlab" x="-62" y="${y + AY + 4}" text-anchor="start">${GEN[g]}</text>`).join("");
  return `<svg viewBox="-70 0 1590 1360" role="img" aria-label="布恩迪亚家族七代关系图">${labs}${edges}${nodes}</svg>`;
}
function detailHTML(id) {
  const c = C[id];
  if (c.intro > st.P) return `<div class="locked">这位人物在${chNo(c.intro)}登场，按你的阅读进度暂时隐藏。</div>`;
  const rows = [];
  const nm = x => C[x].intro <= st.P ? `<b>${C[x].short}</b>` : null;
  UNIONS.forEach(u => {
    if (u.ch > st.P) return;
    if (u.p.includes(id) && u.p.length === 2) { const o = nm(u.p.find(x => x !== id)); if (o) rows.push([u.type === "marriage" ? "伴侣" : u.type === "incest" ? "乱伦" : "情人", `${o}　${u.label}`]); }
    if (u.p.includes(id)) u.kids.forEach(([k, ch, ad]) => { if (ch <= st.P) rows.push([ad ? "养女" : "子女", nm(k)]); });
    u.kids.forEach(([k, ch, ad]) => { if (k === id && ch <= st.P) rows.push([ad ? "养父母" : "父母", u.p.map(nm).filter(Boolean).join(" 与 ") + (u.p.length === 1 ? "，母亲各不相同" : "")]); });
  });
  RELS.forEach(([a, b, t, d, ch]) => { if (ch <= st.P && (a === id || b === id)) { const o = nm(a === id ? b : a); if (o && !(t === "夫妻")) rows.push([t, `${o}　${d}`]); else if (o) rows.push(["相处", d]); } });
  return `<div class="card detail"><div class="dhead">${avatar(id, 96)}<div><h3>${c.name} <small style="font-family:var(--body);font-weight:400">${c.es}${c.gen ? " · " + GEN[c.gen] : ""}</small></h3>
    <p class="muted" style="font-size:13px">${c.startTxt}。${c.endTxt}。</p></div></div>
    <p>${c.desc}</p>
    <dl class="rel">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>`;
}
function renderRelations() {
  const rt = st.relTab || "people";
  const groups = [1,2,3,4,5,6,7].map(g => [GEN[g], CHARS.filter(c => c.gen === g)]).concat([["家族之外", CHARS.filter(c => c.gen === 0)]]);
  $("#relations").innerHTML = `
  <h1>书中人物</h1>
  <p class="lead">${rt === "voices" ? "左侧选一个人物，右边先是他的身份说明和与其他人的牵连，再是他的第一人称自述。自述是为伴读新写的，依据原书情节，用各人的口吻和他们当时能知道的事来讲，不是原文摘录。" : "可以按代际看人物群像，也可以看七代家谱。点任意一个人，在人物自述里查看他的身份、全部牵连和自述。"}</p>
  <div class="toolbar"><div class="seg" role="group" aria-label="切换视图"><button data-rt="people" aria-pressed="${rt === "people"}">人物群像</button><button data-rt="tree" aria-pressed="${rt === "tree"}">关系图</button><button data-rt="voices" aria-pressed="${rt === "voices"}">人物自述</button></div></div>
  ${rt === "voices" ? voicesHTML() : `${rt === "people" ? groups.map(([t, list]) => `<div class="genblock"><div class="genhead"><span>${t}</span></div><div class="genrow2">${list.map(c => `<a href="#voices" data-sel="${c.id}" class="gcard">${avatar(c.id, 76)}<b>${c.short}</b><small>${c.one}</small></a>`).join("")}</div></div>`).join("") : `
  <div class="legend"><span><svg width="34" height="8"><path class="e marriage" d="M0 4H34"/></svg> 婚姻或同居</span><span><svg width="34" height="8"><path class="e lover" d="M0 4H34"/></svg> 情人</span><span><svg width="34" height="8"><path class="e incest" d="M0 4H34"/></svg> 乱伦</span><span><svg width="34" height="8"><path class="e" d="M0 4H34"/></svg> 亲子</span><span><svg width="34" height="8"><path class="e adopt" d="M0 4H34"/></svg> 收养</span><span><svg width="34" height="8"><path class="e suitor" d="M0 4H34"/></svg> 求婚被拒</span></div>
  <div class="treebox">${treeSVG()}</div>`}
  <h2>共用名字的人</h2>
  <p class="lead">七代人只用了几个名字，读的时候最容易混。乌尔苏拉的说法是：叫奥雷里亚诺的都孤僻而头脑清醒，叫何塞·阿尔卡蒂奥的都冲动、有魄力，却带着悲剧的印记。点头像查看此人。</p>
  ${NAMESAKES.map(g => `<div class="nsg"><div class="nsh"><h3>${g.n}</h3><p>${g.d}</p></div><div class="nsl">${g.ids.map(id => `<button class="nsp" data-id="${id}">${avatar(id, 64)}<b>${C[id].short}</b><small>${C[id].gen ? GEN[C[id].gen] : C[id].role}${g.note && g.note[id] ? "<br>" + g.note[id] : ""}</small></button>`).join('<span class="nsa" aria-hidden="true">→</span>')}</div></div>`).join("")}
  <h2>几条值得单独看的线</h2>
  <div class="grid g2">
    <div class="card"><h3>乱伦的回环</h3><p>故事以一对表兄妹的婚姻和对猪尾巴的恐惧开始。此后何塞·阿尔卡蒂奥娶了养妹丽贝卡，阿尔卡蒂奥对生母起过念头，奥雷里亚诺·何塞迷恋姑妈阿玛兰妲，去罗马的何塞·阿尔卡蒂奥也忘不了她，最后是奥雷里亚诺与姨妈阿玛兰妲·乌尔苏拉。恐惧在第七代成为现实。</p></div>
    <div class="card"><h3>庇拉尔·特尔内拉这一支</h3><p>第三代的两个男孩都是她生的，第四代以下所有布恩迪亚都是她的后代，却没有一个人知道。家谱图左侧那两条粉色虚线是全家血缘的另一半来源。</p></div>
    <div class="card"><h3>没有留下后代的人</h3><p>上校唯一的婚姻没有孩子活下来，十七个私生子无一留后。阿玛兰妲终身未嫁。何塞·阿尔卡蒂奥与丽贝卡没有孩子。美人儿蕾梅黛丝升天。家族只靠阿尔卡蒂奥一条线延续下去。</p></div>
    <div class="card"><h3>被改写的身世</h3><p>阿尔卡蒂奥不知道母亲是谁。奥雷里亚诺·巴比伦被说成是篮子里漂来的弃婴，教堂的记录里查不到他。两次隐瞒都直接导向了乱伦的危险。</p></div>
  </div>`}`;
  $("#relations").querySelectorAll("[data-rt]").forEach(b => b.onclick = () => { st.relTab = b.dataset.rt; const want = st.relTab === "voices" ? "#voices" : "#relations"; if (location.hash !== want) location.hash = want; else renderRelations(); });
  $("#relations").querySelectorAll("[data-v]").forEach(b => b.onclick = () => { st.voice = b.dataset.v; renderRelations(); const m = $(".vmain"); if (m && m.getBoundingClientRect().top < 0) m.scrollIntoView({ behavior: "smooth" }); });
  const go = id => { st.voice = id; st.relTab = "voices"; if (location.hash !== "#voices") location.hash = "#voices"; else { renderRelations(); scrollTo(0, 0); } };
  $("#relations").querySelectorAll("[data-id]").forEach(n => { n.onclick = () => go(n.dataset.id); n.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(n.dataset.id); } }; });
}

/* ---------- 自述 ---------- */
function voicesHTML() {
  const id = C[st.voice] ? st.voice : "ursula", v = VOICES.find(x => x.who === id);
  const groups = [1,2,3,4,5,6,7].map(g => [GEN[g], CHARS.filter(c => c.gen === g)]).concat([["家族之外", CHARS.filter(c => c.gen === 0)]]);
  const list = groups.map(([t, cs]) => `<div class="vgh">${t}</div>` + cs.map(c => `<button class="vitem" data-v="${c.id}" aria-pressed="${c.id === id}">${avatar(c.id, 30)}<span>${c.short}</span></button>`).join("")).join("");
  return `<div class="vwrap">
    <nav class="vlist" aria-label="人物">${list}</nav>
    <div class="vmain">
      ${detailHTML(id)}
      ${v ? `<article class="voice"><small>第一人称自述　讲到${chNo(v.ch)}</small><h3>${v.title}</h3>${v.p.map(t => `<p>${t}</p>`).join("")}<div class="blind"><b>这个视角看不到的：</b>${v.blind}</div></article>` : ""}
    </div>
  </div>`;
}

/* ---------- 年表 ---------- */
const TYPES = ["全部", "家族", "战争", "香蕉公司", "奇迹", "外来者", "死亡"];
const TCOL = { 家族: "var(--g1)", 战争: "var(--danger)", 香蕉公司: "var(--g6)", 奇迹: "var(--g3)", 外来者: "var(--g2)", 死亡: "var(--g0)" };
function renderEvents() {
  const list = EVENTS.map((e, i) => ({ ...e, i })).sort((a, b) => a.ch - b.ch || a.i - b.i);
  const vis = list.filter(e => (st.evType === "全部" || e.type === st.evType) && (!st.evWho || e.who.includes(st.evWho)));
  const whoOpts = CHARS.filter(c => EVENTS.some(e => e.who.includes(c.id))).map(c => `<option value="${c.id}"${st.evWho === c.id ? " selected" : ""}>${c.short}</option>`).join("");
  const byCh = []; vis.forEach(e => { const g = byCh[byCh.length - 1]; if (g && g.ch === e.ch) g.es.push(e); else byCh.push({ ch: e.ch, es: [e] }); });
  $("#events").innerHTML = `
  <h1>大事年表</h1>
  <p class="lead">按章节先后排列，同一章的事件放在一个框里。第2章的两件事是倒叙，实际发生在第1章之前。年份是估算，推算方法见生卒对照页面。黄色竖线标出的段落是对应的史实。点“在地图上看”跳到事件地图。</p>
  <div class="toolbar">
    <div>${TYPES.map(t => `<button class="chip" data-t="${t}" aria-pressed="${st.evType === t}">${t}</button>`).join("")}</div>
    <label for="evwho" class="muted" style="font-size:13px">在场人物 <select id="evwho" class="btn"><option value="">所有人</option>${whoOpts}</select></label>
  </div>
  <p class="muted" style="font-size:13px">显示 ${vis.length} 件。</p>
  ${byCh.map(g => `<section class="evg"><div class="evg-ch"><b>${chNo(g.ch)}</b><span>${CHAPTERS[g.ch - 1].t}</span></div><div class="evg-list">${g.es.map(e => `<div class="evi"><h3>${e.t}<span class="type" style="color:${TCOL[e.type]}">${e.type}</span></h3><div class="ev-meta">${e.y}　地点：${e.place}　${(e.loc || []).map(l => `<a href="#map" data-loc="${l}">在地图上看${(e.loc.length > 1) ? "：" + LOCS[l].n : ""}</a>`).join("　")}</div><p>${e.d}</p>${e.h ? `<p class="hist">${e.h}</p>` : ""}<div>${e.who.map(w => chip(w)).join("")}</div></div>`).join("")}</div></section>`).join("") || '<p class="locked">没有符合条件的事件。</p>'}`;
  $("#events").querySelectorAll("[data-t]").forEach(b => b.onclick = () => { st.evType = b.dataset.t; renderEvents(); });
  $("#evwho").onchange = e => { st.evWho = e.target.value; renderEvents(); };
}

/* ---------- 章节 ---------- */
function renderChapters() {
  $("#chapters").innerHTML = `
  <h1>逐章导读</h1>
  <p class="lead">原书二十章都没有标题，下面的章名是为方便记忆起的。每章给出梗概、主要人物和一处值得留意的地方。</p>
  ${CHAPTERS.map((c, i) => i + 1 > st.P ? `<div class="chap unread"><div class="n">${i + 1}</div><div><h3 class="muted">未读</h3><p class="muted">调整左侧的阅读进度后显示。</p></div></div>` :
    `<div class="chap"><div class="n">${i + 1}</div><div><h3>${c.t}</h3><p>${c.s}</p><p class="watch"><b>留意：</b>${c.w}</p><div>${c.who.map(w => chip(w)).join("")}</div></div></div>`).join("")}`;
}

/* ---------- 地点 史实 意象 ---------- */
function renderWorld() {
  const chips = arr => arr.map(n => `<span class="chip">${n}</span>`).join("");
  $("#world").innerHTML = `
  <h1>书中意象</h1>
  <p class="lead">书中反复出现的物件和现象。每条后面的数字是它出现的主要章节。地点及其历史原型见事件地图。</p>
  <div class="grid g2">${MOTIFS.map(m => `<div class="card mcard">${motifIcon(m.n, 64)}<div><h3>${m.n}</h3><p>${m.d}</p><div>${chips(m.ch)}</div></div></div>`).join("")}</div>
  <footer><b>资料来源</b><ul>${SOURCES.map(s => `<li>${s[1] ? `<a href="${s[1]}">${s[0]}</a>` : s[0]}</li>`).join("")}</ul><p>人物、情节与章节位置依据原书整理。史实部分参考上列网页。年份为本站估算。</p></footer>`;
}

/* ---------- 框架 ---------- */
const R = { map: renderMap, overview: renderOverview, lifelines: renderLifelines, relations: renderRelations, events: renderEvents, chapters: renderChapters, world: renderWorld };
function route() {
  let h = location.hash.replace("#", "");
  if (h === "voices") { st.relTab = "voices"; h = "relations"; } else if (h === "relations" && st.relTab === "voices") st.relTab = "people";
  const v = VIEWS.includes(h) ? h : "overview";
  VIEWS.forEach(x => { $("#" + x).classList.toggle("on", x === v); });
  document.body.classList.toggle("home", v === "overview");
  document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#" + v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  R[v]();
  return v;
}
document.addEventListener("click", e => { const a = e.target.closest("[data-sel]"); if (a) { st.sel = a.dataset.sel; st.voice = a.dataset.sel; if (a.getAttribute("href") === "#voices" && location.hash === "#voices") { e.preventDefault(); route(); scrollTo(0, 0); } } const l = e.target.closest("a[data-loc]"); if (l) { st.loc = l.dataset.loc; st.mapTab = l.dataset.loc[0] === "r" ? "region" : "town"; } });
window.addEventListener("hashchange", () => { route(); scrollTo(0, 0); });
const fitSide = () => document.documentElement.style.setProperty("--sideh", $(".side").offsetHeight + "px");
addEventListener("resize", fitSide);
route(); fitSide();
