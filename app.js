/* jam your 2027 · made with jammie (an experiment for jammie's builder challenge) */
const CFG = Object.assign({
  APP_URL: "https://jam-your-2027.vercel.app",
  WAITLIST_URL: "https://jammie.ai/?utm_source=jam-your-2027&utm_medium=web-app&utm_campaign=nextbet-tumkur",
  TRACK_URL: "/api/t"
}, window.SPREAD_CONFIG || {});
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const G = window.gsap;
if (G && window.SplitText) G.registerPlugin(window.SplitText);
const MOTION = !!G && !RM;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = v => String(v || "").replace(/\s+/g, " ").trim().slice(0, 24);

/* ---------- the 5 questions (all about the brand: jammie's world) ---------- */
const Q = [
  { k: "cat", t: "what do you sell?", o: [
    { v: "skin", l: "skincare & beauty", c: "#f28aa0", f: "rose & retinol" },
    { v: "food", l: "food & drinks", c: "#f2a23a", f: "masala mango" },
    { v: "fashion", l: "fashion & accessories", c: "#d46bb0", f: "cotton candy" },
    { v: "home", l: "home & living", c: "#caa06a", f: "vanilla oak" },
    { v: "fit", l: "fitness & wellness", c: "#a3243b", f: "beetroot burn" },
    { v: "pets", l: "pet care", c: "#b9773a", f: "peanut butter wag" } ] },
  { k: "ch", t: "where do most sales come from?", o: [
    { v: "reel", l: "instagram & reels", c: "#e1306c" },
    { v: "ads", l: "meta & google ads", c: "#2f6fe0" },
    { v: "mkt", l: "amazon & marketplaces", c: "#ff9900" },
    { v: "site", l: "our own website", c: "#2f7d4a" },
    { v: "wom", l: "offline & word of mouth", c: "#7a4bc2" } ] },
  { k: "y26", t: "your 2026 in one word?", o: [
    { v: "launch", l: "launched", c: "#ffcf3f" },
    { v: "grew", l: "grew", c: "#5fbf6f" },
    { v: "surv", l: "survived", c: "#8a8a8a" },
    { v: "piv", l: "pivoted", c: "#39b3c6" } ] },
  { k: "dream", t: "the 2027 dream?", o: [
    { v: "crore", l: "our first ₹1 crore", c: "#e8b64a" },
    { v: "x10", l: "10x the orders", c: "#e2553a" },
    { v: "cult", l: "a cult following", c: "#c2185b" },
    { v: "global", l: "go global", c: "#2456c8" },
    { v: "shelf", l: "shelves in real stores", c: "#6b4a2e" } ] },
  { k: "pain", t: "what eats your week?", o: [
    { v: "content", l: "making content", c: "#ff8fa3" },
    { v: "fatigue", l: "ads that stop working", c: "#4a6fe0" },
    { v: "repeat", l: "customers who never come back", c: "#9b6b43" },
    { v: "all", l: "honestly? everything", c: "#1e1412" } ] }
];

/* ---------- the 6 brand types (what you flex) ---------- */
const TYPES = {
  reel: { n: "the reel machine", flex: "your reels do the selling while you sleep.", fore: "one reel does a month of ads’ work.", w: { reel: 3, content: 1, launch: 1, cult: 1, fashion: 1, skin: 1 } },
  cult: { n: "the cult brand", flex: "people don’t buy from you. they join you.", fore: "customers start making content for you.", w: { wom: 3, cult: 3, repeat: 1, site: 1 } },
  sniper: { n: "the ad sniper", flex: "you find the winning ad before lunch.", fore: "a fresh winner before the old ad tires.", w: { ads: 3, fatigue: 2, x10: 1, crore: 1 } },
  monster: { n: "the marketplace monster", flex: "you own the search bar.", fore: "page one for every search that matters.", w: { mkt: 3, x10: 2, shelf: 1, global: 1, food: 1, pets: 1 } },
  compounder: { n: "the quiet compounder", flex: "slow? no. compounding.", fore: "repeat orders start paying the bills.", w: { site: 3, repeat: 2, grew: 1, crore: 1, home: 1 } },
  comeback: { n: "the comeback kid", flex: "2026 tried. you’re still here.", fore: "the comeback post writes itself.", w: { surv: 3, piv: 3, all: 1, fit: 1 } }
};
const DREAM = { crore: "first ₹1 crore: pencilled in.", x10: "10x orders: warehouse, brace yourself.", cult: "cult following: merch drop pending.", global: "going global: passport ready.", shelf: "real shelves: store launch loading." };
const DRAFT = {
  skin: b => `${b}: skin so good, people ask which filter.`,
  food: b => `one bite of ${b} and your diet asks for a cheat day.`,
  fashion: b => `wore ${b} once. got asked “where’s it from?” all day.`,
  home: b => `${b}: the corner of your home that gets photographed.`,
  fit: b => `your 6am self will thank your 11pm ${b} order.`,
  pets: b => `your dog has opinions. ${b} is one of them.`
};

/* ---------- counting every step (anonymous counts only) ---------- */
const qs = new URLSearchParams(location.search);
const from = qs.get("c") ? "share" : (qs.get("utm_source") || "direct");
const sid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random())).slice(0, 12);
function track(e, extra) {
  if (!CFG.TRACK_URL) return;
  const body = JSON.stringify(Object.assign({ e, src: from, sid }, extra || {}));
  try { if (!(navigator.sendBeacon && navigator.sendBeacon(CFG.TRACK_URL, new Blob([body], { type: "application/json" })))) fetch(CFG.TRACK_URL, { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {}); } catch (_) {}
}

/* ---------- challenge links: ?c=<brand,type> drops a friend straight into the game ---------- */
const b64 = { enc: o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  dec: s => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch (_) { return null; } } };
let challenger = qs.get("c") ? b64.dec(qs.get("c")) : null;
if (challenger && !(TYPES[challenger.t] && typeof challenger.b === "string")) challenger = null;
if (challenger) {
  const nb = clean(challenger.b) || "a brand";
  $("#chal").hidden = false;
  $("#chalTxt").innerHTML = `<b>${esc(nb)}</b> got “${esc(TYPES[challenger.t].n)}” for 2027. what does your brand get?`;
}

/* ---------- the 3D jar ---------- */
let jar = null;
const jarReady = (async () => {
  try { const m = await import("./vendor/jar3d.min.js"); jar = m.mount($("#jar"), { speed: .45, label: "your brand", level: .14 }); } catch (_) {}
  if (!jar) { $("#jar").hidden = true; $(".jarFallback").hidden = false; }
  document.fonts && document.fonts.ready.then(() => jar && jar.repaint());
})();

/* ---------- step 0: the name goes on the jar as you type ---------- */
const brandIn = $("#brand");
let labelT;
brandIn.addEventListener("input", () => { clearTimeout(labelT); labelT = setTimeout(() => jar && jar.setLabel(clean(brandIn.value) || "your brand"), 60); });
let typedOnce = false;
brandIn.addEventListener("input", () => { if (!typedOnce) { typedOnce = true; track("type"); jar && jar.pop(); } }, { once: false });

/* ---------- motion helpers ---------- */
const splits = new Map();
function unsplit(el) { const st = splits.get(el); if (st) { st.revert(); splits.delete(el); } }
function split(el, type) { unsplit(el); const st = new SplitText(el, type === "chars" ? { type: "chars", mask: "chars" } : { type: "lines,words", mask: "lines" }); splits.set(el, st); return st; }
function enter(el) {
  el.hidden = false;
  if (!MOTION) return;
  const h = el.querySelector(".hd");
  if (h && window.SplitText) { const st = split(h); G.from(st.words, { yPercent: 110, duration: .55, stagger: .03, ease: "expo.out" }); }
  G.fromTo(el, { y: 26, opacity: 0, rotate: .6 }, { y: 0, opacity: 1, rotate: 0, duration: .45, ease: "expo.out" });
  G.from(el.querySelectorAll(".chip"), { y: 18, opacity: 0, duration: .35, stagger: .04, ease: "back.out(2)", delay: .08 });
}
function leave(el, dir = -1) {
  return new Promise(res => {
    if (!MOTION) { el.hidden = true; return res(); }
    G.to(el, { x: dir * 60, opacity: 0, duration: .22, ease: "power2.in", onComplete: () => { el.hidden = true; G.set(el, { clearProps: "all" }); res(); } });
  });
}

/* ---------- the flow ---------- */
let brand = "", step = 0, ans = {}, t0 = 0;
function pips() { $("#pips").innerHTML = Q.map((_, i) => `<i class="${i < step ? "on" : i === step ? "now" : ""}"></i>`).join(""); }
function renderQ() {
  const q = Q[step];
  $("#qtab").textContent = `question ${step + 1} of ${Q.length}`;
  unsplit($("#qtitle")); $("#qtitle").textContent = q.t;
  $("#chips").innerHTML = q.o.map(o => `<button class="chip" data-v="${o.v}"><span class="dot" style="background:${o.c}"></span>${esc(o.l)}</button>`).join("");
  pips();
}
$("#p0").addEventListener("submit", async e => {
  e.preventDefault();
  brand = clean(brandIn.value) || "your brand";
  jar && jar.setLabel(brand); jar && jar.open(true); jar && jar.speed(.25);
  ans = {}; step = 0; t0 = performance.now();
  track("start");
  brandIn.blur();
  await leave($("#p0"));
  renderQ(); enter($("#pq"));
});
$("#chips").addEventListener("click", async e => {
  const b = e.target.closest(".chip"); if (!b || b.disabled) return;
  $$("#chips .chip").forEach(c => c.disabled = true);
  b.classList.add("picked");
  const q = Q[step], o = q.o.find(x => x.v === b.dataset.v);
  ans[q.k] = o.v;
  if (jar) { jar.drop(o.c, step % 2 ? "cube" : "berry"); setTimeout(() => { jar.fill(.14 + (step + 1) * .16); if (q.k === "cat") jar.color(mix("#d7192f", o.c, .55)); }, 420); }
  await new Promise(r => setTimeout(r, MOTION ? 330 : 60));
  step++;
  if (step < Q.length) { await leave($("#pq")); renderQ(); enter($("#pq")); }
  else reveal();
});
$("#qback").addEventListener("click", async () => {
  if (step === 0) { await leave($("#pq"), 1); jar && jar.open(false); enter($("#p0")); return; }
  step--; await leave($("#pq"), 1); renderQ(); enter($("#pq"));
});
function mix(a, b, t) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); }

/* ---------- scoring ---------- */
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function typeFor(a) {
  let best = "reel", bs = -1; const keys = Object.keys(TYPES), seed = hash(brand);
  keys.forEach((k, i) => { const w = TYPES[k].w; let s = 0; Object.values(a).forEach(v => { s += w[v] || 0; }); s += ((seed >> i) & 1) * .1; if (s > bs) { bs = s; best = k; } });
  return best;
}
function facts(a) {
  const j = n => ((hash(brand + n) % 9) - 4);
  const cl = v => Math.max(52, Math.min(99, Math.round(v)));
  const hook = { reel: 92, ads: 88, wom: 74, site: 71, mkt: 73 }[a.ch] + (a.y26 === "launch" ? 3 : 0);
  const content = (a.pain === "content" ? 61 : 80) + (a.ch === "reel" ? 10 : 0);
  const repeat = ({ wom: 93, site: 88, mkt: 70, ads: 72, reel: 78 }[a.ch]) - (a.pain === "repeat" ? 20 : 0);
  const stamina = a.pain === "fatigue" ? 58 : ({ ads: 90, reel: 79 }[a.ch] || 76);
  const chaos = { surv: 99, piv: 97, launch: 94, grew: 86 }[a.y26] - (a.pain === "all" ? 0 : 2);
  const list = [["hook power", cl(hook + j(1))], ["content engine", cl(content + j(2))], ["repeat love", cl(repeat + j(3))], ["ad stamina", cl(stamina + j(4))], ["chaos tolerance", cl(chaos + j(5))]];
  const low = list.slice(0, 4).reduce((m, x) => x[1] < m[1] ? x : m);
  return { list, low: low[0] };
}

/* ---------- reveal ---------- */
let R = null;
async function reveal() {
  const tk = typeFor(ans), T = TYPES[tk], cat = Q[0].o.find(o => o.v === ans.cat), F = facts(ans);
  const secs = (performance.now() - t0) / 1000;
  R = { brand, tk, T, cat, F, secs, batch: String(hash(brand + tk) % 9000 + 1000) };
  track("result", { t: tk });
  // jar: lid screws shut, spins, pops
  if (jar) { jar.fill(1); jar.open(false); jar.speed(2.4); }
  await leave($("#pq"));
  fillLabel();
  buildCard();
  const w = $("#wipe");
  if (MOTION) {
    await new Promise(r => setTimeout(r, 900));
    jar && jar.pop();
    await G.timeline().to(w, { opacity: 1, duration: .25, ease: "power2.in" }).then();
  }
  $("#result").hidden = false; document.body.classList.add("lock"); $("#result").scrollTop = 0;
  if (jar) jar.speed(.45);
  if (MOTION) {
    G.to(w, { opacity: 0, duration: .5, ease: "power2.out", delay: .05 });
    const tl = G.timeline({ defaults: { ease: "expo.out" } });
    tl.from("#labelcard", { y: 120, rotate: -10, scale: .85, opacity: 0, duration: .9 }, 0)
      .from(".lc-top, .lc-foot", { opacity: 0, duration: .4 }, .3);
    if (window.SplitText) { const st = split($("#lcBrand"), "chars"); tl.from(st.chars, { yPercent: 110, duration: .6, stagger: .025 }, .35); }
    tl.from("#lcType", { scale: 2.4, rotate: -18, opacity: 0, duration: .35, ease: "power4.in" }, .8)
      .to("#labelcard", { x: 6, duration: .05, yoyo: true, repeat: 3 }, 1.15)
      .from(".fact .bar b", { scaleX: 0, duration: .8, stagger: .08 }, .9)
      .from(".fact .v", { textContent: 0, snap: { textContent: 1 }, duration: .8, stagger: .08, ease: "power2.out" }, .9)
      .from(".lc-fore, .lc-draft", { y: 14, opacity: 0, stagger: .1, duration: .5 }, 1.2)
      .from(".r-side > *", { y: 24, opacity: 0, stagger: .07, duration: .6 }, .6);
  }
}
function fillLabel() {
  $("#lcBatch").textContent = `batch no. ${R.batch}`;
  unsplit($("#lcBrand")); $("#lcBrand").textContent = R.brand;
  $("#lcFlav").textContent = R.cat.f;
  $("#lcType").textContent = R.T.n;
  $("#lcFlex").textContent = "“" + R.T.flex + "”";
  $("#facts").innerHTML = R.F.list.map(([n, v]) => `<div class="fact"><span>${n}${n === R.F.low ? `<span class="tip">← jammie can help</span>` : ""}</span><span class="v">${v}</span><span class="bar"><b style="--w:${v}%"></b></span></div>`).join("");
  $("#lcFore").innerHTML = `2027 forecast: ${esc(R.T.fore)}<span>${esc(DREAM[ans.dream])}</span>`;
  $("#lcDraft").textContent = "“" + DRAFT[R.cat.v](R.brand) + "”";
  $("#lcUrl").textContent = CFG.APP_URL.replace(/^https?:\/\//, "");
  $("#rSub").textContent = challenger ? `${clean(challenger.b)} got “${TYPES[challenger.t].n}”. you got “${R.T.n}”. post it and tag a founder.` : "see what flavour their brand gets. the link drops them straight into the game.";
}

/* ---------- the share image: the same label, 1080 × 1350 ---------- */
const cv = $("#card"), ctx = cv.getContext("2d");
let cardBlob = null, shareFile = null;
const challengeLink = () => `${CFG.APP_URL}/?c=${b64.enc({ b: R.brand, t: R.tk })}`;
const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); };
function fitFont(t, weight, family, max, maxW) { let fs = max; ctx.font = `${weight} ${fs}px ${family}`; while (ctx.measureText(t).width > maxW && fs > 20) { fs -= 4; ctx.font = `${weight} ${fs}px ${family}`; } return fs; }
function wrap(t, maxW) { const w = t.split(" "), out = []; let l = ""; for (const x of w) { const s = l ? l + " " + x : x; if (ctx.measureText(s).width > maxW && l) { out.push(l); l = x; } else l = s; } if (l) out.push(l); return out; }
async function buildCard() {
  try { await Promise.all(["900 100px 'Big Shoulders Display'", "600 30px 'Schibsted Grotesk'", "700 30px 'Schibsted Grotesk'", "800 30px 'Schibsted Grotesk'", "italic 500 30px 'Schibsted Grotesk'", "600 24px 'Cascadia Mono'"].map(f => document.fonts.load(f))); } catch (_) {}
  const W = 1080, H = 1350, D = "'Big Shoulders Display'", B = "'Schibsted Grotesk'", M = "'Cascadia Mono'";
  // dark gingham table so the cream label pops in any feed
  ctx.fillStyle = "#1e1412"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(215,25,47,.22)";
  for (let x = 0; x < W; x += 120) ctx.fillRect(x, 0, 60, H);
  for (let y = 0; y < H; y += 120) ctx.fillRect(0, y, W, 60);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.025); ctx.translate(-W / 2, -H / 2);
  const x0 = 90, y0 = 70, cw = W - 180, ch = H - 140;
  ctx.fillStyle = "rgba(0,0,0,.4)"; rr(x0 + 22, y0 + 26, cw, ch, 30); ctx.fill();
  ctx.fillStyle = "#d7192f"; rr(x0 - 12, y0 - 12, cw + 24, ch + 24, 40); ctx.fill();
  ctx.fillStyle = "#fff4e2"; rr(x0 - 6, y0 - 6, cw + 12, ch + 12, 36); ctx.fill();
  ctx.fillStyle = "#fff4e2"; ctx.strokeStyle = "#1e1412"; ctx.lineWidth = 6; rr(x0, y0, cw, ch, 30); ctx.fill(); ctx.stroke();
  ctx.save(); rr(x0, y0, cw, ch, 30); ctx.clip();
  ctx.fillStyle = "#d7192f"; ctx.fillRect(x0, y0, cw, 74); ctx.fillStyle = "#1e1412"; ctx.fillRect(x0, y0 + 74, cw, 6);
  ctx.fillStyle = "#fff4e2"; ctx.font = `600 26px ${M}`; ctx.textBaseline = "middle"; ctx.fillText("JAM YOUR 2027", x0 + 30, y0 + 38);
  ctx.textAlign = "right"; ctx.fillText(`BATCH NO. ${R.batch}`, x0 + cw - 30, y0 + 38); ctx.textAlign = "left";
  ctx.fillStyle = "#ecd9b8"; ctx.fillRect(x0, y0 + ch - 70, cw, 70); ctx.fillStyle = "#1e1412"; ctx.fillRect(x0, y0 + ch - 76, cw, 6);
  ctx.font = `600 24px ${M}`; ctx.fillText("BEST BEFORE: NEVER", x0 + 30, y0 + ch - 35);
  ctx.textAlign = "right"; ctx.fillText(CFG.APP_URL.replace(/^https?:\/\//, "").toUpperCase(), x0 + cw - 30, y0 + ch - 35); ctx.textAlign = "left";
  ctx.restore();
  const L = x0 + 44, inner = cw - 88; let y = y0 + 130;
  ctx.textBaseline = "alphabetic"; ctx.fillStyle = "#1e1412";
  const bt = R.brand.toUpperCase(); const fs = fitFont(bt, 900, D, 150, inner); y += fs * .78; ctx.fillText(bt, L, y);
  y += 50; ctx.font = `600 34px ${B}`; ctx.fillText("flavour: ", L, y); const fw = ctx.measureText("flavour: ").width; ctx.fillStyle = "#d7192f"; ctx.font = `800 34px ${B}`; ctx.fillText(R.cat.f, L + fw, y);
  // stamp
  y += 40; ctx.save(); ctx.translate(L, y); ctx.rotate(-.05);
  const tt = R.T.n.toUpperCase(); const sfs = fitFont(tt, 900, D, 72, inner - 60); const tw = ctx.measureText(tt).width;
  ctx.strokeStyle = "#d7192f"; ctx.lineWidth = 8; rr(0, 0, tw + 44, sfs * .95 + 26, 16); ctx.stroke();
  ctx.fillStyle = "#d7192f"; ctx.fillText(tt, 22, sfs * .8 + 14); ctx.restore();
  y += sfs * .95 + 26 + 46;
  ctx.fillStyle = "#1e1412"; ctx.font = `italic 500 32px ${B}`; wrap("“" + R.T.flex + "”", inner).forEach(l => { ctx.fillText(l, L, y); y += 40; });
  // brand facts box
  y += 4; const RH = 48, fy = y, fh = 150 + (R.F.list.length - 1) * RH + 40;
  ctx.lineWidth = 6; ctx.strokeStyle = "#1e1412"; ctx.strokeRect(L, fy, inner, fh);
  ctx.font = `900 54px ${D}`; ctx.fillText("BRAND FACTS", L + 18, fy + 54); ctx.fillRect(L + 18, fy + 66, inner - 36, 10);
  ctx.font = `600 24px ${B}`; ctx.fillText("serving: one year", L + 18, fy + 104); ctx.textAlign = "right"; ctx.fillText("2027", L + inner - 18, fy + 104); ctx.textAlign = "left";
  ctx.fillRect(L + 18, fy + 116, inner - 36, 5);
  let ry = fy + 156;
  R.F.list.forEach(([n, v]) => {
    ctx.font = `700 27px ${B}`; ctx.fillStyle = "#1e1412"; ctx.fillText(n, L + 18, ry);
    if (n === R.F.low) { const nw = ctx.measureText(n).width; ctx.fillStyle = "#d7192f"; ctx.font = `700 20px ${B}`; ctx.fillText("← jammie can help", L + 30 + nw, ry - 2); }
    ctx.fillStyle = "#1e1412"; ctx.font = `600 28px ${M}`; ctx.textAlign = "right"; ctx.fillText(String(v), L + inner - 18, ry); ctx.textAlign = "left";
    ctx.fillStyle = "#ead9bf"; rr(L + 18, ry + 12, inner - 36, 10, 5); ctx.fill(); ctx.fillStyle = "#d7192f"; rr(L + 18, ry + 12, (inner - 36) * v / 100, 10, 5); ctx.fill();
    ry += RH;
  });
  y = fy + fh + 46;
  ctx.fillStyle = "#1e1412"; ctx.font = `800 32px ${B}`; wrap("2027 forecast: " + R.T.fore, inner).forEach(l => { ctx.fillText(l, L, y); y += 40; });
  y += 4; ctx.setLineDash([12, 8]); ctx.lineWidth = 4; rr(L, y, inner, 140, 18); ctx.fillStyle = "#fff"; ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = "#d7192f"; ctx.font = `600 22px ${M}`; ctx.fillText("JAMMIE’S FIRST AD DRAFT FOR YOU", L + 22, y + 40);
  ctx.fillStyle = "#1e1412"; ctx.font = `800 32px ${B}`; wrap("“" + DRAFT[R.cat.v](R.brand) + "”", inner - 44).slice(0, 2).forEach((l, i) => ctx.fillText(l, L + 22, y + 84 + i * 38));
  ctx.restore();
  cardBlob = await new Promise(r => cv.toBlob(r, "image/png"));
  shareFile = cardBlob ? new File([cardBlob], `${R.brand.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "my-brand"}-2027-label.png`, { type: "image/png" }) : null;
  $("#linkPrev").textContent = challengeLink().replace(/^https?:\/\//, "").slice(0, 44) + "…";
}
const caption = () => `my brand ${R.brand} got “${R.T.n}” for 2027 (flavour: ${R.cat.f}). what does yours get? 5 taps, 20 seconds → ${challengeLink()}  (made with @jammie)`;

/* ---------- share: one button; everything else in a sheet ---------- */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2800); }
function canShareFiles() { try { return !!(shareFile && navigator.canShare && navigator.canShare({ files: [shareFile] })); } catch (_) { return false; } }
$("#shareBtn").addEventListener("click", async () => {
  track("share_tap");
  if (canShareFiles()) {
    try { await navigator.share({ files: [shareFile], text: caption() }); track("share_done", { via: "native" }); toast("posted? now watch the founders roll in."); }
    catch (e) { if (e && e.name !== "AbortError") openSheet("#sSheet"); }
    return;
  }
  openSheet("#sSheet");
});
$("#moreBtn").addEventListener("click", () => { track("share_more"); openSheet("#sSheet"); });
async function saveCard() { if (!cardBlob) return false; const a = document.createElement("a"); a.href = URL.createObjectURL(cardBlob); a.download = shareFile.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return true; }
async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (_) { return false; } }
$("#sSheet").addEventListener("click", async e => {
  const b = e.target.closest("[data-share]"); if (!b) return;
  const how = b.dataset.share; track("share_done", { via: how });
  if (how === "li") {
    await saveCard(); const ok = await copy(caption());
    toast(ok ? "label saved + caption copied. paste it on linkedin." : "label saved. opening linkedin.");
    setTimeout(() => window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(challengeLink()), "_blank", "noopener"), 700);
  } else if (how === "ig") {
    if (canShareFiles()) { try { await navigator.share({ files: [shareFile] }); return; } catch (_) {} }
    await saveCard(); await copy(challengeLink()); toast("label saved + link copied. add it to your story with a link sticker.");
    if (/android|iphone|ipad/i.test(navigator.userAgent)) setTimeout(() => { location.href = "instagram://story-camera"; }, 900);
  } else if (how === "wa") {
    window.open("https://wa.me/?text=" + encodeURIComponent(caption()), "_blank", "noopener");
  } else if (how === "copy") {
    toast((await copy(challengeLink())) ? "challenge link copied." : challengeLink());
  } else if (how === "dl") { await saveCard(); toast("label saved."); }
});

/* ---------- sheets ---------- */
let lastFocus = null;
function openSheet(sel) { lastFocus = document.activeElement; const s = $(sel); s.hidden = false; if (MOTION) G.from(sel + " .in", { y: 60, opacity: 0, duration: .4, ease: "expo.out" }); s.querySelector("button,a").focus(); }
function closeSheet(s) { s.hidden = true; lastFocus && lastFocus.focus(); }
$$(".sheet").forEach(s => { s.addEventListener("click", e => { if (e.target === s || e.target.closest("[data-close]")) closeSheet(s); }); s.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(s); }); });
$("#whatJ").addEventListener("click", () => { track("what_jammie"); openSheet("#jSheet"); });

/* ---------- waitlist + again ---------- */
$$(".wl").forEach(a => { a.href = CFG.WAITLIST_URL; a.addEventListener("click", () => track("waitlist")); });
$("#again").addEventListener("click", async () => {
  track("replay");
  $("#result").hidden = true; document.body.classList.remove("lock");
  brandIn.value = ""; jar && (jar.setLabel("your brand"), jar.fill(.14), jar.color("#d7192f"), jar.open(false));
  enter($("#p0")); brandIn.focus();
});

/* ---------- intro ---------- */
function intro() {
  if (!MOTION) return;
  const tl = G.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".bar > *", { y: -40, opacity: 0, stagger: .08, duration: .6 }, 0)
    .from("#jar, .jarFallback", { y: -window.innerHeight * .5, rotate: -14, duration: 1.1, ease: "bounce.out" }, .1)
    .from(".shadow", { scaleX: .2, opacity: 0, duration: 1 }, .3)
    .fromTo("#p0", { y: 40, opacity: 0, rotate: 1.2 }, { y: 0, opacity: 1, rotate: 0, duration: .8 }, .25);
  if (window.SplitText) { const st = split($("#h0")); tl.from(st.words, { yPercent: 110, duration: .7, stagger: .04 }, .4); }
  tl.from("#p0 .tab, #p0 .chal", { y: -12, opacity: 0, duration: .5 }, .55).from(".namefield, .hint, .lede", { y: 12, opacity: 0, stagger: .06, duration: .5 }, .6);
}
document.fonts ? document.fonts.ready.then(intro) : intro();
track("land");
window.__jam = { state: () => ({ brand, step, ans, R: R && { tk: R.tk, secs: R.secs, facts: R.F } }), challengeLink: () => R && challengeLink(), caption: () => R && caption() };
