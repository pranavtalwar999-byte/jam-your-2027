/* jam your 2026 · made with jammie (an experiment for jammie's builder challenge) */
const CFG = Object.assign({
  APP_URL: "https://jam-your-2027.vercel.app",
  WAITLIST_URL: "https://jammie.ai/?utm_source=jam-your-2026&utm_medium=web-app&utm_campaign=nextbet-tumkur",
  TRACK_URL: "/api/t"
}, window.SPREAD_CONFIG || {});
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const G = window.gsap;
if (G && window.SplitText) G.registerPlugin(window.SplitText);
const MOTION = !!G && !RM;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = v => String(v || "").replace(/\s+/g, " ").trim().slice(0, 22);
const MOODS = ["happy", "chill", "oops", "crazy", "sad"];
const MOOD_LABEL = { happy: "happy moments", chill: "chill moments", oops: "oops moments", crazy: "crazy moments", sad: "sad moments" };
const MOOD_COL = { happy: "#ffcf3f", chill: "#5fbf9f", oops: "#ff8a3d", crazy: "#e1306c", sad: "#6b8cff" };

/* ---------- who's unwrapping 2026: 3 groups × 5 questions (each answer adds moods) ---------- */
const o = (l, m) => ({ l, m });
const GROUPS = {
  biz: { n: "business owner", def: "my brand", Q: [
    { t: "your proudest moment of 2026?", o: [o("first big order", { happy: 2 }), o("a sale that came from nowhere", { crazy: 2 }), o("hiring my first teammate", { happy: 1, crazy: 1 }), o("a customer said “you made my day”", { happy: 1, chill: 1 })] },
    { t: "what went wrong the most?", o: [o("cash flow chaos", { crazy: 1, sad: 1 }), o("an ad budget that vanished", { oops: 2 }), o("a launch that flopped", { sad: 2 }), o("a key supplier, customer or teammate left", { sad: 1, oops: 1 })] },
    { t: "a first for your business in 2026?", o: [o("first 100 customers", { happy: 2 }), o("first profit", { happy: 1, chill: 1 }), o("first viral moment", { crazy: 2 }), o("first time saying no to a bad deal", { chill: 2 })] },
    { t: "the lesson that hurt the most?", o: [o("consistency beats big bursts", { chill: 1, oops: 1 }), o("you can’t do everything alone", { sad: 1, crazy: 1 }), o("know your customer, not just your product", { oops: 1, chill: 1 }), o("cash is oxygen", { sad: 1, oops: 1 })] },
    { t: "if you could redo one thing?", tip: true, o: [o("start marketing earlier", { oops: 2 }), o("hire sooner", { crazy: 1, sad: 1 }), o("price higher", { oops: 1, happy: 1 }), o("keep one brand voice everywhere", { chill: 1, oops: 1 })] } ],
    tips: ["jammie brings ad and post drafts every morning, so your marketing starts on day one.", "can’t hire yet? jammie drafts your ads, posts and emails while you build the team.", "jammie reads your reviews to find why people really buy, so you can price for it.", "jammie learns your brand from your site and store, so every draft sounds like you."] },
  cre: { n: "creator or influencer", def: "my page", Q: [
    { t: "your best moment of 2026?", o: [o("a post that blew up", { crazy: 2 }), o("my first brand deal", { happy: 2 }), o("a follower milestone", { happy: 1, crazy: 1 }), o("a fan DM that made my day", { happy: 1, chill: 1 })] },
    { t: "your lowest moment?", o: [o("a flop streak", { sad: 2 }), o("reach suddenly dropped", { sad: 1, oops: 1 }), o("complete creative burnout", { sad: 1, crazy: 1 }), o("someone copied my content", { oops: 1, crazy: 1 })] },
    { t: "a first in 2026?", o: [o("first paid collab", { happy: 2 }), o("first 10K", { happy: 1, crazy: 1 }), o("first time showing my face", { crazy: 2 }), o("first viral reel", { crazy: 1, happy: 1 })] },
    { t: "what you learned the hard way?", o: [o("consistency wins", { chill: 1, oops: 1 }), o("authenticity beats aesthetics", { chill: 2 }), o("a niche beats everything", { oops: 1, happy: 1 }), o("rest is part of the work", { chill: 1, sad: 1 })] },
    { t: "what you’ll fix next time?", tip: true, o: [o("my posting schedule", { oops: 2 }), o("my captions and brand voice", { oops: 1, chill: 1 }), o("collabs with other creators", { happy: 1, crazy: 1 }), o("actually checking my analytics", { oops: 1, sad: 1 })] } ],
    tips: ["jammie scripts reels, stories and posts every morning, so the schedule fills itself.", "jammie learns from every like and pass, so the drafts start sounding like you.", "jammie drafts briefs, shot lists and gifting lists for the people you create with.", "jammie sums up your week and brings the next idea, already drafted."] },
  agy: { n: "agency, freelancer or marketing team", def: "my agency", Q: [
    { t: "your proudest win of 2026?", o: [o("a campaign that actually hit", { happy: 2 }), o("landing a dream client", { crazy: 1, happy: 1 }), o("finally raising my rates", { happy: 1, chill: 1 }), o("my team shipping on time", { chill: 2 })] },
    { t: "the worst moment of the year?", o: [o("a client ghosted or paid late", { sad: 2 }), o("scope creep on every project", { crazy: 1, oops: 1 }), o("losing a big account", { sad: 1, crazy: 1 }), o("a brief that changed 5 times", { oops: 2 })] },
    { t: "a first in 2026?", o: [o("first retainer client", { chill: 1, happy: 1 }), o("first hire", { happy: 1, crazy: 1 }), o("first campaign built with AI tools", { crazy: 2 }), o("first time firing a client", { crazy: 1, chill: 1 })] },
    { t: "learned the hard way?", o: [o("a clear brief saves weeks", { oops: 2 }), o("say no early", { chill: 1, sad: 1 }), o("document everything", { chill: 2 }), o("one source of truth for the brand beats scattered chats", { oops: 1, chill: 1 })] },
    { t: "what you’ll fix in 2027?", tip: true, o: [o("client onboarding", { oops: 1, chill: 1 }), o("pricing", { sad: 1, happy: 1 }), o("my tools and workflow", { crazy: 1, oops: 1 }), o("how I communicate", { oops: 1, sad: 1 })] } ],
    tips: ["jammie reads a brand’s site, store and ads, so a new client is briefed from day one.", "jammie drafts the first version every morning, so your hours go to the work clients pay for.", "jammie connects to shopify, meta, google, klaviyo and slack, and lives in claude or chatgpt.", "jammie knows the brand, so drafts stay on-brand without re-explaining it every time."] }
};
let grp = "biz", Q = GROUPS.biz.Q;
const SNACK = ["#ffcf3f", "#ff8a3d", "#5fbf9f", "#e1306c", "#6b8cff"];

/* ---------- bet card 01: the sandwich (real combos people actually eat) ---------- */
// ingredients: c = colour, k = how it's drawn
const ING = {
  pickle: { n: "pickle", c: "#7fa83a", k: "chunks" }, choc: { n: "chocolate", c: "#5a2e1c", k: "spread" }, pb: { n: "peanut butter", c: "#c98a3e", k: "spread" },
  banana: { n: "banana", c: "#f3d55b", k: "coins" }, bacon: { n: "bacon", c: "#c2453b", k: "wavy" }, cream: { n: "whipped cream", c: "#fff8ef", k: "cream" },
  straw: { n: "strawberries", c: "#e0243a", k: "coins" }, cuc: { n: "cucumber", c: "#9ccc65", k: "coins" }, butter: { n: "butter", c: "#ffe58a", k: "spread" },
  cheese: { n: "cheese", c: "#ffc533", k: "slice" }, maggi: { n: "maggi noodles", c: "#f2c14e", k: "noodles" }, mayo: { n: "mayo", c: "#fff3cf", k: "spread" },
  jam: { n: "jam", c: "#d7192f", k: "spread" }, mustard: { n: "mustard", c: "#e6b800", k: "drizzle" }, kimchi: { n: "kimchi", c: "#e0452b", k: "chunks" },
  tuna: { n: "tuna", c: "#d9b89a", k: "chunks" }, tomato: { n: "tomato", c: "#e8492f", k: "coins" }, egg: { n: "fried egg", c: "#fffaf0", k: "egg" },
  ketchup: { n: "ketchup", c: "#c8102e", k: "drizzle" }, chutney: { n: "green chutney", c: "#3f9b3a", k: "spread" }, potato: { n: "spiced potato", c: "#e7b64a", k: "slice" }
};
const SANDWICH = {
  "happy": { n: "strawberries & whipped cream sando", i: ["straw", "cream"], w: 2, v: "a certified masterpiece.", f: "the japanese fruit sando. pretty, sweet, everyone wants a bite." },
  "chill": { n: "cucumber & butter tea sandwich", i: ["cuc", "butter"], w: 1, v: "calm. classic. crusts off.", f: "the quietest sandwich ever made. you had a peaceful year." },
  "sad": { n: "butter toast, slightly burnt", i: ["butter"], w: 2, v: "rough. still comforting.", f: "not every year is a feast. this one still fed you." },
  "oops": { n: "egg & ketchup on burnt toast", i: ["egg", "ketchup"], w: 5, v: "messy. somehow edible.", f: "nobody plans this sandwich. everybody has made it." },
  "crazy": { n: "chocolate cheese toastie", i: ["choc", "cheese"], w: 7, v: "unhinged. iconic.", f: "a real mumbai sandwich-stall order. sounds wrong, sells out." },
  "chill+happy": { n: "peanut butter & banana", i: ["pb", "banana"], w: 2, v: "comfort food royalty.", f: "the sandwich of a good, easy year." },
  "crazy+happy": { n: "the elvis: pb, banana & bacon", i: ["pb", "banana", "bacon"], w: 6, v: "legendary. a little extra.", f: "named after elvis presley’s favourite. big year, big flavour." },
  "happy+oops": { n: "pb&j with yellow mustard", i: ["pb", "jam", "mustard"], w: 7, v: "weird. but it works.", f: "people swear by it. so did your 2026." },
  "happy+sad": { n: "pickle & chocolate", i: ["pickle", "choc"], w: 9, v: "bittersweet. somehow good.", f: "sweet and sour in one bite. that was your year." },
  "chill+sad": { n: "grilled cheese & tomato", i: ["cheese", "tomato"], w: 2, v: "the comfort food a year like that needs.", f: "a hug in sandwich form." },
  "chill+oops": { n: "peanut butter & mayo", i: ["pb", "mayo"], w: 8, v: "nobody planned it. it worked.", f: "an old-school combo that still has fans. like you." },
  "chill+crazy": { n: "kimchi grilled cheese", i: ["cheese", "kimchi"], w: 6, v: "calm outside. chaos inside.", f: "melty and mellow, with a kick nobody saw coming." },
  "oops+sad": { n: "tuna & banana", i: ["tuna", "banana"], w: 10, v: "this should not exist. you ate it anyway.", f: "the weirdest sandwich on the menu. respect for surviving it." },
  "crazy+sad": { n: "peanut butter & pickle", i: ["pb", "pickle"], w: 9, v: "chaotic coping. a cult classic.", f: "a real combo with a real fanbase. coping, but make it tasty." },
  "crazy+oops": { n: "maggi dabeli", i: ["maggi", "potato", "chutney"], w: 9, v: "pure street-food chaos.", f: "maggi stuffed in a dabeli bun. a real gujarati street experiment." }
};
const pairKey = (a, b) => a === b ? a : [a, b].sort().join("+");

/* ---------- bet card 02: the meme (memes that trended in 2026, redrawn with our jar) ---------- */
const MEMES = {
  nihilist: { n: "the nihilist penguin", r: "google india’s top memes of 2026", top: n => `${n} after q3`, bot: () => "walking to the mountains" },
  punch: { n: "punch the monkey", r: "trending worldwide in 2026", top: n => `${n} in 2026`, bot: () => "holding on to the one thing that worked" },
  canon: { n: "the october canon event", r: "trending worldwide in 2026", top: () => "the festive sale crash", bot: n => `was ${n}’s canon event` },
  kidney: { n: "the iphone-for-a-kidney meme", r: "google india’s top memes of 2026", top: n => `${n}’s 2026 budget`, bot: () => "one kidney, slightly used" },
  money: { n: "ravi kishan’s “money follows”", r: "google india’s top memes of 2026", top: n => `${n} after the first big order`, bot: () => "money follows, my brother" },
  maxxing: { n: "-maxxing", r: "trending worldwide in 2026", top: n => `${n} in 2026`, bot: () => "postmaxxing. ordermaxxing. everythingmaxxing." },
  twenty: { n: "“he is 20 years old”", r: "trending worldwide in 2026", top: n => `${n} did all this in 2026`, bot: () => "it is one (1) small team" },
  sixseven: { n: "the 67 meme", r: "google india’s #1 meme of 2026", top: n => `how was ${n}’s 2026?`, bot: () => "six… seven" },
  krrish: { n: "“krrish ka gana sunega?”", r: "google india’s top memes of 2026", top: n => `${n} in every meeting`, bot: () => "krrish ka gana sunega?" },
  shield: { n: "banging the shield", r: "trending worldwide in 2026", top: n => `${n} entering sale season`, bot: () => "*bangs shield*" },
  kindachic: { n: "“kinda chic”", r: "trending worldwide in 2026", top: n => `${n} in 2026:`, bot: () => "kinda chic to take it slow" },
  new2016: { n: "2026 is the new 2016", r: "trending worldwide in 2026", top: n => `${n}’s 2026 aesthetic`, bot: () => "2026 is the new 2016" },
  jaldi: { n: "ravi kishan’s “jaldi the late”", r: "google india’s top memes of 2026", top: n => `${n}’s launch date`, bot: () => "jaldi the late" },
  sax: { n: "saxophones getting louder", r: "trending worldwide in 2026", top: n => `${n} watching ad costs`, bot: () => "*saxophones getting louder*" },
  clapcat: { n: "the clapping black cat", r: "trending worldwide in 2026", top: n => `${n}’s big launch post`, bot: () => "the comments: *one cat clapping*" }
};
const POOLS = { sad: ["nihilist", "punch", "canon", "kidney"], happy: ["money", "maxxing", "twenty", "sixseven"], chill: ["kindachic", "new2016", "nihilist"], oops: ["jaldi", "sax", "clapcat", "kidney"], crazy: ["sixseven", "krrish", "shield"] };

/* ---------- counting every step (anonymous counts only) ---------- */
const qs = new URLSearchParams(location.search);
const from = qs.get("c") ? "share" : (qs.get("utm_source") || "direct");
const sid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random())).slice(0, 12);
function track(e, extra) {
  if (!CFG.TRACK_URL) return;
  const body = JSON.stringify(Object.assign({ e, src: from, sid }, extra || {}));
  try { if (!(navigator.sendBeacon && navigator.sendBeacon(CFG.TRACK_URL, new Blob([body], { type: "application/json" })))) fetch(CFG.TRACK_URL, { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {}); } catch (_) {}
}

/* ---------- challenge links: ?c=<name, sandwich, meme> lands a friend straight in the game ---------- */
const b64 = { enc: o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  dec: s => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch (_) { return null; } } };
let challenger = qs.get("c") ? b64.dec(qs.get("c")) : null;
if (challenger && !(SANDWICH[challenger.s] && MEMES[challenger.m] && typeof challenger.n === "string")) challenger = null;
if (challenger) {
  const nb = clean(challenger.n) || "a friend";
  $("#chal").hidden = false;
  $("#chalTxt").innerHTML = `<b>${esc(nb)}</b>’s 2026 was a ${esc(SANDWICH[challenger.s].n)} and ${esc(MEMES[challenger.m].n)}. what was yours?`;
}

/* ---------- the 3D jar ---------- */
let jar = null;
(async () => {
  try { const m = await import("./vendor/jar3d.min.js"); jar = m.mount($("#jar"), { speed: .45, label: "your 2026", level: .14 }); } catch (_) {}
  if (!jar) { $("#jar").hidden = true; $(".jarFallback").hidden = false; }
  document.fonts && document.fonts.ready.then(() => jar && jar.repaint());
})();
const nameIn = $("#brand");
let labelT, typed = false;
nameIn.addEventListener("input", () => {
  clearTimeout(labelT); labelT = setTimeout(() => jar && jar.setLabel(clean(nameIn.value) || "your 2026"), 60);
  if (!typed) { typed = true; track("type"); jar && jar.pop(); }
});

/* ---------- motion helpers ---------- */
const splits = new Map();
function unsplit(el) { const st = splits.get(el); if (st) { st.revert(); splits.delete(el); } }
function split(el) { unsplit(el); const st = new SplitText(el, { type: "lines,words", mask: "lines" }); splits.set(el, st); return st; }
function enter(el) {
  el.hidden = false;
  if (!MOTION) return;
  const h = el.querySelector(".hd");
  if (h && window.SplitText) G.from(split(h).words, { yPercent: 110, duration: .55, stagger: .03, ease: "expo.out" });
  G.fromTo(el, { y: 26, opacity: 0, rotate: .6 }, { y: 0, opacity: 1, rotate: 0, duration: .45, ease: "expo.out" });
  G.from(el.querySelectorAll(".chip"), { y: 18, opacity: 0, duration: .35, stagger: .04, ease: "back.out(2)", delay: .08 });
}
function leave(el, dir = -1) {
  return new Promise(res => {
    if (!MOTION) { el.hidden = true; return res(); }
    G.to(el, { x: dir * 60, opacity: 0, duration: .22, ease: "power2.in", onComplete: () => { el.hidden = true; G.set(el, { clearProps: "all" }); res(); } });
  });
}

/* ---------- the flow: every answer flies into the jar (anime.js) ---------- */
let A = null; import("./vendor/anime.esm.min.js").then(m => { A = m; }).catch(() => {});
let who = "", step = 0, picks = [], t0 = 0, busy = false;
function renderQ() {
  const q = Q[step];
  $("#qtab").textContent = `question ${step + 1} of ${Q.length}`;
  unsplit($("#qtitle")); $("#qtitle").textContent = q.t;
  $("#chips").innerHTML = q.o.map((x, i) => `<button class="chip" data-i="${i}"><span class="dot" style="background:${SNACK[(i + step) % SNACK.length]}"></span>${esc(x.l)}</button>`).join("");
  $("#pips").innerHTML = Q.map((_, i) => `<i class="${i < step ? "on" : i === step ? "now" : ""}"></i>`).join("");
}
function chipsIn() {
  const c = $$("#chips .chip");
  if (!MOTION) return;
  if (window.SplitText) G.from(split($("#qtitle")).words, { yPercent: 110, duration: .5, stagger: .03, ease: "expo.out" });
  if (A) A.animate(c, { y: { from: 46 }, scale: { from: .7 }, rotate: { from: (_, i) => (i % 2 ? 8 : -8) }, opacity: { from: 0 }, delay: A.stagger(55, { start: 80 }), duration: 700, ease: "outElastic(1, .65)" });
  else G.from(c, { y: 30, opacity: 0, stagger: .05, duration: .4, ease: "back.out(2)" });
}
$("#p0").addEventListener("submit", async e => {
  e.preventDefault();
  const g = (e.submitter && e.submitter.dataset.g) || null;
  if (!g) { $(".grp").focus(); return; }
  grp = g; Q = GROUPS[g].Q;
  who = clean(nameIn.value) || GROUPS[g].def;
  jar && (jar.setLabel(who), jar.open(true), jar.speed(.2));
  picks = []; step = 0; t0 = performance.now();
  track("start", { g }); nameIn.blur();
  await leave($("#p0")); renderQ(); $("#pq").hidden = false;
  if (MOTION) G.fromTo("#pq", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .4, ease: "expo.out" });
  chipsIn();
});
function fly(chip, color) {
  return new Promise(res => {
    const r = chip.getBoundingClientRect();
    const target = jar ? jar.mouth() : { x: innerWidth / 2, y: 0 };
    if (!MOTION || !A) { res(); return; }
    const f = chip.cloneNode(true); f.classList.add("flyer"); f.style.left = r.left + "px"; f.style.top = r.top + "px"; f.style.width = r.width + "px"; f.style.height = r.height + "px";
    document.body.appendChild(f); chip.style.visibility = "hidden";
    const dx = target.x - (r.left + r.width / 2), dy = target.y - (r.top + r.height / 2), peak = Math.min(0, dy) - 110;
    A.animate(f, {
      x: { to: dx, duration: 640, ease: "inOutSine" },
      y: [{ to: peak, duration: 330, ease: "outQuad" }, { to: dy, duration: 310, ease: "inQuad" }],
      scale: [{ to: 1.08, duration: 140, ease: "outQuad" }, { to: .12, duration: 500, ease: "inQuad" }],
      rotate: { to: dx > 0 ? 220 : -220, duration: 640, ease: "inQuad" },
      backgroundColor: { to: color, duration: 300, delay: 120 },
      onComplete: () => { f.remove(); res(); }
    });
  });
}
$("#chips").addEventListener("click", async e => {
  const b = e.target.closest(".chip"); if (!b || busy) return;
  busy = true;
  const x = Q[step].o[+b.dataset.i]; picks[step] = x;
  const top = Object.keys(x.m).sort((p, q) => x.m[q] - x.m[p])[0], col = MOOD_COL[top];
  b.classList.add("picked");
  const others = $$("#chips .chip").filter(c => c !== b);
  if (MOTION && A) A.animate(others, { y: 70, opacity: 0, rotate: () => A.utils.random(-14, 14), scale: .85, delay: A.stagger(40), duration: 420, ease: "inBack(1.6)" });
  await fly(b, col);
  if (jar) { jar.splash(col); jar.fill(.12 + (step + 1) * .175); jar.color(mixCol(col)); }
  step++;
  if (step < Q.length) { renderQ(); chipsIn(); busy = false; }
  else { busy = false; reveal(); }
});
let jamHex = "#d7192f";
function mixCol(c) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const a = p(jamHex), b = p(c); jamHex = "#" + a.map((v, i) => Math.round(v * .65 + b[i] * .35).toString(16).padStart(2, "0")).join(""); return jamHex; }
$("#qback").addEventListener("click", async () => {
  if (busy) return;
  if (step === 0) { await leave($("#pq"), 1); jar && jar.open(false); enter($("#p0")); return; }
  step--; renderQ(); chipsIn();
});

/* ---------- scoring ---------- */
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function moodMix() {
  const sc = Object.fromEntries(MOODS.map(m => [m, 0]));
  picks.forEach(o => Object.entries(o.m).forEach(([k, v]) => { sc[k] += v; }));
  const total = Object.values(sc).reduce((a, b) => a + b, 0) || 1;
  const seed = hash(who);
  const order = MOODS.slice().sort((a, b) => (sc[b] - sc[a]) || (((seed >> MOODS.indexOf(a)) & 1) - ((seed >> MOODS.indexOf(b)) & 1)));
  const pct = {}; let left = 100;
  order.forEach((m, i) => { pct[m] = i === order.length - 1 ? left : Math.round(sc[m] / total * 100); left -= pct[m]; });
  return { sc, order, pct };
}

/* ---------- reveal ---------- */
let R = null;
async function reveal() {
  const mix = moodMix();
  const [a, b] = mix.order;
  const sk = (mix.sc[b] >= mix.sc[a] * 0.5 && mix.sc[b] > 0) ? pairKey(a, b) : a;
  const pool = POOLS[a], mk = pool[Math.floor(Math.random() * pool.length)];
  const tipPick = Q.findIndex(q => q.tip), tipIdx = Q[tipPick].o.indexOf(picks[tipPick]);
  R = { who, mix, sk, S: SANDWICH[sk], mk, M: MEMES[mk], tip: GROUPS[grp].tips[tipIdx] || "", secs: (performance.now() - t0) / 1000 };
  track("result", { s: sk, m: mk, g: grp });
  jar && (jar.fill(1), jar.open(false), jar.speed(2.4));
  await leave($("#pq"));
  await Promise.all([drawSandwichCard(), drawMemeCard()]);
  $("#imgA").alt = `${R.who}’s 2026 tasted like ${R.S.n}. weird-o-meter ${R.S.w} out of 10. ${R.S.v}`;
  $("#imgB").alt = `if ${R.who} was a meme: ${R.M.n}. ${R.M.top(R.who)} / ${R.M.bot(R.who)}`;
  $("#rKick").textContent = challenger ? `${clean(challenger.n)} got ${SANDWICH[challenger.s].n}. you got…` : "2 bet cards, fresh out of the jar";
  $("#moodline").textContent = "your year, by mood: " + R.mix.order.filter(m => R.mix.pct[m] > 0).map(m => `${R.mix.pct[m]}% ${m}`).join(" · ") + (R.tip ? "   ·   jammie’s tip: " + R.tip : "");
  setTab(0);
  const w = $("#wipe");
  if (MOTION) { await new Promise(r => setTimeout(r, 850)); jar && jar.pop(); await G.to(w, { opacity: 1, duration: .25, ease: "power2.in" }); }
  $("#result").hidden = false; document.body.classList.add("lock"); $("#result").scrollTop = 0; $("#deck").scrollLeft = 0;
  jar && jar.speed(.45);
  if (MOTION) {
    G.to(w, { opacity: 0, duration: .5, ease: "power2.out", delay: .05 });
    const tl = G.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".wc img", { y: 160, rotate: i => i ? 10 : -8, scale: .82, opacity: 0, duration: 1.05, stagger: .14 }, .05)
      .from(".tabs, .swipehint", { y: -10, opacity: 0, duration: .5 }, .5);
    if (window.SplitText) tl.from(split($("#r-h")).words, { yPercent: 110, duration: .6, stagger: .05 }, .3);
    tl.from(".r-side > *:not(h2)", { y: 22, opacity: 0, stagger: .07, duration: .6 }, .55);
  }
}
function setTab(i) {
  $$(".tabb").forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
  const wide = innerWidth >= 960, cs = [$("#cardS"), $("#cardM")];
  if (wide) { cs.forEach((c, k) => c.classList.toggle("off", k !== i)); if (MOTION) G.fromTo(cs[i].querySelector("img"), { rotateY: -25, x: 40, opacity: 0 }, { rotateY: 0, x: 0, opacity: 1, duration: .6, ease: "expo.out" }); }
  else { cs.forEach(c => c.classList.remove("off")); const d = $("#deck"); d.scrollTo({ left: cs[i].offsetLeft - 18, behavior: MOTION ? "smooth" : "auto" }); }
}
$$(".tabb").forEach(b => b.addEventListener("click", () => setTab(+b.dataset.t)));

/* ---------- drawing helpers ---------- */
const DF = "'Big Shoulders Display'", BF = "'Schibsted Grotesk'", MF = "'Cascadia Mono'", AF = "'Anton'";
const fontsReady = () => Promise.all(["900 100px 'Big Shoulders Display'", "600 30px 'Schibsted Grotesk'", "700 30px 'Schibsted Grotesk'", "800 30px 'Schibsted Grotesk'", "italic 500 30px 'Schibsted Grotesk'", "600 24px 'Cascadia Mono'", "400 60px 'Anton'"].map(f => document.fonts.load(f))).catch(() => {});
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
function fit(g, t, w8, fam, max, maxW) { let fs = max; g.font = `${w8} ${fs}px ${fam}`; while (g.measureText(t).width > maxW && fs > 18) { fs -= 3; g.font = `${w8} ${fs}px ${fam}`; } return fs; }
function wrap(g, t, maxW) { const w = t.split(" "), out = []; let l = ""; for (const x of w) { const s = l ? l + " " + x : x; if (g.measureText(s).width > maxW && l) { out.push(l); l = x; } else l = s; } if (l) out.push(l); return out; }
function frame(g, n, title) {
  const W = 1080, H = 1350;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = "left"; g.textBaseline = "alphabetic";
  g.fillStyle = "#1e1412"; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(215,25,47,.24)"; for (let x = 0; x < W; x += 120) g.fillRect(x, 0, 60, H); for (let y = 0; y < H; y += 120) g.fillRect(0, y, W, 60);
  const x0 = 70, y0 = 56, cw = W - 140, ch = H - 112;
  g.fillStyle = "rgba(0,0,0,.42)"; rr(g, x0 + 20, y0 + 24, cw, ch, 30); g.fill();
  g.fillStyle = "#d7192f"; rr(g, x0 - 12, y0 - 12, cw + 24, ch + 24, 40); g.fill();
  g.fillStyle = "#fff4e2"; rr(g, x0 - 6, y0 - 6, cw + 12, ch + 12, 36); g.fill();
  g.strokeStyle = "#1e1412"; g.lineWidth = 6; rr(g, x0, y0, cw, ch, 30); g.fill(); g.stroke();
  g.save(); rr(g, x0, y0, cw, ch, 30); g.clip();
  g.fillStyle = "#d7192f"; g.fillRect(x0, y0, cw, 72); g.fillStyle = "#1e1412"; g.fillRect(x0, y0 + 72, cw, 6);
  g.fillStyle = "#fff4e2"; g.font = `600 24px ${MF}`; g.textBaseline = "middle"; g.fillText(`BET CARD ${n}`, x0 + 28, y0 + 37);
  g.textAlign = "right"; g.fillText(title.toUpperCase(), x0 + cw - 28, y0 + 37); g.textAlign = "left";
  g.fillStyle = "#ecd9b8"; g.fillRect(x0, y0 + ch - 64, cw, 64); g.fillStyle = "#1e1412"; g.fillRect(x0, y0 + ch - 70, cw, 6);
  g.font = `600 22px ${MF}`; g.fillText("JAM YOUR 2026 · MADE WITH JAMMIE", x0 + 28, y0 + ch - 32);
  g.textAlign = "right"; g.fillText(CFG.APP_URL.replace(/^https?:\/\//, "").toUpperCase(), x0 + cw - 28, y0 + ch - 32); g.textAlign = "left";
  g.restore(); g.textBaseline = "alphabetic";
  return { x0, y0, cw, ch, L: x0 + 44, inner: cw - 88 };
}

/* ---------- card 01: the sandwich ---------- */
function drawLayer(g, ing, cx, y, w, h) {
  const I = ING[ing], x = cx - w / 2;
  g.save(); g.fillStyle = I.c; g.strokeStyle = "#1e1412"; g.lineWidth = 4;
  if (I.k === "spread" || I.k === "slice") { rr(g, x - (I.k === "slice" ? 14 : 0), y, w + (I.k === "slice" ? 28 : 0), h, 10); g.fill(); g.stroke(); if (I.k === "spread") { g.fillStyle = "rgba(255,255,255,.25)"; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + 40 + i * (w - 80) / 4, y + h * .4, 22, 5, 0, 0, 7); g.fill(); } } }
  else if (I.k === "coins" || I.k === "chunks" || I.k === "egg") {
    const n = I.k === "egg" ? 1 : 6, rw = I.k === "egg" ? w * .4 : w / n * .62;
    for (let i = 0; i < n; i++) { const px = I.k === "egg" ? cx : x + (i + .5) * w / n; g.fillStyle = I.c; g.beginPath(); if (I.k === "chunks") { g.roundRect ? g.roundRect(px - rw / 2, y + 4, rw, h - 6, 8) : g.rect(px - rw / 2, y + 4, rw, h - 6); } else g.ellipse(px, y + h / 2, rw / (I.k === "egg" ? 1 : 1.05), h / 2 + 4, 0, 0, 7); g.fill(); g.stroke();
      if (I.k === "egg") { g.fillStyle = "#ffb703"; g.beginPath(); g.arc(px, y + h / 2, h * .38, 0, 7); g.fill(); g.stroke(); }
      if (ing === "straw") { g.fillStyle = "#fff4e2"; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(px - 10 + (k % 2) * 18, y + h / 2 - 6 + (k > 1 ? 12 : 0), 2.5, 0, 7); g.fill(); } }
      if (ing === "cuc" || ing === "banana") { g.strokeStyle = "rgba(30,20,18,.35)"; g.lineWidth = 2; g.beginPath(); g.ellipse(px, y + h / 2, rw * .55, h * .28, 0, 0, 7); g.stroke(); g.strokeStyle = "#1e1412"; g.lineWidth = 4; } }
  } else if (I.k === "wavy" || I.k === "noodles") {
    g.lineWidth = I.k === "wavy" ? h * .7 : 7; g.strokeStyle = I.c; g.lineCap = "round";
    const rows = I.k === "wavy" ? 1 : 3;
    for (let r = 0; r < rows; r++) { g.beginPath(); for (let i = 0; i <= 40; i++) { const px = x - 10 + i * (w + 20) / 40, py = y + h / 2 + (rows > 1 ? (r - 1) * h * .3 : 0) + Math.sin(i * .9 + r) * h * (I.k === "wavy" ? .18 : .2); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
    if (I.k === "wavy") { g.lineWidth = 3; g.strokeStyle = "#1e1412"; g.stroke(); }
  } else if (I.k === "cream") {
    g.fillStyle = I.c; g.beginPath(); for (let i = 0; i <= 8; i++) { const px = x + i * w / 8; g.arc(px, y + h * .55, h * .55, Math.PI, 0); } g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); g.fill(); g.stroke();
  } else if (I.k === "drizzle") {
    g.strokeStyle = I.c; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); for (let i = 0; i <= 30; i++) { const px = x + 10 + i * (w - 20) / 30, py = y + h / 2 + Math.sin(i * 1.3) * h * .35; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
  }
  g.restore();
}
function drawBread(g, cx, y, w, h, top) {
  g.save(); g.fillStyle = "#e9b872"; g.strokeStyle = "#1e1412"; g.lineWidth = 5;
  if (top) { g.beginPath(); g.moveTo(cx - w / 2, y + h); g.lineTo(cx - w / 2, y + h * .55); g.bezierCurveTo(cx - w / 2, y - h * .25, cx + w / 2, y - h * .25, cx + w / 2, y + h * .55); g.lineTo(cx + w / 2, y + h); g.closePath(); }
  else rr(g, cx - w / 2, y, w, h, 16);
  g.fill(); g.stroke();
  g.fillStyle = "#f6d9a3"; if (top) { g.beginPath(); g.ellipse(cx, y + h * .5, w * .4, h * .28, 0, 0, 7); g.fill(); } else { rr(g, cx - w / 2 + 14, y + 10, w - 28, h - 22, 10); g.fill(); }
  g.fillStyle = "rgba(138,90,40,.55)"; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(cx - w * .3 + i * w * .1, y + h * (top ? .35 : .5) + (i % 2) * 8, 4, 2.5, .4, 0, 7); g.fill(); }
  g.restore();
}
/* wrapped-style card kit: bold colour, big shapes, film grain, very little text */
const THEME = {
  happy: { bg: "#ffd23f", sh: "#ff5a36", sh2: "#fff4e2", ink: "#1a0f0a" },
  chill: { bg: "#2ec4b6", sh: "#fde8c8", sh2: "#0b6e5f", ink: "#0d1f1c" },
  oops: { bg: "#ff7a1a", sh: "#ffd23f", sh2: "#c2185b", ink: "#1a0f0a" },
  crazy: { bg: "#ff2e88", sh: "#5b2a86", sh2: "#ffd23f", ink: "#fff4e2" },
  sad: { bg: "#3d5afe", sh: "#9fb0ff", sh2: "#1a237e", ink: "#fff4e2" }
};
const QF = "'Bricolage Grotesque'", SF = "'Instrument Serif'";
let grainC = null;
function grain(g, W, H, amt = .22) {
  if (!grainC) { grainC = document.createElement("canvas"); grainC.width = 540; grainC.height = 675; const x = grainC.getContext("2d"), d = x.createImageData(540, 675); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); }
  g.save(); g.globalAlpha = amt; g.globalCompositeOperation = "overlay"; g.drawImage(grainC, 0, 0, W, H); g.restore();
}
function blob(g, cx, cy, r, seed, col) {
  g.save(); g.fillStyle = col; g.beginPath();
  for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, rr2 = r * (1 + .09 * Math.sin(a * 3 + seed) + .06 * Math.sin(a * 5 + seed * 2)); const x = cx + Math.cos(a) * rr2, y = cy + Math.sin(a) * rr2; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath(); g.fill(); g.restore();
}
function rings(g, cx, cy, r0, n, gap, col, lw = 6) { g.save(); g.strokeStyle = col; g.lineWidth = lw; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(cx, cy, r0 + i * gap, 0, Math.PI * 2); g.stroke(); } g.restore(); }
function cardBase(g, T, n) {
  const W = 1080, H = 1350;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = "left"; g.textBaseline = "alphabetic"; g.letterSpacing = "0px";
  g.fillStyle = T.bg; g.fillRect(0, 0, W, H);
  return { W, H };
}
function cardChrome(g, T, n, W, H) {
  g.fillStyle = T.ink; g.font = `800 34px ${QF}`; g.letterSpacing = "-1px"; g.fillText("jam your 2026", 64, 92);
  g.font = `500 26px ${MF}`; g.letterSpacing = "0px"; g.textAlign = "right"; g.fillText(`${n}/02`, W - 64, 90); g.textAlign = "left";
  g.font = `500 22px ${MF}`; g.globalAlpha = .85; g.fillText("made with jammie", 64, H - 60); g.textAlign = "right"; g.fillText(CFG.APP_URL.replace(/^https?:\/\//, ""), W - 64, H - 60); g.textAlign = "left"; g.globalAlpha = 1;
}
function bigText(g, t, x, y, maxW, max, min, lines, col, lh = .9) {
  let fs = max, L; g.letterSpacing = `${-Math.round(max * .03)}px`;
  do { g.font = `800 ${fs}px ${QF}`; g.letterSpacing = `${-Math.round(fs * .035)}px`; L = wrap(g, t, maxW); fs -= 4; } while ((L.length > lines || L.some(l => g.measureText(l).width > maxW)) && fs > min);
  fs += 4; g.fillStyle = col; L.forEach((l, i) => g.fillText(l, x, y + fs * .82 + i * fs * lh));
  g.letterSpacing = "0px"; return y + fs * .82 + (L.length - 1) * fs * lh;
}
async function drawSandwichCard() {
  await fontsReady(); await Promise.all(["800 100px 'Bricolage Grotesque'", "italic 400 60px 'Instrument Serif'", "500 24px 'Cascadia Mono'"].map(f => document.fonts.load(f))).catch(() => {});
  const cv = $("#cardA"), g = cv.getContext("2d"), T = THEME[R.mix.order[0]];
  const { W, H } = cardBase(g, T, "01");
  const seed = hash(R.who) % 100;
  blob(g, W * .78, H * .62, 380, seed, T.sh); rings(g, W * .78, H * .62, 430, 4, 46, T.sh2, 5);
  blob(g, -40, H * .95, 260, seed + 3, T.sh2);
  grain(g, W, H);
  cardChrome(g, T, "01", W, H);
  g.fillStyle = T.ink; g.font = `italic 400 66px ${SF}`; g.fillText(`${R.who.toLowerCase()}’s 2026 tasted like`, 64, 230);
  const yT = bigText(g, R.S.n, 64, 260, W - 128, 140, 70, 3, T.ink);
  // the sandwich, big and slightly tilted, with a soft shadow, fitted between the title and the number
  const ings = R.S.i, bw = 600, bh = 110, lh = Math.min(96, 300 / ings.length), stack = bh * 1.8 + ings.length * (lh - 4);
  const zoneTop = yT + 50, zoneBot = H - 320, k = Math.min(1, (zoneBot - zoneTop) / (stack + 20));
  const cx = W * .5, top = zoneTop + ((zoneBot - zoneTop) - stack * k) / 2;
  g.save(); g.translate(cx, top); g.scale(k, k); g.rotate(-.06); g.translate(-cx, -top);
  g.shadowColor = "rgba(0,0,0,.28)"; g.shadowBlur = 40; g.shadowOffsetY = 26;
  drawBread(g, cx, top, bw, bh, true); g.shadowColor = "transparent";
  let ly = top + bh - 10; ings.forEach(k => { drawLayer(g, k, cx, ly, bw - 30, lh); ly += lh - 4; });
  drawBread(g, cx, ly, bw, bh * .8, false);
  g.restore();
  // weirdness: one big number + one line
  g.fillStyle = T.ink; g.font = `italic 400 40px ${SF}`; g.fillText("weird-o-meter", 68, H - 262);
  g.font = `800 150px ${QF}`; g.letterSpacing = "-6px"; g.fillText(`${R.S.w}/10`, 60, H - 128); g.letterSpacing = "0px";
  g.textAlign = "right"; g.font = `italic 400 46px ${SF}`; wrap(g, R.S.v, 430).slice(0, 2).forEach((l, i, arr) => g.fillText(l, W - 64, H - 160 - (arr.length - 1 - i) * 50)); g.textAlign = "left";
  g.restore();
  await toImg(cv, "A");
}

/* ---------- card 02: the meme ---------- */
function jarGuy(g, cx, cy, s, o = {}) {
  // our jar character: lid, glass, jam, label, face
  const w = 150 * s, h = 190 * s, x = cx - w / 2, y = cy - h / 2;
  g.save(); g.lineWidth = 5 * s; g.strokeStyle = "#1e1412"; g.lineCap = "round"; g.lineJoin = "round";
  if (o.arms !== false) { g.beginPath(); const a = o.arms || "down"; const ay = cy + 10 * s;
    if (a === "up") { g.moveTo(x + 6 * s, ay); g.lineTo(x - 40 * s, ay - 70 * s); g.moveTo(x + w - 6 * s, ay); g.lineTo(x + w + 40 * s, ay - 70 * s); }
    else if (a === "hug") { g.moveTo(x + 6 * s, ay); g.lineTo(cx - 10 * s, ay + 40 * s); g.moveTo(x + w - 6 * s, ay); g.lineTo(cx + 10 * s, ay + 40 * s); }
    else if (a === "sixseven") { g.moveTo(x + 6 * s, ay); g.lineTo(x - 55 * s, ay - 50 * s); g.moveTo(x + w - 6 * s, ay); g.lineTo(x + w + 55 * s, ay + 10 * s); }
    else { g.moveTo(x + 6 * s, ay); g.lineTo(x - 34 * s, ay + 50 * s); g.moveTo(x + w - 6 * s, ay); g.lineTo(x + w + 34 * s, ay + 50 * s); }
    g.stroke(); }
  g.beginPath(); g.moveTo(cx - 30 * s, y + h); g.lineTo(cx - 34 * s, y + h + 36 * s); g.moveTo(cx + 30 * s, y + h); g.lineTo(cx + 34 * s, y + h + 36 * s); g.stroke();
  g.fillStyle = "rgba(255,255,255,.92)"; rr(g, x, y + 22 * s, w, h - 22 * s, 30 * s); g.fill(); g.stroke();
  g.save(); rr(g, x, y + 22 * s, w, h - 22 * s, 30 * s); g.clip(); g.fillStyle = o.jam || "#d7192f"; g.fillRect(x, y + h * .5, w, h); g.restore();
  rr(g, x, y + 22 * s, w, h - 22 * s, 30 * s); g.stroke();
  g.fillStyle = "#1e1412"; rr(g, x - 6 * s, y, w + 12 * s, 34 * s, 10 * s); g.fill();
  if (o.back) { g.fillStyle = "#fff4e2"; rr(g, x + 10 * s, y + h * .45, w - 20 * s, 48 * s, 8 * s); g.fill(); g.stroke(); g.restore(); return; }
  g.fillStyle = "#fff4e2"; rr(g, x + 10 * s, y + 52 * s, w - 20 * s, 74 * s, 12 * s); g.fill(); g.stroke();
  const ey = y + 82 * s, f = o.face || "happy";
  if (f === "cool") { g.fillStyle = "#1e1412"; rr(g, cx - 52 * s, ey - 14 * s, 44 * s, 24 * s, 8 * s); g.fill(); rr(g, cx + 8 * s, ey - 14 * s, 44 * s, 24 * s, 8 * s); g.fill(); g.fillRect(cx - 10 * s, ey - 8 * s, 20 * s, 5 * s); }
  else if (f === "happy") { g.beginPath(); g.arc(cx - 28 * s, ey + 4 * s, 11 * s, Math.PI * 1.1, Math.PI * 1.9); g.moveTo(cx + 39 * s, ey + 4 * s); g.arc(cx + 28 * s, ey + 4 * s, 11 * s, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  else { g.fillStyle = "#1e1412"; const r = f === "shock" ? 9 : 6; g.beginPath(); g.arc(cx - 28 * s, ey, r * s, 0, 7); g.arc(cx + 28 * s, ey, r * s, 0, 7); g.fill(); if (f === "crazy") { g.beginPath(); g.arc(cx - 28 * s, ey, 14 * s, 0, 7); g.stroke(); g.beginPath(); g.arc(cx + 28 * s, ey, 9 * s, 0, 7); g.stroke(); } }
  const my = y + 112 * s; g.beginPath();
  if (f === "sad") g.arc(cx, my + 12 * s, 14 * s, Math.PI * 1.15, Math.PI * 1.85);
  else if (f === "shock") { g.ellipse(cx, my, 9 * s, 12 * s, 0, 0, 7); }
  else if (f === "calm") { g.moveTo(cx - 14 * s, my); g.lineTo(cx + 14 * s, my); }
  else g.arc(cx, my - 8 * s, 16 * s, Math.PI * .15, Math.PI * .85);
  g.stroke();
  if (f === "sad" && o.tear) { g.fillStyle = "#6bb7ff"; g.beginPath(); g.ellipse(cx + 34 * s, ey + 18 * s, 5 * s, 8 * s, 0, 0, 7); g.fill(); }
  if (o.sweat) { g.fillStyle = "#6bb7ff"; g.beginPath(); g.ellipse(x + w + 4 * s, y + 50 * s, 7 * s, 11 * s, 0, 0, 7); g.fill(); }
  g.restore();
}
function emoji(g, t, x, y, size, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.font = `${size}px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, 0, 0); g.restore(); }
function scene(g, k, S) {
  const C = S / 2, sky = (a, b) => { const gr = g.createLinearGradient(0, 0, 0, S); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, S, S); };
  const flat = c => { g.fillStyle = c; g.fillRect(0, 0, S, S); };
  const rays = c => { g.save(); g.translate(C, C); g.fillStyle = c; for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.beginPath(); g.moveTo(0, 0); g.lineTo(S, -60); g.lineTo(S, 60); g.fill(); } g.restore(); };
  switch (k) {
    case "nihilist": sky("#8fbde3", "#e6f1fa");
      g.fillStyle = "#b9c6d3"; g.beginPath(); g.moveTo(S * .45, S * .6); g.lineTo(S * .7, S * .3); g.lineTo(S * .85, S * .45); g.lineTo(S, S * .28); g.lineTo(S, S * .6); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.moveTo(S * .64, S * .37); g.lineTo(S * .7, S * .3); g.lineTo(S * .75, S * .36); g.fill();
      g.fillStyle = "#f8fbff"; g.fillRect(0, S * .6, S, S * .4);
      for (let i = 0; i < 5; i++) jarGuy(g, S * .08 + i * 34, S * .62, .2, { face: "calm", arms: false });
      jarGuy(g, S * .55, S * .66, .48, { back: true, arms: "down" }); break;
    case "punch": flat("#f2d3a6"); rays("rgba(255,255,255,.25)");
      g.fillStyle = "#b07a4a"; g.strokeStyle = "#1e1412"; g.lineWidth = 5; g.beginPath(); g.arc(C, C + 120, 90, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(C - 70, C + 50, 30, 0, 7); g.arc(C + 70, C + 50, 30, 0, 7); g.fill(); g.stroke();
      g.fillStyle = "#1e1412"; g.beginPath(); g.arc(C - 25, C + 110, 7, 0, 7); g.arc(C + 25, C + 110, 7, 0, 7); g.fill();
      jarGuy(g, C, C - 20, .95, { face: "sad", tear: true, arms: "hug" }); break;
    case "canon": sky("#f5a04a", "#f7d08a");
      for (let i = 0; i < 14; i++) emoji(g, "🍂", (i * 137) % S, (i * 211) % (S * .8), 46, i);
      g.fillStyle = "#8a5a2c"; g.fillRect(0, S * .78, S, S * .22);
      jarGuy(g, C, C + 70, .95, { face: "sad", tear: true }); break;
    case "kidney": flat("#3aa6a0"); rays("rgba(255,255,255,.12)");
      jarGuy(g, C - 60, C + 40, .95, { face: "shock", sweat: true, arms: "up" }); emoji(g, "📱", C + 200, C - 140, 150, .2); g.fillStyle = "#fff"; g.strokeStyle = "#d7192f"; g.lineWidth = 6; rr(g, C - 150, C + 70, 70, 26, 8); g.fill(); g.stroke(); break;
    case "money": flat("#2f7d4a"); rays("rgba(255,255,255,.1)");
      for (let i = 0; i < 12; i++) emoji(g, "💸", (i * 173 + 40) % S, (i * 97) % (S * .7) + 20, 64, (i % 3 - 1) * .3);
      jarGuy(g, C, C + 70, 1, { face: "cool", arms: "up", jam: "#ffcf3f" }); break;
    case "maxxing": flat("#ffcf3f"); rays("rgba(255,255,255,.3)");
      g.fillStyle = "#1e1412"; g.fillRect(C - 220, C - 120, 440, 22); rr(g, C - 260, C - 165, 50, 110, 10); g.fill(); rr(g, C + 210, C - 165, 50, 110, 10); g.fill();
      jarGuy(g, C, C + 70, 1, { face: "happy", arms: "up" }); break;
    case "twenty": flat("#5b2a86"); rays("rgba(255,255,255,.1)");
      emoji(g, "🏆", C + 210, C - 150, 150, .15); for (let i = 0; i < 10; i++) emoji(g, "✨", (i * 151) % S, (i * 83) % (S * .5) + 30, 40);
      jarGuy(g, C - 40, C + 70, 1, { face: "happy", arms: "up" }); break;
    case "sixseven": flat("#d7192f"); rays("rgba(255,255,255,.1)");
      g.fillStyle = "#fff4e2"; g.font = `400 300px ${AF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("6", C - 260, C - 40); g.fillText("7", C + 260, C + 20); g.textAlign = "left"; g.textBaseline = "alphabetic";
      jarGuy(g, C, C + 70, .95, { face: "crazy", arms: "sixseven" }); break;
    case "krrish": sky("#3b2a86", "#2456c8");
      for (let i = 0; i < 9; i++) emoji(g, i % 2 ? "🎵" : "🎶", (i * 191 + 60) % S, (i * 113) % (S * .6) + 40, 56, (i % 3 - 1) * .3);
      emoji(g, "🎤", C + 150, C + 40, 120, -.4); jarGuy(g, C - 60, C + 70, 1, { face: "crazy", arms: "up" }); break;
    case "shield": flat("#8e111f"); rays("rgba(255,207,63,.14)");
      g.fillStyle = "#c9c9c9"; g.strokeStyle = "#1e1412"; g.lineWidth = 6; g.beginPath(); g.arc(C + 190, C + 40, 120, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(C + 190, C + 40, 30, 0, 7); g.stroke();
      g.save(); g.translate(C + 120, C - 110); g.rotate(-.15); g.fillStyle = "#ffcf3f"; g.font = `400 96px ${AF}`; g.fillText("BONG!", 0, 0); g.restore();
      jarGuy(g, C - 110, C + 70, .95, { face: "crazy", arms: "up" }); break;
    case "kindachic": flat("#f7b6c8"); g.fillStyle = "#e88aa6"; rr(g, 60, C + 120, S - 120, 160, 40); g.fill();
      emoji(g, "☕", C + 210, C + 40, 110); emoji(g, "🛋️", C - 250, C + 60, 120);
      jarGuy(g, C - 10, C + 50, .95, { face: "calm" }); break;
    case "new2016": flat("#d8c3a0");
      g.fillStyle = "rgba(90,60,30,.08)"; for (let y = 0; y < S; y += 8) g.fillRect(0, y, S, 3);
      jarGuy(g, C, C + 60, 1, { face: "cool", arms: "up", jam: "#ff8fa3" });
      const vg = g.createRadialGradient(C, C, S * .3, C, C, S * .75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(60,30,10,.5)"); g.fillStyle = vg; g.fillRect(0, 0, S, S); break;
    case "jaldi": flat("#ff8a3d"); rays("rgba(255,255,255,.14)");
      emoji(g, "⏰", C + 210, C - 120, 150, .2); for (let i = 0; i < 6; i++) { g.strokeStyle = "rgba(30,20,18,.5)"; g.lineWidth = 8; g.beginPath(); g.moveTo(80, C - 60 + i * 40); g.lineTo(220, C - 60 + i * 40); g.stroke(); }
      jarGuy(g, C - 40, C + 70, .95, { face: "shock", sweat: true }); break;
    case "sax": flat("#141b33");
      g.strokeStyle = "#d7192f"; g.lineWidth = 12; g.beginPath(); g.moveTo(60, S * .62); g.lineTo(S * .3, S * .55); g.lineTo(S * .5, S * .45); g.lineTo(S * .7, S * .3); g.lineTo(S - 60, S * .12); g.stroke();
      emoji(g, "🎷", S - 150, S * .62, 150, -.2); jarGuy(g, C - 120, C + 110, .85, { face: "shock", sweat: true }); break;
    case "clapcat": flat("#3ac35a");
      g.fillStyle = "#111"; g.beginPath(); g.ellipse(C + 190, C + 120, 95, 120, 0, 0, 7); g.fill(); g.beginPath(); g.arc(C + 190, C - 40, 75, 0, 7); g.fill();
      g.beginPath(); g.moveTo(C + 125, C - 70); g.lineTo(C + 135, C - 150); g.lineTo(C + 175, C - 100); g.moveTo(C + 255, C - 70); g.lineTo(C + 245, C - 150); g.lineTo(C + 205, C - 100); g.fill();
      g.fillStyle = "#ffcf3f"; g.beginPath(); g.ellipse(C + 160, C - 45, 12, 16, 0, 0, 7); g.ellipse(C + 220, C - 45, 12, 16, 0, 0, 7); g.fill();
      g.fillStyle = "#111"; g.beginPath(); g.ellipse(C + 150, C + 40, 26, 40, -.5, 0, 7); g.ellipse(C + 230, C + 40, 26, 40, .5, 0, 7); g.fill();
      jarGuy(g, C - 160, C + 70, .9, { face: "calm" }); break;
  }
}
function memeText(g, t, x, y, maxW, max, fromTop) {
  const T = t.toUpperCase(); let fs = max; g.font = `400 ${fs}px ${AF}`; let lines = wrap(g, T, maxW);
  while ((lines.length > 2 || lines.some(l => g.measureText(l).width > maxW)) && fs > 30) { fs -= 4; g.font = `400 ${fs}px ${AF}`; lines = wrap(g, T, maxW); }
  g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = fs * .16; g.strokeStyle = "#000"; g.fillStyle = "#fff";
  const lh = fs * 1.04, y0 = fromTop ? y + fs : y - (lines.length - 1) * lh;
  lines.forEach((l, i) => { g.strokeText(l, x, y0 + i * lh); g.fillText(l, x, y0 + i * lh); });
  g.textAlign = "left";
}
async function drawMemeCard() {
  await fontsReady(); await Promise.all(["800 100px 'Bricolage Grotesque'", "italic 400 60px 'Instrument Serif'"].map(f => document.fonts.load(f))).catch(() => {});
  const cv = $("#cardB"), g = cv.getContext("2d");
  const m2 = R.mix.order[1] && R.mix.pct[R.mix.order[1]] > 0 && R.mix.order[1] !== R.mix.order[0] ? R.mix.order[1] : ({ happy: "crazy", chill: "happy", oops: "sad", crazy: "chill", sad: "oops" })[R.mix.order[0]];
  const T = THEME[m2];
  const { W, H } = cardBase(g, T, "02");
  const seed = hash(R.who + "m") % 100;
  rings(g, W * .2, H * .3, 160, 5, 50, T.sh, 6); blob(g, W * .95, H * .2, 260, seed, T.sh2);
  grain(g, W, H);
  cardChrome(g, T, "02", W, H);
  g.fillStyle = T.ink; g.font = `italic 400 66px ${SF}`; g.fillText(`if ${R.who.toLowerCase()} was a meme`, 64, 230);
  // the meme, as a tilted sticker
  const S = 760, px = (W - S) / 2, py = 290;
  g.save(); g.translate(W / 2, py + S / 2); g.rotate(.035); g.translate(-W / 2, -(py + S / 2));
  g.shadowColor = "rgba(0,0,0,.3)"; g.shadowBlur = 40; g.shadowOffsetY = 24; g.fillStyle = "#fff"; rr(g, px - 16, py - 16, S + 32, S + 32, 26); g.fill(); g.shadowColor = "transparent";
  g.save(); g.translate(px, py); rr(g, 0, 0, S, S, 14); g.clip(); scene(g, R.mk, S);
  memeText(g, R.M.top(R.who), S / 2, 22, S - 60, 78, true); memeText(g, R.M.bot(R.who), S / 2, S - 34, S - 60, 78, false);
  g.restore(); g.restore();
  const yEnd = bigText(g, R.M.n, 64, py + S + 50, W - 128, 92, 54, 1, T.ink);
  g.font = `500 22px ${MF}`; const tag = R.M.r; const tw = g.measureText(tag).width + 32;
  g.strokeStyle = T.ink; g.lineWidth = 3; rr(g, 64, yEnd + 30, tw, 46, 23); g.stroke(); g.fillStyle = T.ink; g.fillText(tag, 80, yEnd + 61);
  g.restore();
  await toImg(cv, "B");
}
const files = {};
async function toImg(cv, k) {
  const blob = await new Promise(r => cv.toBlob(r, "image/png"));
  const slug = (R.who.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "my") + (k === "A" ? "-2026-sandwich.png" : "-2026-meme.png");
  files[k] = blob ? new File([blob], slug, { type: "image/png" }) : null;
  $("#img" + k).src = cv.toDataURL("image/png");
}

/* ---------- share: one button; everything else in a sheet ---------- */
const challengeLink = () => `${CFG.APP_URL}/?c=${b64.enc({ n: R.who, s: R.sk, m: R.mk })}`;
const caption = () => `${R.who}’s 2026 was a ${R.S.n} (weird-o-meter ${R.S.w}/10) and basically ${R.M.n}. what was yours? 6 taps → ${challengeLink()}  (made with @jammie)`;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2800); }
const both = () => [files.A, files.B].filter(Boolean);
function canShare(f) { try { return !!(f.length && navigator.canShare && navigator.canShare({ files: f })); } catch (_) { return false; } }
$("#shareBtn").addEventListener("click", async () => {
  track("share_tap");
  const f = both();
  if (canShare(f)) {
    try { await navigator.share({ files: f, text: caption() }); track("share_done", { via: "native" }); toast("posted? now watch them try."); }
    catch (e) { if (e && e.name !== "AbortError") openSheet("#sSheet"); }
    return;
  }
  openSheet("#sSheet");
});
$("#moreBtn").addEventListener("click", () => { track("share_more"); openSheet("#sSheet"); });
async function saveAll() { for (const f of both()) { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); await new Promise(r => setTimeout(r, 300)); } }
async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (_) { return false; } }
$("#sSheet").addEventListener("click", async e => {
  const b = e.target.closest("[data-share]"); if (!b) return;
  const how = b.dataset.share; track("share_done", { via: how });
  if (how === "li") {
    await saveAll(); const ok = await copy(caption());
    toast(ok ? "cards saved + caption copied. paste it on linkedin." : "cards saved. opening linkedin.");
    setTimeout(() => window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(challengeLink()), "_blank", "noopener"), 900);
  } else if (how === "ig") {
    if (canShare(both())) { try { await navigator.share({ files: both() }); return; } catch (_) {} }
    await saveAll(); await copy(challengeLink()); toast("cards saved + link copied. post them with a link sticker.");
    if (/android|iphone|ipad/i.test(navigator.userAgent)) setTimeout(() => { location.href = "instagram://story-camera"; }, 1000);
  } else if (how === "wa") {
    window.open("https://wa.me/?text=" + encodeURIComponent(caption()), "_blank", "noopener");
  } else if (how === "copy") {
    toast((await copy(challengeLink())) ? "challenge link copied." : challengeLink());
  } else if (how === "dl") { await saveAll(); toast("both cards saved."); }
});

/* ---------- sheets ---------- */
let lastFocus = null;
function openSheet(sel) { lastFocus = document.activeElement; const s = $(sel); s.hidden = false; if (MOTION) G.from(sel + " .in", { y: 60, opacity: 0, duration: .4, ease: "expo.out" }); s.querySelector("button,a").focus(); }
function closeSheet(s) { s.hidden = true; lastFocus && lastFocus.focus(); }
$$(".sheet").forEach(s => { s.addEventListener("click", e => { if (e.target === s || e.target.closest("[data-close]")) closeSheet(s); }); s.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(s); }); });
$("#whatJ").addEventListener("click", () => { track("what_jammie"); openSheet("#jSheet"); });

/* ---------- waitlist + again ---------- */
$$(".wl").forEach(a => { a.href = CFG.WAITLIST_URL; a.addEventListener("click", () => track("waitlist")); });
$("#again").addEventListener("click", () => {
  track("replay");
  $("#result").hidden = true; document.body.classList.remove("lock");
  nameIn.value = ""; typed = false; jamHex = "#d7192f"; jar && (jar.setLabel("your 2026"), jar.fill(.15), jar.color("#d7192f"), jar.open(false));
  enter($("#p0")); nameIn.focus();
});
const deck = $("#deck");
deck.addEventListener("scroll", () => { const second = deck.scrollLeft > deck.clientWidth * .3; $("#swipehint").textContent = second ? "← card 1" : "swipe for card 2 →"; $$(".tabb").forEach((b, k) => b.classList.toggle("on", k === (second ? 1 : 0))); }, { passive: true });

/* ---------- intro ---------- */
function intro() {
  if (!MOTION) return;
  const tl = G.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".bar > *", { y: -40, opacity: 0, stagger: .08, duration: .6 }, 0)
    .from("#jar, .jarFallback", { y: -innerHeight * .5, rotate: -14, duration: 1.1, ease: "bounce.out" }, .1)
    .from(".shadow", { scaleX: .2, opacity: 0, duration: 1 }, .3)
    .fromTo("#p0", { y: 40, opacity: 0, rotate: 1.2 }, { y: 0, opacity: 1, rotate: 0, duration: .8 }, .25);
  if (window.SplitText) tl.from(split($("#h0")).words, { yPercent: 110, duration: .7, stagger: .04 }, .4);
  tl.from("#p0 .tab, #p0 .chal", { y: -12, opacity: 0, duration: .5 }, .55).from(".namefield, .hint, .lede", { y: 12, opacity: 0, stagger: .06, duration: .5 }, .6);
}
document.fonts ? document.fonts.ready.then(intro) : intro();
track("land");
window.__jam = { state: () => ({ who, grp, step, R: R && { sk: R.sk, mk: R.mk, mix: R.mix.pct, secs: R.secs, tip: R.tip } }), challengeLink: () => R && challengeLink(), _force: (sk, mk) => { if (R) { R.sk = sk; R.S = SANDWICH[sk]; R.mk = mk; R.M = MEMES[mk]; return Promise.all([drawSandwichCard(), drawMemeCard()]); } } };
