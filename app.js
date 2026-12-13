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
/* copy style: sentence case on screen, proper nouns spelled properly, brand "jammie" kept lowercase as jammie writes it */
const PROPER = [["ravi kishan", "Ravi Kishan"], ["krrish", "Krrish"], ["google india", "Google India"], ["iphone", "iPhone"], ["elvis presley", "Elvis Presley"], ["elvis", "Elvis"], ["japanese", "Japanese"], ["october", "October"], ["mumbai", "Mumbai"], ["gujarati", "Gujarati"], ["maggi", "Maggi"], ["shopify", "Shopify"], ["meta", "Meta"], ["google", "Google"], ["klaviyo", "Klaviyo"], ["slack", "Slack"], ["linkedin", "LinkedIn"], ["instagram", "Instagram"], ["whatsapp", "WhatsApp"], ["chatgpt", "ChatGPT"], ["claude", "Claude"], ["pb&j", "PB&J"], ["pb,", "PB,"], ["q3", "Q3"], ["dm", "DM"], ["ai", "AI"], ["i", "I"], ["i’m", "I’m"], ["i’ll", "I’ll"]];
const proper = t => PROPER.reduce((a, [k, v]) => a.replace(new RegExp(`(^|[^\\p{L}])${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}])`, "giu"), (m, pre) => pre + v), String(t ?? ""));
const sc = t => proper(t).replace(/(^|[.?!…]\s+)([“"‘*(]*)(\p{Ll})/gu, (m, a, q, c) => a + q + c.toUpperCase()).replace(/^Jammie\b/, "jammie").replace(/([.?!]\s+)Jammie\b/g, "$1jammie");
const clean = v => String(v || "").replace(/\s+/g, " ").trim().slice(0, 22);
const MOODS = ["happy", "chill", "oops", "crazy", "sad"];
const MOOD_LABEL = { happy: "happy moments", chill: "chill moments", oops: "oops moments", crazy: "crazy moments", sad: "sad moments" };
const MOOD_COL = { happy: "#ffcf3f", chill: "#5fbf9f", oops: "#ff8a3d", crazy: "#e1306c", sad: "#6b8cff" };

/* ---------- what's your jam of 2026: 3 groups × 5 questions (each answer adds moods) ---------- */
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
  pickle: { n: "pickle", c: "#7fa83a", k: "coins" }, choc: { n: "chocolate", c: "#7a3f22", k: "spread" }, pb: { n: "peanut butter", c: "#c98a3e", k: "spread" },
  banana: { n: "banana", c: "#f3d55b", k: "coins" }, bacon: { n: "bacon", c: "#c2453b", k: "wavy" }, cream: { n: "whipped cream", c: "#fff8ef", k: "cream" },
  straw: { n: "strawberries", c: "#e0243a", k: "coins" }, cuc: { n: "cucumber", c: "#9ccc65", k: "coins" }, butter: { n: "butter", c: "#ffe58a", k: "spread" },
  cheese: { n: "cheese", c: "#ffc93c", k: "slice" }, maggi: { n: "maggi noodles", c: "#f2c14e", k: "noodles" }, mayo: { n: "mayo", c: "#fff3cf", k: "spread" },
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

/* ---------- bet card 02: the meme (classic desi + global meme photos, with your name in the caption bar) ---------- */
const MEMES = {
  sapne: { n: "Sapne dekhna achi baat hai", img: "sapne", keep: "bottom", top: n => `${n} planning 2027 after one good month` },
  scream: { n: "The screaming kid", img: "scream", top: n => `${n} when something finally worked in 2026` },
  moye: { n: "Moye moye", img: "moye", top: n => `${n}’s big 2026 plan, by December` },
  choti: { n: "Choti bachhi ho kya?", img: "choti", top: n => `${n} after one bad week in 2026` },
  pineapple: { n: "Good morning pineapple", img: "pineapple", keep: "top", top: n => `${n} greeting every customer in 2026` },
  sonam: { n: "Sonam, it’s done, bro", img: "sonam", top: n => `${n} closing the books on 2026` }
};
const POOLS = { happy: ["sapne", "pineapple"], chill: ["pineapple", "sonam"], oops: ["choti", "moye"], crazy: ["scream", "sapne"], sad: ["moye", "sonam"] };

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
  $("#chalTxt").innerHTML = `<b>${esc(nb)}</b>’s 2026 was ${esc(proper(SANDWICH[challenger.s].n))} and ${esc(proper(MEMES[challenger.m].n))}. What was yours?`;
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
  G.fromTo(el, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: "expo.out" });
  G.fromTo(el.querySelectorAll(".chip, .grp"), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .35, stagger: .035, ease: "expo.out", delay: .06, clearProps: "transform,opacity" });
}
function leave(el, dir = -1) {
  return new Promise(res => {
    if (!MOTION) { el.hidden = true; return res(); }
    G.to(el, { x: dir * 60, opacity: 0, duration: .22, ease: "power2.in", onComplete: () => { el.hidden = true; G.set(el, { clearProps: "all" }); res(); } });
  });
}

/* ---------- the flow: every answer is a scoop of jam ---------- */
const KIND = ["Your best bit", "The low point", "A first", "The lesson", "Next time"];
const CHECK = '<svg aria-hidden="true" class="ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
let who = "", named = false, step = 0, picks = [], t0 = 0, busy = false;
function renderQ() {
  const q = Q[step];
  $("#qn").textContent = String(step + 1).padStart(2, "0"); $("#pq").setAttribute("aria-label", `Question ${step + 1} of ${Q.length}`);
  $("#qkind").textContent = KIND[step] || "";
  unsplit($("#qtitle")); $("#qtitle").textContent = sc(q.t);
  $("#chips").classList.remove("locked");
  $("#chips").innerHTML = q.o.map((x, i) => `<button class="chip" data-i="${i}"><span class="k" aria-hidden="true">${"abcd"[i]}</span><span>${esc(sc(x.l))}</span>${CHECK}</button>`).join("");
  $("#jamfill").style.width = (step / Q.length * 100) + "%";
}
function qIn() {
  if (!MOTION) return;
  const tl = G.timeline({ defaults: { ease: "expo.out" } });
  tl.fromTo("#qbody", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .3, clearProps: "transform,opacity" }, 0);
  if (window.SplitText) tl.from(split($("#qtitle")).words, { yPercent: 110, duration: .55, stagger: .035 }, 0);
  tl.fromTo("#chips .chip", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .32, stagger: .03, ease: "expo.out", clearProps: "transform,opacity" }, .04);
  return tl;
}
function qOut() { return MOTION ? G.to("#qbody", { opacity: 0, y: -12, duration: .22, ease: "power2.in" }) : Promise.resolve(); }
$("#p0").addEventListener("submit", async e => {
  e.preventDefault();
  const g = (e.submitter && e.submitter.dataset.g) || null;
  if (!g) { $(".grp").focus(); return; }
  grp = g; Q = GROUPS[g].Q;
  named = !!clean(nameIn.value); who = clean(nameIn.value) || GROUPS[g].def;
  jar && (jar.setLabel(who), jar.open(true), jar.speed(.15));
  picks = []; step = 0; t0 = performance.now(); jamHex = "#d7192f";
  track("start", { g }); nameIn.blur(); Object.keys(MEMES).forEach(loadMeme);
  if (MOTION) await G.to("#p0", { opacity: 0, y: -16, duration: .28, ease: "power2.in" });
  $("#p0").hidden = true; G && G.set("#p0", { clearProps: "all" });
  renderQ(); $("#pq").hidden = false;
  if (MOTION) G.fromTo("#pq", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5, ease: "expo.out" });
  qIn();
});
$("#chips").addEventListener("click", async e => {
  const b = e.target.closest(".chip"); if (!b || busy) return;
  busy = true;
  const x = Q[step].o[+b.dataset.i]; picks[step] = x;
  const top = Object.keys(x.m).sort((p, q) => x.m[q] - x.m[p])[0], col = MOOD_COL[top];
  b.classList.add("picked"); $("#chips").classList.add("locked");
  const n = step + 1;
  $("#jamfill").style.width = (n / Q.length * 100) + "%"; $("#jamfill").style.background = mixCol(col, true);
  // the scoop: a spoon brings a dollop of this answer's colour and tips it into the jar
  await new Promise(res => { if (!jar) return res(); jar.scoop(col, () => { jar.fill(.12 + n * .175); jar.color(mixCol(col)); }); setTimeout(res, MOTION ? 720 : 120); });
  step++;
  if (step < Q.length) { await qOut(); renderQ(); qIn(); busy = false; }
  else { busy = false; setTimeout(reveal, 380); }
});
let jamHex = "#d7192f";
function mixCol(c, peek) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const a = p(jamHex), b = p(c); const out = "#" + a.map((v, i) => Math.round(v * .65 + b[i] * .35).toString(16).padStart(2, "0")).join(""); if (!peek) jamHex = out; return out; }
$("#qback").addEventListener("click", async () => {
  if (busy) return;
  if (step === 0) { if (MOTION) await G.to("#pq", { opacity: 0, y: 16, duration: .22 }); $("#pq").hidden = true; G && G.set("#pq", { clearProps: "all" }); jar && jar.open(false); enter($("#p0")); return; }
  step--; await qOut(); renderQ(); qIn();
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
  const tq = Q.findIndex(q => q.tip), ti = Q[tq].o.indexOf(picks[tq]);
  R = { who, sTitle: named ? `${who}’s sandwich` : "My sandwich", mix, sk, S: SANDWICH[sk], mk, M: MEMES[mk], tip: GROUPS[grp].tips[ti] || "", made: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }), secs: (performance.now() - t0) / 1000 };
  track("result", { s: sk, m: mk, g: grp });
  jar && (jar.fill(1), jar.open(false), jar.speed(2.4));
  if (MOTION) await G.to("#pq", { opacity: 0, y: -16, duration: .3 }); $("#pq").hidden = true; G && G.set("#pq", { clearProps: "all" });
  fillLabels();
  drawSandwichCard(); drawMemeCard();
  const w = $("#wipe");
  if (MOTION) { await new Promise(r => setTimeout(r, 800)); jar && jar.pop(); await G.to(w, { opacity: 1, duration: .28, ease: "power2.in" }); }
  $("#result").hidden = false; document.body.classList.add("lock"); $("#result").scrollTop = 0;
  setTab(0, true); $("#deck").scrollLeft = 0; requestAnimationFrame(() => window.__dockCheck && window.__dockCheck());
  jar && jar.speed(.45);
  if (!R.marked) { R.marked = true; mark([["#r-h em", { type: "underline", color: "#ffcf3f", strokeWidth: 3.5, padding: 2 }], [".jcard h3 em", { type: "highlight", color: "rgba(255,207,63,.45)", padding: 2 }]], 1500); }
  if (MOTION) {
    G.to(w, { opacity: 0, duration: .55, ease: "power2.out", delay: .05 });
    const tl = G.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".labelcard", { y: 90, scale: .96, opacity: 0, duration: .9, stagger: .1 }, 0)
      .from(".lc-top, .lc-foot", { opacity: 0, duration: .4 }, .3);
    if (window.SplitText) tl.from(split($("#lcBrand")).words, { yPercent: 110, duration: .6, stagger: .04 }, .35);
    tl.from("#lcType", { scale: 1.5, opacity: 0, duration: .32, ease: "power3.in" }, .75)
      .from("#facts .layer", { scaleY: 0, transformOrigin: "50% 100%", duration: .7, stagger: .12, ease: "power2.out" }, .85)
      .from("#facts .moodlist li", { x: 10, opacity: 0, duration: .45, stagger: .06, clearProps: "transform,opacity" }, .9)
      .from("#sandMini", { y: 20, opacity: 0, duration: .6 }, .5)
      .from(".lc-draft, .lc-flex", { y: 14, opacity: 0, stagger: .1, duration: .5 }, 1.05)
      .from(".tabs, .swipehint", { y: -10, opacity: 0, duration: .5 }, .6)
      .from(".r-side > *", { y: 16, opacity: 0, stagger: .06, duration: .6 }, .55);
  }
}
const MOOD_SHOW = ["happy", "chill", "oops", "crazy", "sad"];
const MOOD_INK = { happy: "#b98a00", chill: "#2f9c7a", oops: "#e06a1b", crazy: "#cf2a68", sad: "#4d6fe0" };
const MOOD_SUB = { happy: "the wins", chill: "the easy days", oops: "the slip-ups", crazy: "the wild bits", sad: "the hard days" };
/* your year as a jar of jam, filled in layers: the biggest mood at the bottom */
function moodJar(mix) {
  const order = mix.order.filter(m => mix.pct[m] > 0), FILL = 100, BOT = 146;
  let y = BOT, layers = "";
  order.forEach((m, i) => {
    const h = FILL * mix.pct[m] / 100, top = y - h, w = i === order.length - 1 ? 4 : 3;
    layers += `<path class="layer" d="M0 ${y + 2}V${top + w}Q15 ${top - w} 30 ${top + w}T60 ${top + w}T90 ${top + w}T120 ${top + w}V${y + 2}Z" fill="${MOOD_COL[m]}"/>`;
    y = top;
  });
  const svg = `<svg class="jarviz" viewBox="0 0 120 160" aria-hidden="true"><defs><clipPath id="jarClip"><rect x="14" y="30" width="92" height="120" rx="22"/></clipPath></defs>
    <g clip-path="url(#jarClip)"><rect x="0" y="0" width="120" height="160" fill="#fdf7ee"/>${layers}</g>
    <rect x="14" y="30" width="92" height="120" rx="22" fill="none" stroke="#1e1412" stroke-width="3"/>
    <rect x="24" y="44" width="7" height="58" rx="3.5" fill="#fff" opacity=".7"/>
    <rect x="20" y="10" width="80" height="22" rx="6" fill="#d7192f" stroke="#1e1412" stroke-width="3"/>
    <path d="M28 17h64" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/></svg>`;
  const list = MOOD_SHOW.slice().sort((p, q) => mix.pct[q] - mix.pct[p]).map((m, i) =>
    `<li class="${i === 0 ? "top" : ""}${mix.pct[m] ? "" : " zero"}" style="--c:${MOOD_INK[m]}"><span class="pct">${mix.pct[m]}%</span><span><b>${sc(m)}</b><small>${MOOD_SUB[m]}</small></span></li>`).join("");
  const [a, b, c] = order, pct = mix.pct;
  const verdict = !b ? `All <b>${a}</b>. A one-flavour year.` : `Mostly <b>${a}</b>, with a spoon of <b>${b}</b>${c ? ` and a pinch of <b>${c}</b>` : ""}.`;
  return `<div class="fx">${svg}<ol class="moodlist">${list}</ol></div><p class="verdict">${verdict}</p>`;
}
function fillLabels() {
  $("#lcBatch").textContent = `made ${R.made}`;
  unsplit($("#lcBrand")); $("#lcBrand").textContent = R.sTitle;
  $("#lcFlav").textContent = proper(R.S.n);
  $("#lcType").textContent = R.S.w >= 8 ? `Certified weird · ${R.S.w}/10` : R.S.w >= 5 ? `Weird but works · ${R.S.w}/10` : `A classic · ${R.S.w}/10`;
  $("#lcFlex").textContent = "“" + sc(R.S.v) + "” " + sc(R.S.f);
  $("#facts").innerHTML = moodJar(R.mix);
  $("#lcTip").textContent = sc(R.tip);
  $$(".lcUrl").forEach(e => e.textContent = CFG.APP_URL.replace(/^https?:\/\//, ""));
  $("#lcMemeFor").innerHTML = `If <b>${esc(R.who)}</b> was a meme`;
  $("#lcMeme").textContent = R.M.n;
  $("#lcSrc").hidden = true;
  const [a, b] = R.mix.order;
  $("#lcWhy").textContent = `Why you got it: your year was ${R.mix.pct[a]}% ${a}${R.mix.pct[b] ? ` + ${R.mix.pct[b]}% ${b}` : ""}.`;
  $("#memeMini").setAttribute("aria-label", `Meme: “${R.M.top(R.who)}”, with the ${R.M.n} picture`);
  $("#rKick").textContent = challenger ? `${clean(challenger.n)} got ${proper(SANDWICH[challenger.s].n)}. You got…` : "Your 2026, jarred";
  // mini art on the labels
  fontsReady().then(() => {
    const sm = $("#sandMini"), sg = sm.getContext("2d"); sg.clearRect(0, 0, sm.width, sm.height);
    const ings = R.S.i, bw = 560, bh = 92, lh = Math.min(84, 260 / ings.length), cx = 450, stack = bh * 1.8 + ings.length * (lh - 4), top = (400 - stack) / 2;
    sg.save(); sg.translate(cx, 200); sg.rotate(-.04); sg.translate(-cx, -200);
    drawBread(sg, cx, top, bw, bh, true); let ly = top + bh - 8; ings.forEach(k => { drawLayer(sg, k, cx, ly, bw - 24, lh); ly += lh - 4; }); drawBread(sg, cx, ly, bw, bh * .8, false);
    sg.restore();
    memeComposite(R.mk, R.who, 760).then(comp => { const mm = $("#memeMini"); mm.width = comp.width; mm.height = comp.height; mm.getContext("2d").drawImage(comp, 0, 0); });
  });
}
function setTab(i, quiet) {
  $$(".tabb").forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
  const cs = [$("#cardS"), $("#cardM")];
  if (innerWidth >= 960) { cs.forEach((c, k) => c.classList.toggle("off", k !== i)); if (MOTION && !quiet) G.fromTo(cs[i], { rotateY: -28, x: 50, opacity: 0 }, { rotateY: 0, x: 0, opacity: 1, duration: .6, ease: "expo.out" }); }
  else { cs.forEach(c => c.classList.remove("off")); if (!quiet) $("#deck").scrollTo({ left: cs[i].offsetLeft - 22, behavior: MOTION ? "smooth" : "auto" }); }
}
$$(".tabb").forEach(b => b.addEventListener("click", () => setTab(+b.dataset.t)));

/* ---------- drawing helpers ---------- */
const DF = "'Fraunces'", BF = "'Atkinson Hyperlegible'", MF = "'Cascadia Mono'", AF = "'Anton'";
const fontsReady = () => Promise.all(["600 100px 'Fraunces'", "italic 500 40px 'Fraunces'", "400 30px 'Atkinson Hyperlegible'", "700 30px 'Atkinson Hyperlegible'", "italic 400 30px 'Atkinson Hyperlegible'", "600 24px 'Cascadia Mono'", "400 60px 'Anton'"].map(f => document.fonts.load(f))).catch(() => {});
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
  g.fillStyle = "#fff4e2"; g.font = `600 24px ${MF}`; g.textBaseline = "middle"; g.fillText(`BET CARD ${n}`, x0 + 28, y0 + 38);
  g.textAlign = "right"; g.fillText(title.toUpperCase(), x0 + cw - 28, y0 + 37); g.textAlign = "left";
  g.fillStyle = "#ecd9b8"; g.fillRect(x0, y0 + ch - 64, cw, 64); g.fillStyle = "#1e1412"; g.fillRect(x0, y0 + ch - 70, cw, 6);
  g.font = `600 22px ${MF}`; g.fillText("JAM YOUR 2026 · MADE WITH JAMMIE", x0 + 28, y0 + ch - 32);
  g.textAlign = "right"; g.fillText(CFG.APP_URL.replace(/^https?:\/\//, "").toUpperCase(), x0 + cw - 28, y0 + ch - 32); g.textAlign = "left";
  g.restore(); g.textBaseline = "alphabetic";
  return { x0, y0, cw, ch, L: x0 + 44, inner: cw - 88 };
}

/* ---------- card 01: the sandwich ---------- */
/* ---------- illustrated sandwich parts: soft ink, warm shading, nothing blocky ---------- */
const INK = "#3b2418";
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255, f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(r)},${f(gg)},${f(b)})`; }
function rrp(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
function drawBread(g, cx, y, w, h, top) {
  const x = cx - w / 2;
  g.save(); g.lineJoin = "round"; g.lineWidth = 4; g.strokeStyle = INK;
  const grd = g.createLinearGradient(0, y, 0, y + h); grd.addColorStop(0, top ? "#d98a3d" : "#e7a75c"); grd.addColorStop(1, top ? "#eab06a" : "#c97a35");
  rrp(g, x, y, w, h, top ? [h * .7, h * .7, 16, 16] : [14, 14, h * .45, h * .45]); g.fillStyle = grd; g.fill(); g.stroke();
  // soft crumb
  g.fillStyle = "#f8e2b4"; rrp(g, x + 12, y + (top ? h * .28 : 10), w - 24, h * (top ? .5 : .55), top ? [h * .4, h * .4, 10, 10] : [10, 10, h * .3, h * .3]); g.fill();
  g.fillStyle = "rgba(201,140,70,.35)"; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(x + 30 + (i * 53) % (w - 60), y + h * (top ? .4 : .32) + ((i * 7) % 3) * h * .1, 3 + (i % 3), 2, 0, 0, 7); g.fill(); }
  if (top) { // gloss + a few seeds
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(x + w * .1, y + h * .42); g.quadraticCurveTo(x + w * .2, y + h * .14, x + w * .38, y + h * .1); g.stroke();
    g.fillStyle = "#fff3d6"; g.strokeStyle = INK; g.lineWidth = 1.5; for (let i = 0; i < 7; i++) { g.save(); g.translate(cx - w * .32 + i * w * .1, y + h * .12 + (i % 2) * 6); g.rotate((i % 3 - 1) * .5); g.beginPath(); g.ellipse(0, 0, 6, 3, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  }
  g.restore();
}
function drawLayer(g, ing, cx, y, w, h) {
  const I = ING[ing], x = cx - w / 2, c = I.c;
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.lineWidth = 3.5; g.strokeStyle = INK;
  const k = I.k;
  if (k === "spread") {
    // a melty layer with drips and a glossy streak
    g.beginPath(); g.moveTo(x - 6, y + h * .25);
    for (let i = 0; i <= 20; i++) g.lineTo(x - 6 + i * (w + 12) / 20, y + h * .22 + Math.sin(i * 1.1) * h * .06);
    g.lineTo(x + w + 6, y + h * .75);
    const drips = [.82, .6, .35, .15];
    let px = x + w + 6;
    drips.forEach(d => { const dx = x + w * d; g.lineTo(dx + 18, y + h * .75); g.bezierCurveTo(dx + 16, y + h * 1.25, dx - 16, y + h * 1.25, dx - 18, y + h * .75); });
    g.lineTo(x - 6, y + h * .75); g.closePath();
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, shade(c, .18)); gr.addColorStop(1, shade(c, -.12)); g.fillStyle = gr; g.fill(); g.stroke();
    g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 5; g.beginPath(); g.moveTo(x + w * .12, y + h * .38); g.quadraticCurveTo(x + w * .3, y + h * .3, x + w * .5, y + h * .38); g.stroke();
  } else if (k === "slice") { // cheese / potato patty
    const isCheese = ing === "cheese";
    g.beginPath(); g.moveTo(x - 18, y + h * .2); g.lineTo(x + w + 18, y + h * .2); g.lineTo(x + w + 18, y + h * .7);
    if (isCheese) { g.lineTo(x + w * .85, y + h * .7); g.lineTo(x + w * .8, y + h * 1.15); g.lineTo(x + w * .74, y + h * .7); g.lineTo(x + w * .22, y + h * .7); g.lineTo(x + w * .16, y + h * 1.05); g.lineTo(x + w * .1, y + h * .7); }
    g.lineTo(x - 18, y + h * .7); g.closePath();
    g.fillStyle = isCheese ? "#ffc93c" : "#e9b44c"; g.fill(); g.stroke();
    g.fillStyle = isCheese ? "#f2b01e" : "#7aa84a";
    for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + 50 + i * (w - 100) / 5, y + h * .45 + (i % 2) * 6, isCheese ? 8 : 3, isCheese ? 5 : 3, 0, 0, 7); g.fill(); }
  } else if (k === "coins") {
    const n = 5, sw = w / n;
    for (let i = 0; i < n; i++) {
      const px = x + sw * (i + .5), py = y + h * .5, rx = sw * .58, ry = h * .46;
      g.save(); g.translate(px, py);
      if (ing === "straw") {
        g.fillStyle = "#e23b4a"; g.beginPath(); g.moveTo(0, ry); g.bezierCurveTo(-rx * 1.1, ry * .2, -rx * .9, -ry, 0, -ry * .7); g.bezierCurveTo(rx * .9, -ry, rx * 1.1, ry * .2, 0, ry); g.fill(); g.stroke();
        g.fillStyle = "#ff9aa5"; g.beginPath(); g.ellipse(0, -ry * .1, rx * .38, ry * .5, 0, 0, 7); g.fill();
        g.fillStyle = "#ffe08a"; for (let s2 = 0; s2 < 6; s2++) { g.beginPath(); g.ellipse(Math.cos(s2) * rx * .6, Math.sin(s2 * 1.7) * ry * .45, 2, 3, 0, 0, 7); g.fill(); }
      } else {
        const P = { pickle: ["#6f9e35", "#a9cf5f", "#d6eb9c"], banana: ["#f3d265", "#fbe9a3", "#fff6d2"], cuc: ["#3f7f34", "#bfe28f", "#e6f5c8"], tomato: ["#d6332a", "#ef5a44", "#f9a08a"] }[ing] || [c, shade(c, .3), shade(c, .6)];
        g.fillStyle = P[0]; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 7); g.fill(); g.stroke();
        g.fillStyle = P[1]; g.beginPath(); g.ellipse(0, 0, rx * .8, ry * .78, 0, 0, 7); g.fill();
        g.fillStyle = P[2];
        if (ing === "tomato") { for (let s2 = 0; s2 < 3; s2++) { const a = s2 / 3 * Math.PI * 2; g.beginPath(); g.ellipse(Math.cos(a) * rx * .38, Math.sin(a) * ry * .38, rx * .2, ry * .2, a, 0, 7); g.fill(); } }
        else if (ing === "pickle") { for (let s2 = 0; s2 < 8; s2++) { const a = s2 / 8 * Math.PI * 2; g.beginPath(); g.ellipse(Math.cos(a) * rx * .45, Math.sin(a) * ry * .45, 3, 4, a, 0, 7); g.fill(); } g.strokeStyle = "rgba(59,36,24,.35)"; g.lineWidth = 1.5; for (let s2 = 0; s2 < 14; s2++) { const a = s2 / 14 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * rx * .82, Math.sin(a) * ry * .82); g.lineTo(Math.cos(a) * rx * .95, Math.sin(a) * ry * .95); g.stroke(); } }
        else { g.beginPath(); g.ellipse(0, 0, rx * .3, ry * .3, 0, 0, 7); g.fill(); if (ing === "banana") { g.fillStyle = "#b98a3a"; for (let s2 = 0; s2 < 3; s2++) { g.beginPath(); g.arc(Math.cos(s2 * 2.1) * rx * .12, Math.sin(s2 * 2.1) * ry * .12, 2.2, 0, 7); g.fill(); } } }
      }
      g.restore();
    }
  } else if (k === "chunks") {
    const cols = ing === "kimchi" ? ["#e04a2a", "#f07a3a", "#f6d6b0"] : ["#e8c7a5", "#d9a982", "#f3dcc4"];
    for (let i = 0; i < 9; i++) {
      const px = x + 20 + i * (w - 40) / 8, py = y + h * (.35 + (i % 3) * .15), r = h * (.28 + (i % 2) * .08);
      g.fillStyle = cols[i % 3]; g.beginPath();
      for (let a = 0; a <= 8; a++) { const t = a / 8 * Math.PI * 2, rr2 = r * (.8 + .25 * Math.sin(t * 3 + i)); a ? g.lineTo(px + Math.cos(t) * rr2 * 1.3, py + Math.sin(t) * rr2) : g.moveTo(px + Math.cos(t) * rr2 * 1.3, py + Math.sin(t) * rr2); }
      g.closePath(); g.fill(); g.stroke();
    }
  } else if (k === "egg") {
    g.fillStyle = "#fffaf0"; g.beginPath();
    for (let a = 0; a <= 24; a++) { const t = a / 24 * Math.PI * 2, r = 1 + .08 * Math.sin(t * 5); const px = cx + Math.cos(t) * w * .42 * r, py = y + h * .5 + Math.sin(t) * h * .42 * r; a ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.closePath(); g.fill(); g.stroke();
    const yg = g.createRadialGradient(cx - h * .1, y + h * .4, 2, cx, y + h * .5, h * .4); yg.addColorStop(0, "#ffd75a"); yg.addColorStop(1, "#f6a313");
    g.fillStyle = yg; g.beginPath(); g.arc(cx, y + h * .5, h * .36, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,.75)"; g.beginPath(); g.ellipse(cx - h * .12, y + h * .38, h * .1, h * .06, -.5, 0, 7); g.fill();
  } else if (k === "cream") {
    g.fillStyle = "#fffaf3";
    for (let i = 0; i < 7; i++) { const px = x + 30 + i * (w - 60) / 6, py = y + h * .55; g.beginPath(); g.arc(px, py, h * .42, Math.PI, 0); g.arc(px, py - h * .1, h * .25, 0, Math.PI, true); g.closePath(); g.fill(); g.stroke(); }
    g.fillRect(x + 6, y + h * .5, w - 12, h * .35); g.beginPath(); g.moveTo(x + 6, y + h * .85); g.lineTo(x + w - 6, y + h * .85); g.stroke();
  } else if (k === "drizzle") {
    const pts = []; for (let i = 0; i <= 26; i++) pts.push([x + 10 + i * (w - 20) / 26, y + h * .5 + (i % 2 ? -1 : 1) * h * .3]);
    const line = (col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
    line(INK, 15); line(c, 10); line("rgba(255,255,255,.4)", 3);
  } else if (k === "wavy") { // bacon
    const strip = (yy, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (let i = 0; i <= 40; i++) { const px = x - 10 + i * (w + 20) / 40, py = yy + Math.sin(i * .7) * h * .14; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); };
    strip(y + h * .5, INK, h * .72); strip(y + h * .5, "#c2453b", h * .62); strip(y + h * .5, "#f3b9a2", h * .14);
  } else if (k === "noodles") {
    for (let r = 0; r < 4; r++) { const yy = y + h * (.25 + r * .17); g.strokeStyle = INK; g.lineWidth = 8; const path = () => { g.beginPath(); for (let i = 0; i <= 50; i++) { const px = x - 6 + i * (w + 12) / 50, py = yy + Math.sin(i * .9 + r * 1.7) * h * .09; i ? g.lineTo(px, py) : g.moveTo(px, py); } }; path(); g.stroke(); g.strokeStyle = "#f5cd5c"; g.lineWidth = 5; path(); g.stroke(); }
  }
  g.restore();
}
async function drawSandwichCard() {
  await fontsReady();
  const cv = $("#cardA"), g = cv.getContext("2d"); const F = frame(g, "01", "how weird was your 2026?");
  let y = F.y0 + 140; g.fillStyle = "#1e1412";
  g.font = `600 28px ${MF}`; g.fillText(`${R.sTitle.toUpperCase()} · 2026 TASTED LIKE`, F.L, y);
  y += 20;
  const name = sc(R.S.n); let fs = 96; g.font = `600 ${fs}px ${DF}`; let lines = wrap(g, name, F.inner);
  while ((lines.length > 2 || lines.some(l => g.measureText(l).width > F.inner)) && fs > 60) { fs -= 6; g.font = `600 ${fs}px ${DF}`; lines = wrap(g, name, F.inner); }
  g.fillStyle = "#d7192f"; lines.forEach(l => { y += fs * .86; g.fillText(l, F.L, y); });
  // the sandwich, with each layer tagged with the mood it stands for
  const ings = R.S.i, moods = R.mix.order.filter(m => R.mix.pct[m] > 0);
  const AREA = 400, bh = 88, bw = 520, lh = Math.min(84, (AREA - bh * 1.8) / ings.length), cx = F.L + 280;
  const stackH = bh * 1.8 + ings.length * (lh - 4);
  let sy = y + 50 + (AREA - stackH) / 2;
  drawBread(g, cx, sy, bw, bh, true); let ly = sy + bh - 8;
  const tags = [];
  ings.forEach((k, i) => { drawLayer(g, k, cx, ly, bw - 24, lh); tags.push({ y: ly + lh / 2, k, m: moods[i] || moods[0] }); ly += lh - 4; });
  drawBread(g, cx, ly, bw, bh * .8, false);
  // spread the tags out so they never overlap
  const tx = cx + bw / 2 + 36, gap = 66; const span = (tags.length - 1) * gap, mid = (tags[0].y + tags[tags.length - 1].y) / 2;
  tags.forEach((t, i) => { t.ty = tags.length > 1 ? mid - span / 2 + i * gap : t.y; });
  tags.forEach(t => {
    g.strokeStyle = "#1e1412"; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + bw / 2 - 40, t.y); g.lineTo(tx - 22, t.y); g.lineTo(tx - 8, t.ty); g.stroke();
    g.fillStyle = "#1e1412"; g.font = `700 28px ${BF}`; g.fillText(sc(ING[t.k].n), tx, t.ty - 2);
    g.fillStyle = t.m === "happy" ? "#b38600" : MOOD_COL[t.m]; g.font = `600 20px ${MF}`; g.fillText(`= ${MOOD_LABEL[t.m]}`, tx, t.ty + 24);
  });
  y = y + 50 + AREA + 40;
  // weird-o-meter
  g.fillStyle = "#1e1412"; g.font = `600 40px ${DF}`; g.font = `600 38px ${DF}`; g.fillText("Weird-o-meter", F.L, y);
  const mx = F.L + g.measureText("Weird-o-meter").width + 30, mw = F.inner - (mx - F.L);
  for (let i = 0; i < 10; i++) { g.fillStyle = i < R.S.w ? (i < 4 ? "#5fbf9f" : i < 7 ? "#ff8a3d" : "#d7192f") : "#ead9bf"; rr(g, mx + i * mw / 10, y - 32, mw / 10 - 8, 34, 8); g.fill(); g.strokeStyle = "#1e1412"; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = "#1e1412"; g.font = `600 24px ${MF}`; g.textAlign = "right"; g.fillText(`${R.S.w}/10`, F.L + F.inner, y + 36); g.textAlign = "left";
  y += 58; g.font = `700 36px ${BF}`; g.fillText(sc(R.S.v), F.L, y);
  y += 40; g.font = `italic 500 27px ${DF}`; g.fillStyle = "#5a4638"; wrap(g, sc(R.S.f), F.inner).slice(0, 2).forEach(l => { g.fillText(l, F.L, y); y += 34; });
  // mood mix
  y += 16; g.fillStyle = "#1e1412"; g.font = `600 20px ${MF}`; g.fillText("YOUR 2026, BY MOOD", F.L, y); y += 16;
  let bx = F.L; const barW = F.inner;
  R.mix.order.forEach(m => { const w = barW * R.mix.pct[m] / 100; if (w <= 0) return; g.fillStyle = MOOD_COL[m]; g.fillRect(bx, y, w, 34); bx += w; });
  g.strokeStyle = "#1e1412"; g.lineWidth = 4; g.strokeRect(F.L, y, barW, 34);
  y += 64; g.font = `600 21px ${MF}`; let kx = F.L;
  R.mix.order.filter(m => R.mix.pct[m] > 0).forEach(m => { const t = `${R.mix.pct[m]}% ${m}`; g.fillStyle = MOOD_COL[m]; g.fillRect(kx, y - 16, 16, 16); g.fillStyle = "#1e1412"; g.fillText(t, kx + 24, y); kx += g.measureText(t).width + 54; });
  // jammie's tip, in the space left at the bottom of the label
  if (R.tip) { const boxY = y + 30, boxH = F.y0 + F.ch - 100 - boxY; if (boxH > 90) {
    g.fillStyle = "#ffffff"; rr(g, F.L, boxY, F.inner, boxH, 18); g.fill(); g.setLineDash([10, 8]); g.strokeStyle = "#1e1412"; g.lineWidth = 2.5; g.stroke(); g.setLineDash([]);
    g.fillStyle = "#d7192f"; g.font = `600 20px ${MF}`; g.fillText("JAMMIE’S TIP FOR 2027", F.L + 26, boxY + 42);
    g.fillStyle = "#1e1412"; let fz = 30; g.font = `700 ${fz}px ${BF}`; let tl = wrap(g, sc(R.tip), F.inner - 52);
    while (tl.length * fz * 1.25 > boxH - 70 && fz > 20) { fz -= 2; g.font = `700 ${fz}px ${BF}`; tl = wrap(g, sc(R.tip), F.inner - 52); }
    tl.forEach((l, i) => g.fillText(l, F.L + 26, boxY + 84 + i * fz * 1.25)); } }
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
/* card art icons: Lucide (github.com/lucide-icons/lucide, ISC), drawn as vector paths so every phone renders the same picture */
const ICON = {"leaf": ["M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20", "M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"], "smartphone": ["M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2Z", "M12 18h.01"], "banknote": ["M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2Z", "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z", "M6 12h.01M18 12h.01"], "trophy": ["M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", "M4 22h16", "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"], "sparkle": ["M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"], "music": ["M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", "M15 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z", "M3 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"], "music-2": ["m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18", "M5 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z"], "mic": ["M12 19v3", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 2h0a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3Z"], "coffee": ["M10 2v2", "M14 2v2", "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1", "M6 2v2"], "sofa": ["M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3", "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z", "M4 18v2", "M20 18v2", "M12 4v9"], "alarm-clock": ["M4 13a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z", "M12 9v4l2 2", "M5 3 2 6", "m22 6-3-3", "M6.38 18.7 4 21", "M17.64 18.67 20 21"]};
const ICON_OF = { "🍂": "leaf", "📱": "smartphone", "💸": "banknote", "🏆": "trophy", "✨": "sparkle", "🎵": "music", "🎶": "music-2", "🎤": "mic", "☕": "coffee", "🛋️": "sofa", "⏰": "alarm-clock" };
function icon(g, name, x, y, size, rot = 0, o = {}) {
  const ds = ICON[name]; if (!ds) return;
  const sticker = size >= 100, s = (sticker ? size * .52 : size) / 24;
  g.save(); g.translate(x, y); g.rotate(rot);
  if (sticker) { g.fillStyle = "#fff4e2"; g.strokeStyle = "#1e1412"; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, size * .5, 0, 7); g.fill(); g.stroke(); }
  g.scale(s, s); g.translate(-12, -12);
  g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = sticker ? 2 : 2.2; g.strokeStyle = o.ink || (sticker ? "#1e1412" : "rgba(255,244,226,.9)");
  ds.forEach(d => { const P = new Path2D(d); if (o.fill) { g.fillStyle = o.fill; g.fill(P); } g.stroke(P); });
  g.restore();
}
function sax(g, x, y, s, rot) { // a simple drawn saxophone (no icon for it in Lucide)
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = "round"; g.lineJoin = "round";
  const body = new Path2D("M-10 -70 L-10 20 Q-10 60 25 60 Q55 60 55 25 L55 5");
  g.strokeStyle = "#1e1412"; g.lineWidth = 30; g.stroke(body); g.strokeStyle = "#e9b949"; g.lineWidth = 22; g.stroke(body);
  g.fillStyle = "#e9b949"; g.strokeStyle = "#1e1412"; g.lineWidth = 5; g.beginPath(); g.ellipse(55, -2, 26, 10, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-10, -70); g.lineTo(-30, -92); g.stroke();
  g.fillStyle = "#fff4e2"; [-50, -28, -6, 16].forEach(k => { g.beginPath(); g.arc(-10, k, 5, 0, 7); g.fill(); g.stroke(); });
  g.restore();
}
function emoji(g, t, x, y, size, rot = 0) {
  if (size < 100) y = 190 + (y % 380); // keep small decorations clear of the top and bottom captions
  if (t === "🎷") return sax(g, x, y, size / 150, rot);
  const n = ICON_OF[t]; if (n) return icon(g, n, x, y, size, rot, t === "🍂" ? { ink: "#7a3410", fill: "rgba(226,120,40,.55)" } : t === "💸" ? { ink: "#e9ffe6", fill: "rgba(120,200,120,.35)" } : {});
}
function emojiOld(g, t, x, y, size, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.font = `${size}px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, 0, 0); g.restore(); }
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
/* the meme picture: a white caption bar with your name on top, the original photo below (its own text untouched) */
const memeImgs = {};
function loadMeme(k) { return memeImgs[k] || (memeImgs[k] = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = `assets/memes/${MEMES[k].img}.jpg`; })); }
async function memeComposite(k, who, W = 760) {
  const M = MEMES[k], im = await loadMeme(k); await fontsReady();
  const c = document.createElement("canvas"), g = c.getContext("2d");
  const text = sc(M.top(who)); let fs = 44; g.font = `700 ${fs}px ${BF}`; let lines = wrap(g, text, W - 56);
  while (lines.length > 3 && fs > 28) { fs -= 2; g.font = `700 ${fs}px ${BF}`; lines = wrap(g, text, W - 56); }
  const lh = fs * 1.22, bar = Math.round(lines.length * lh + 44);
  let sx = 0, sy = 0, sw = im ? im.width : W, sh = im ? im.height : W;
  if (im && sh / sw > 1.12) { const nh = Math.round(sw * 1.12); sy = M.keep === "bottom" ? sh - nh : M.keep === "top" ? 0 : (sh - nh) / 2; sh = nh; }
  const ph = Math.round(W * sh / sw); c.width = W; c.height = bar + ph;
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, bar);
  g.fillStyle = "#111111"; g.font = `700 ${fs}px ${BF}`; g.textBaseline = "alphabetic"; lines.forEach((l, i) => g.fillText(l, 28, 22 + fs + i * lh));
  if (im) g.drawImage(im, sx, sy, sw, sh, 0, bar, W, ph); else { g.fillStyle = "#1e1412"; g.fillRect(0, bar, W, ph); }
  return c;
}
async function drawMemeCard() {
  await fontsReady();
  const cv = $("#cardB"), g = cv.getContext("2d"); const F = frame(g, "02", "if you were a meme");
  let y = F.y0 + 136; g.fillStyle = "#1e1412";
  g.font = `600 30px ${MF}`; g.fillText(`IF ${R.who.toUpperCase()} WAS A MEME`, F.L, y);
  const comp = await memeComposite(R.mk, R.who, 760), box = 800, sc2 = Math.min(F.inner / comp.width, box / comp.height);
  const dw = comp.width * sc2, dh = comp.height * sc2, px = F.x0 + (F.cw - dw) / 2, py = y + 30;
  g.save(); rr(g, px, py, dw, dh, 18); g.clip(); g.drawImage(comp, px, py, dw, dh); g.restore();
  g.strokeStyle = "#1e1412"; g.lineWidth = 5; rr(g, px, py, dw, dh, 18); g.stroke();
  y = py + dh + 76;
  g.fillStyle = "#d7192f"; const mn = R.M.n, fs = fit(g, mn, 600, DF, 70, F.inner); g.fillText(mn, F.L, y);
  y += 54; g.font = `400 27px ${BF}`; const [a, b] = R.mix.order;
  g.fillText(`Why you got it: your year was ${R.mix.pct[a]}% ${a}${R.mix.pct[b] ? ` + ${R.mix.pct[b]}% ${b}` : ""}.`, F.L, y);
  g.restore();
  await toImg(cv, "B");
}
const files = {};
async function toImg(cv, k) {
  const blob = await new Promise(r => cv.toBlob(r, "image/png"));
  const slug = (R.who.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "my") + (k === "A" ? "-2026-sandwich.png" : "-2026-meme.png");
  files[k] = blob ? new File([blob], slug, { type: "image/png" }) : null;

}

/* ---------- share: one button; everything else in a sheet ---------- */
const challengeLink = () => `${CFG.APP_URL}/?c=${b64.enc({ n: R.who, s: R.sk, m: R.mk })}`;
const caption = () => `${named ? R.who + "’s" : "My"} 2026 was ${proper(R.S.n)} (weird-o-meter ${R.S.w}/10) and basically ${proper(R.M.n)}. What was yours? 5 taps: ${challengeLink()} · made with jammie`;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2800); }
const both = () => [files.A, files.B].filter(Boolean);
function canShare(f) { try { return !!(f.length && navigator.canShare && navigator.canShare({ files: f })); } catch (_) { return false; } }
$("#shareBtn").addEventListener("click", async () => {
  track("share_tap");
  const f = both();
  if (canShare(f)) {
    try { await navigator.share({ files: f, text: caption() }); track("share_done", { via: "native" }); toast("Posted. Now watch them try."); }
    catch (e) { if (e && e.name !== "AbortError") openSheet("#sSheet"); }
    return;
  }
  openSheet("#sSheet");
});
$("#moreBtn").addEventListener("click", () => { track("share_more"); openSheet("#sSheet"); });
async function saveAll() { for (const f of both()) { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); await new Promise(r => setTimeout(r, 300)); } }
async function copy(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (_) {}
  try { const ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0;top:0"; document.body.appendChild(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove(); return ok; } catch (_) { return false; }
}
$("#sSheet").addEventListener("click", async e => {
  const b = e.target.closest("[data-share]"); if (!b) return;
  const how = b.dataset.share; track("share_done", { via: how });
  if (how === "li") {
    await saveAll(); const ok = await copy(caption());
    toast(ok ? "Cards saved and caption copied. Paste it on LinkedIn." : "Cards saved. Opening LinkedIn.");
    setTimeout(() => window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(challengeLink()), "_blank", "noopener"), 900);
  } else if (how === "ig") {
    if (canShare(both())) { try { await navigator.share({ files: both() }); return; } catch (_) {} }
    await saveAll(); await copy(challengeLink()); toast("Cards saved and link copied. Post them with a link sticker.");
    if (/android|iphone|ipad/i.test(navigator.userAgent)) setTimeout(() => { location.href = "instagram://story-camera"; }, 1000);
  } else if (how === "wa") {
    window.open("https://wa.me/?text=" + encodeURIComponent(caption()), "_blank", "noopener");
  } else if (how === "copy") {
    toast((await copy(challengeLink())) ? "Challenge link copied." : "Couldn’t copy here. Use “Share both cards” instead.");
  } else if (how === "dl") { await saveAll(); toast("Both cards saved."); }
});

/* ---------- sheets ---------- */
let lastFocus = null, trap = null;
function openSheet(sel) {
  lastFocus = document.activeElement; const s = $(sel); s.hidden = false; document.documentElement.classList.add("modal");
  if (MOTION) { G.fromTo(s, { opacity: 0 }, { opacity: 1, duration: .25 }); G.from(sel + " .in", { y: 40, opacity: 0, duration: .45, ease: "expo.out" }); }
  if (window.focusTrap) { trap = focusTrap.createFocusTrap(s.querySelector(".in"), { escapeDeactivates: true, clickOutsideDeactivates: true, returnFocusOnDeactivate: false, onDeactivate: () => closeSheet(s, true) }); trap.activate(); }
  else s.querySelector("button,a").focus();
}
function closeSheet(s, fromTrap) {
  if (s.hidden) return; if (trap && !fromTrap) { const t = trap; trap = null; t.deactivate(); }
  s.hidden = true; document.documentElement.classList.remove("modal"); lastFocus && lastFocus.focus();
}
$$(".sheet").forEach(s => { s.addEventListener("click", e => { if (e.target === s || e.target.closest("[data-close]")) closeSheet(s); }); s.addEventListener("keydown", e => { if (e.key === "Escape" && !window.focusTrap) closeSheet(s); }); });
$("#whatJ").addEventListener("click", () => { track("what_jammie"); openSheet("#jSheet"); });

/* ---------- waitlist + again ---------- */
$$(".wl").forEach(a => { a.href = CFG.WAITLIST_URL; a.addEventListener("click", () => track("waitlist")); });
$("#again").addEventListener("click", () => {
  track("replay");
  $("#result").hidden = true; document.body.classList.remove("lock"); $("#dock") && $("#dock").classList.remove("on");
  nameIn.value = ""; typed = false; jamHex = "#d7192f"; jar && (jar.setLabel("your 2026"), jar.fill(.15), jar.color("#d7192f"), jar.open(false));
  enter($("#p0")); nameIn.focus();
});
const dock = $("#dock");
if (dock && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([en]) => { dock.classList.toggle("on", !en.isIntersecting && !$("#result").hidden); }, { root: $("#result"), threshold: 0 });
  io.observe($("#shareBtn"));
  window.__dockCheck = () => { io.unobserve($("#shareBtn")); io.observe($("#shareBtn")); };
  $("#dockShare").addEventListener("click", () => $("#shareBtn").click());
}
const deck = $("#deck");
deck.addEventListener("scroll", () => { const second = deck.scrollLeft > deck.clientWidth * .3; $("#swipehint").textContent = second ? "← Card 1" : "Swipe for card 2 →"; }, { passive: true });

/* ---------- hand-drawn marks (rough-notation) ---------- */
let RN = null; const rnReady = import("./vendor/rough-notation.esm.js").then(m => { RN = m; }).catch(() => {});
function mark(list, delay = 0) {
  rnReady.then(() => { if (!RN) return; setTimeout(() => {
    const anns = list.map(([sel, o]) => { const el = typeof sel === "string" ? $(sel) : sel; return el && RN.annotate(el, Object.assign({ color: "#d7192f", strokeWidth: 2.5, padding: 4, animationDuration: RM ? 0 : 700, iterations: 2 }, o)); }).filter(Boolean);
    anns.length && RN.annotationGroup(anns).show();
  }, RM ? 0 : delay); });
}
/* ---------- intro ---------- */
function intro() {
  if (!MOTION) return;
  const tl = G.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".bar > *", { y: -40, opacity: 0, stagger: .08, duration: .6 }, 0)
    .from("#jar, .jarFallback", { y: 36, opacity: 0, duration: 1.1, ease: "expo.out" }, .1)
    .from(".plate, .sticker", { scale: .9, opacity: 0, duration: .8, stagger: .1, ease: "expo.out" }, .3)
    .fromTo("#p0", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8 }, .2);
  if (window.SplitText) tl.from(split($("#h0")).words, { yPercent: 110, duration: .7, stagger: .04 }, .4);
  tl.from("#p0 .chal", { y: -12, opacity: 0, duration: .5 }, .55).fromTo(".lede, .namefield, .pick, .grp, .hint", { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: .04, duration: .45, clearProps: "transform,opacity" }, .45);
  return tl;
}
const heroMarks = () => mark([["#h0 em", { type: "circle", padding: [6, 14], strokeWidth: 3 }], [".rn1", { type: "underline", color: "#e0a800", strokeWidth: 3, padding: 1 }], [".rn2", { type: "underline", color: "#e0a800", strokeWidth: 3, padding: 1 }]], 150);
// the hand-drawn marks go on after the headline animation, once its line masks are removed (they would clip the circle)
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { const tl = intro(); if (tl) tl.eventCallback("onComplete", () => { unsplit($("#h0")); heroMarks(); }); else heroMarks(); });
track("land");
window.__jam = { state: () => ({ who, grp, step, R: R && { sk: R.sk, mk: R.mk, mix: R.mix.pct, secs: R.secs, tip: R.tip } }), challengeLink: () => R && challengeLink(), _force: (sk, mk) => { if (R) { R.sk = sk; R.S = SANDWICH[sk]; R.mk = mk; R.M = MEMES[mk]; return Promise.all([drawSandwichCard(), drawMemeCard()]); } } };
