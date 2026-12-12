/* stop the scroll · made with jammie (an experiment for jammie's builder challenge) */
const CFG = Object.assign({
  APP_URL: "https://jam-your-2027.vercel.app",
  WAITLIST_URL: "https://jammie.ai/?utm_source=stop-the-scroll&utm_medium=game&utm_campaign=nextbet-tumkur",
  TRACK_URL: "/api/t",
  ROUNDS: 5, ROUND_MS: 4000, REVEAL_MS: 950
}, window.SPREAD_CONFIG || {});
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const G = window.gsap;
if (G && window.SplitText) G.registerPlugin(window.SplitText);
const MOTION = !!G && !RM;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

/* ---------- the ads (fictional D2C brands; jammie's pick follows a classic copy rule) ---------- */
const POOL = [
  { b: "dawn & dew", p: "sunscreen", c: "#e9a23b", good: "the sunscreen you’ll forget you’re wearing. SPF 50, zero white cast.", bad: "lightweight SPF 50 sunscreen with advanced UV filters.", why: "sells the feeling and kills the #1 objection (white cast)." },
  { b: "kaapi club", p: "coffee", c: "#6b3a26", good: "roasted on monday. in your cup by thursday.", bad: "freshly roasted specialty coffee, delivered.", why: "specific beats vague. dates prove ‘fresh’." },
  { b: "trailmark", p: "sneakers", c: "#2f5d50", good: "12,000 steps a day. zero blisters. ask our 3,400 reviewers.", bad: "premium comfort sneakers for everyday wear.", why: "numbers + social proof stop thumbs. ‘premium’ doesn’t." },
  { b: "gaon ghee", p: "A2 ghee", c: "#c98a1b", good: "made the way your nani did. bilona-churned, one batch at a time.", bad: "pure A2 cow ghee, traditionally made.", why: "a memory + a real process beats ‘pure’ and ‘traditional’." },
  { b: "drift", p: "sleep mask", c: "#3b3f8f", good: "can’t sleep after 2am? that’s your light, not your brain.", bad: "ergonomic 3D sleep mask with blackout design.", why: "lead with the pain, not the product spec." },
  { b: "hustle bar", p: "protein bar", c: "#8e111f", good: "20g protein. tastes like a brownie, not a protein bar.", bad: "high-protein snack bar for active lifestyles.", why: "names the fear (chalky taste) and flips it." },
  { b: "loom & co", p: "kurtas", c: "#b04a6f", good: "wore it to 3 weddings. got asked ‘where’s it from?’ at all 3.", bad: "handwoven cotton kurtas for every occasion.", why: "a tiny story = proof people notice it." },
  { b: "good boi", p: "dog food", c: "#5a7d2a", good: "your dog read the ingredients. all 6 of them.", bad: "vet-approved complete nutrition for dogs.", why: "curiosity + humour, and ‘6 ingredients’ is the real claim." },
  { b: "chai sutra", p: "masala chai", c: "#a0522d", good: "the 4pm chai your office pantry wishes it made.", bad: "authentic masala chai blend with premium spices.", why: "puts the product in a moment you already live." },
  { b: "zipline", p: "phone case", c: "#1e1412", good: "dropped it from a rooftop. on purpose. watch.", bad: "military-grade drop protection for your phone.", why: "a dare you can verify beats a claim you can’t." }
];
const TITLES = [
  { min: 5, t: "scroll sniper.", f: "brands should be paying me for this." },
  { min: 4, t: "hook hunter.", f: "my thumb is basically an ad agency." },
  { min: 3, t: "trend spotter.", f: "one more coffee and i’m a CMO." },
  { min: 2, t: "certified scroller.", f: "the algorithm knows me a little too well." },
  { min: 0, t: "algorithm’s favourite.", f: "i’d have bought all of them. don’t check my cart." }
];
const titleFor = s => TITLES.find(x => s >= x.min);
const ROAD = ["#d7192f", "#5b2a86", "#2456c8", "#e8902a", "#2f7d4a"];

/* ---------- counting every step (anonymous counts only) ---------- */
const qs = new URLSearchParams(location.search);
const from = qs.get("c") ? "share" : (qs.get("utm_source") || "direct");
const sid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random())).slice(0, 12);
function track(e, extra) {
  if (!CFG.TRACK_URL) return;
  const body = JSON.stringify(Object.assign({ e, src: from, sid }, extra || {}));
  try { if (!(navigator.sendBeacon && navigator.sendBeacon(CFG.TRACK_URL, new Blob([body], { type: "application/json" })))) fetch(CFG.TRACK_URL, { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {}); } catch (_) {}
}

/* ---------- challenge links: ?c=<name,score,seconds> ---------- */
const b64 = { enc: o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  dec: s => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch (_) { return null; } } };
let challenger = qs.get("c") ? b64.dec(qs.get("c")) : null;
if (challenger && !(Number.isFinite(challenger.s) && challenger.s >= 0 && challenger.s <= 5 && Number.isFinite(challenger.t))) challenger = null;
if (challenger) {
  const nm = String(challenger.n || "").slice(0, 18).trim() || "a friend";
  $("#chal").hidden = false;
  $("#chalTxt").innerHTML = `<b>${esc(nm)}</b> spotted ${challenger.s}/5 in ${challenger.t.toFixed(1)}s. your turn.`;
  $("#h-hero").innerHTML = `<span class="ln">beat</span><span class="ln"><span class="hl">${esc(nm.toLowerCase())}.<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path id="squig" d="M4 14 C 60 4, 110 18, 160 9 S 250 4, 296 12" fill="none" stroke="#1e1412" stroke-width="6" stroke-linecap="round"/></svg></span></span><span class="ln">20 seconds.</span>`;
  $("#heroSub").innerHTML = "two ads each round. pick the one that stops the scroll. <b>5 rounds, no sign-up.</b>";
  $("#playTxt").textContent = "take the challenge";
}

/* ---------- 3D jars (fall back to the flat jar if WebGL is off) ---------- */
let jarMod = null;
async function jarIn(canvas, fallback, opts) {
  try { jarMod = jarMod || await import("./vendor/jar3d.min.js"); const j = jarMod.mount(canvas, opts); if (j) return j; } catch (_) {}
  canvas.hidden = true; if (fallback) fallback.hidden = false; return null;
}
let heroJar = null, gJar = null, rJar = null;
jarIn($("#heroJar"), $(".heroFallback"), { speed: 0.45 }).then(j => { heroJar = j; });

/* ---------- hero: the phone feed scrolls by itself, then slams to a stop on the good ad ---------- */
const BADS = POOL.map(r => r), shades = ["#f6c9a8", "#cfe3d4", "#d8d0f0", "#f7d6dc", "#d4e4f4", "#efe0b5"];
function feedCard(r, good, k) {
  return `<div class="fc${good ? " good" : ""}"><div class="h"><i style="background:${r.c}"></i>${esc(r.b)}<small>sponsored</small></div><div class="img" style="background:${shades[k % shades.length]}"></div><p>${esc(good ? r.good : r.bad)}</p></div>`;
}
function runFeed() {
  const feed = $("#feed"), stamp = $("#stamp"), screen = feed.parentElement;
  let cycle = 0;
  const once = () => {
    const pool = shuffle(BADS.slice()), good = pool[0], bads = pool.slice(1, 8);
    const list = bads.slice(0, 6).map((r, k) => feedCard(r, false, k + cycle));
    list.push(feedCard(good, true, cycle)); list.push(feedCard(bads[6], false, cycle + 3));
    feed.innerHTML = list.join("");
    const g = feed.querySelector(".good");
    const target = -(g.offsetTop - (screen.clientHeight - g.offsetHeight) / 2);
    if (!MOTION) { G ? G.set(feed, { y: target }) : (feed.style.transform = `translateY(${target}px)`); stamp.style.opacity = 1; return; }
    const tl = G.timeline({ onComplete: () => { cycle++; once(); } });
    tl.set(feed, { y: 0 }).set(stamp, { opacity: 0, scale: 2 })
      .fromTo(feed, { opacity: 0 }, { opacity: 1, duration: .2 })
      .to(feed, { y: target, duration: 2.1, ease: "power4.out" }, .1)
      .to(stamp, { opacity: 1, scale: 1, duration: .25, ease: "back.out(3)" }, 1.55)
      .add(() => heroJar && heroJar.react("happy", 1.1), 1.55)
      .to(g, { scale: 1.04, duration: .12, yoyo: true, repeat: 1 }, 1.55)
      .to([feed, stamp], { opacity: 0, duration: .3 }, 3.4);
  };
  once();
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
$("#strip").innerHTML = Array.from({ length: 2 }, () => ["scroll sniper", "hook hunter", "trend spotter", "certified scroller", "algorithm’s favourite", "which one are you?"].map(t => `<span>${t}</span>`).join("")).join("");

function intro() {
  runFeed();
  if (!MOTION) return;
  const tl = G.timeline({ defaults: { ease: "expo.out" } });
  if (window.SplitText) { const st = new SplitText("#h-hero .ln", { type: "lines", mask: "lines" }); tl.from(st.lines, { yPercent: 110, duration: .9, stagger: .08 }, .05); }
  const sq = $("#squig"); if (sq) { const L = sq.getTotalLength(); G.set(sq, { strokeDasharray: L, strokeDashoffset: L }); tl.to(sq, { strokeDashoffset: 0, duration: .7, ease: "power2.inOut" }, .6); }
  tl.from(".tag, .chal", { y: -14, opacity: 0, rotate: -6, duration: .6, stagger: .06 }, 0)
    .from(".sub", { y: 14, opacity: 0, duration: .6 }, .45)
    .from(".go > *", { y: 18, opacity: 0, duration: .6, stagger: .08, ease: "back.out(2)" }, .55)
    .from(".phone", { y: 80, rotate: 6, opacity: 0, duration: 1 }, .2)
    .from("#heroJar, .heroFallback", { y: -300, rotate: -25, opacity: 0, duration: 1.1, ease: "bounce.out" }, .5);
}
document.fonts ? document.fonts.ready.then(intro) : intro();
track("land");
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const h = a.getAttribute("href"); if (h === "#") { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); return; }
  const t = document.querySelector(h); if (!t) return;
  e.preventDefault(); if (h === "#jammie") track("what_jammie");
  scrollTo({ top: t.getBoundingClientRect().top + scrollY - 10, behavior: RM ? "auto" : "smooth" });
}));
if (MOTION && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); G.fromTo(e.target.querySelectorAll(".row, h2, .lede, .actions"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .7, ease: "expo.out" }); } }), { threshold: .15 });
  io.observe($(".jam"));
}

/* ---------- overlays ---------- */
function openOver(id) { ["game", "result"].forEach(s => { $("#" + s).hidden = s !== id; }); document.body.classList.toggle("lock", !!id); }

/* ---------- the game ---------- */
let rounds = [], idx = 0, hits = [], t0 = 0, timerTween = null, locked = false, roundTimer = null;
function start() {
  rounds = shuffle(POOL.slice()).slice(0, CFG.ROUNDS).map(r => Object.assign({}, r, { goodFirst: Math.random() < .5 }));
  idx = 0; hits = []; t0 = performance.now();
  $("#dots").innerHTML = rounds.map(() => "<i></i>").join("");
  track("start");
  openOver("game");
  if (!gJar) jarIn($("#gJar"), null, { speed: .8 }).then(j => { gJar = j; });
  if (MOTION) G.fromTo("#game", { yPercent: 100 }, { yPercent: 0, duration: .45, ease: "power3.out", clearProps: "transform" });
  renderRound();
}
function adHTML(r, good, n) {
  return `<button class="ad" data-good="${good ? 1 : 0}"><div class="hd"><span class="av" style="background:${r.c}">${esc(r.b[0])}</span><span>${esc(r.b)}<br><span class="sp">sponsored</span></span><span class="key">${n}</span></div><div class="hook">${esc(good ? r.good : r.bad)}</div><div class="bar"><span>♥ ✦ ↗</span><b>shop now</b></div></button>`;
}
function renderRound() {
  const r = rounds[idx]; locked = false;
  $$("#dots i").forEach((d, i) => { d.className = i < idx ? (hits[i] ? "hit" : "miss") : (i === idx ? "now" : ""); });
  $("#rnd").textContent = `${idx + 1}/${rounds.length}`;
  $("#brand").textContent = `${r.b} · ${r.p}`;
  $("#ads").innerHTML = r.goodFirst ? adHTML(r, true, "1 / ←") + adHTML(r, false, "2 / →") : adHTML(r, false, "1 / ←") + adHTML(r, true, "2 / →");
  $("#why").innerHTML = "";
  if (MOTION) {
    const rs = $("#rstamp"); rs.textContent = idx === rounds.length - 1 ? "last one!" : `round ${idx + 1}`; rs.style.background = ROAD[idx % ROAD.length];
    G.fromTo(rs, { opacity: 0, scale: 2.4, rotate: -20 }, { keyframes: [{ opacity: 1, scale: 1, rotate: -8, duration: .22, ease: "power3.in" }, { opacity: 1, duration: .25 }, { opacity: 0, scale: .9, y: -30, duration: .2 }] });
    G.fromTo("#ads .ad", { y: 60, opacity: 0, rotate: i => i ? 2.5 : -2.5 }, { y: 0, opacity: 1, rotate: 0, duration: .45, stagger: .07, ease: "back.out(1.6)" });
    timerTween && timerTween.kill();
    timerTween = G.fromTo("#bar", { scaleX: 1 }, { scaleX: 0, duration: CFG.ROUND_MS / 1000, ease: "none" });
  } else $("#bar").style.transform = "scaleX(1)";
  clearTimeout(roundTimer); roundTimer = setTimeout(() => pick(null), CFG.ROUND_MS);
}
function pick(btn) {
  if (locked) return; locked = true; clearTimeout(roundTimer); timerTween && timerTween.pause();
  const r = rounds[idx], ok = !!btn && btn.dataset.good === "1";
  hits.push(ok);
  gJar && gJar.react(ok ? "happy" : "sad", .9);
  const goodEl = $('#ads .ad[data-good="1"]'), badEl = $('#ads .ad[data-good="0"]');
  goodEl.classList.add("pick"); goodEl.insertAdjacentHTML("beforeend", `<span class="badge">jammie’s pick ✓</span>`); badEl.classList.add("dim");
  $("#why").innerHTML = `<span class="t ${ok ? "ok" : ""}">${ok ? "yes!" : btn ? "nope." : "too slow."}</span><span>${esc(r.why)}</span>`;
  $$("#dots i")[idx].className = ok ? "hit" : "miss";
  if (MOTION) {
    if (ok) G.fromTo(goodEl, { scale: 1 }, { scale: 1.04, yoyo: true, repeat: 1, duration: .14 });
    else if (btn) G.fromTo(btn, { x: 0 }, { x: 10, yoyo: true, repeat: 5, duration: .05, ease: "none", clearProps: "x" });
    G.from("#why", { y: 10, opacity: 0, duration: .3 });
  }
  setTimeout(() => {
    idx++;
    if (idx < rounds.length) { if (MOTION) G.to("#ads .ad", { y: -60, opacity: 0, scale: .9, duration: .2, stagger: .04, onComplete: renderRound }); else renderRound(); }
    else finish();
  }, CFG.REVEAL_MS);
}
$("#ads").addEventListener("click", e => { const b = e.target.closest(".ad"); if (b) pick(b); });
addEventListener("keydown", e => {
  if ($("#game").hidden) return;
  const a = $$("#ads .ad"); if (a.length < 2) return;
  if (["1", "ArrowLeft", "ArrowUp"].includes(e.key)) { e.preventDefault(); pick(a[0]); }
  if (["2", "ArrowRight", "ArrowDown"].includes(e.key)) { e.preventDefault(); pick(a[1]); }
});

/* ---------- result ---------- */
let score = 0, secs = 0, cardBlob = null, shareFile = null;
function fitTitle() { const ht = $("#h-res"); let fs = innerWidth >= 900 ? 170 : 120; ht.style.fontSize = fs + "px"; while (fs > 40 && ht.scrollWidth > ht.clientWidth) { fs -= 4; ht.style.fontSize = fs + "px"; } }
function finish() {
  score = hits.filter(Boolean).length; secs = (performance.now() - t0) / 1000;
  const T = titleFor(score);
  track("result", { s: score });
  $("#h-res").textContent = T.t;
  $("#rline").innerHTML = `<b>${score}/5</b> scroll-stoppers spotted in <b>${secs.toFixed(1)}s</b>`;
  $("#rdots").innerHTML = hits.map(h => `<i class="${h ? "hit" : ""}"></i>`).join("");
  const beat = challenger && (score > challenger.s || (score === challenger.s && secs < challenger.t));
  $("#flavor").textContent = "“" + T.f + "”" + (beat ? "  · challenge beaten." : "");
  try { const n = localStorage.getItem("sts-name"); if (n) $("#name").value = n; } catch (_) {}
  openOver("result"); $("#result").scrollTop = 0; fitTitle();
  const react = () => rJar && rJar.react(score >= 3 ? "happy" : "sad", 1.6);
  if (!rJar) jarIn($("#rJar"), $(".rFallback"), { speed: 1 }).then(j => { rJar = j; setTimeout(react, 400); }); else setTimeout(react, 400);
  buildCard();
  if (MOTION) {
    const tl = G.timeline({ defaults: { ease: "expo.out" } });
    tl.from("#result", { yPercent: 100, duration: .55, ease: "power3.out", clearProps: "transform" });
    if (window.SplitText) { const st = new SplitText("#h-res", { type: "chars", mask: "chars" }); tl.from(st.chars, { yPercent: 120, duration: .7, stagger: .03 }, .35); }
    tl.from("#rline", { y: 12, opacity: 0, duration: .4 }, .6).from("#rdots i", { scaleX: 0, stagger: .06, duration: .3, transformOrigin: "left" }, .7)
      .from("#flavor, .namebox", { y: 10, opacity: 0, stagger: .08, duration: .4 }, .85)
      .from("#shareBtn", { scale: .85, opacity: 0, duration: .6, ease: "elastic.out(1,.55)" }, 1)
      .from(".cardview img", { y: 120, rotate: 16, opacity: 0, duration: .9, ease: "back.out(1.4)" }, .7).from(".cardview .pin", { scale: 0, duration: .4, ease: "back.out(3)" }, 1.2)
      .from(".jcard", { y: 40, opacity: 0, duration: .6 }, 1.15);
  }
}

/* ---------- the share card (1080 × 1350) ---------- */
const cv = $("#card"), ctx = cv.getContext("2d");
let jarImg = null; { const i = new Image(); i.onload = () => { jarImg = i; }; i.src = "assets/jammie-jar.svg"; }
const challengeLink = () => `${CFG.APP_URL}/?c=${b64.enc({ n: ($("#name").value || "").trim().slice(0, 18), s: score, t: Math.round(secs * 10) / 10 })}`;
function wrapText(text, maxW) { const w = text.split(" "), out = []; let l = ""; for (const x of w) { const t = l ? l + " " + x : x; if (ctx.measureText(t).width > maxW && l) { out.push(l); l = x; } else l = t; } if (l) out.push(l); return out; }
const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); };
async function buildCard() {
  try { await document.fonts.ready; } catch (_) {}
  const W = 1080, H = 1350, m = 80, T = titleFor(score), name = ($("#name").value || "").trim();
  ctx.fillStyle = "#d7192f"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,244,226,.16)"; for (let yy = 20; yy < H; yy += 44) for (let xx = 20; xx < W; xx += 44) { ctx.beginPath(); ctx.arc(xx, yy, 3, 0, 7); ctx.fill(); }
  ctx.strokeStyle = "#1e1412"; ctx.lineWidth = 16; ctx.strokeRect(8, 8, W - 16, H - 16);
  ctx.fillStyle = "#fff4e2"; ctx.font = "900 54px 'Sofia Sans Extra Condensed'"; ctx.fillText("stop the scroll", m, 120);
  ctx.font = "700 28px 'Hanken Grotesk'"; const pw = ctx.measureText("made with jammie").width + 44;
  ctx.fillStyle = "#1e1412"; rr(W - m - pw, 78, pw, 56, 12); ctx.fill();
  ctx.fillStyle = "#fff4e2"; ctx.fillText("made with jammie", W - m - pw + 22, 116);
  ctx.font = "500 30px 'JetBrains Mono'"; ctx.fillStyle = "#ffb3c4"; ctx.fillText((name ? name.toLowerCase() + " is a" : "i’m a"), m, 270);
  let fs = 230; ctx.font = `900 ${fs}px 'Sofia Sans Extra Condensed'`; let lines = wrapText(T.t, W - 2 * m);
  while ((lines.length > 2 || lines.some(l => ctx.measureText(l).width > W - 2 * m)) && fs > 120) { fs -= 10; ctx.font = `900 ${fs}px 'Sofia Sans Extra Condensed'`; lines = wrapText(T.t, W - 2 * m); }
  lines.forEach((l, i) => { const y = 290 + fs * .86 + i * fs * .86; ctx.fillStyle = "#6d0c18"; for (let d = 8; d > 0; d -= 2) ctx.fillText(l, m + d, y + d); ctx.fillStyle = "#fff4e2"; ctx.fillText(l, m, y); });
  let y = 290 + fs * .86 * lines.length + 70;
  ctx.font = "700 44px 'Hanken Grotesk'"; ctx.fillStyle = "#fff4e2"; ctx.fillText(`${score}/5 scroll-stoppers spotted`, m, y); y += 58;
  ctx.fillStyle = "#ffb3c4"; ctx.fillText(`in ${secs.toFixed(1)} seconds`, m, y); y += 50;
  hits.forEach((h, i) => { ctx.fillStyle = h ? "#fff4e2" : "rgba(255,244,226,.3)"; rr(m + i * 120, y, 100, 22, 11); ctx.fill(); });
  y += 90;
  ctx.font = "italic 500 38px 'Hanken Grotesk'"; ctx.fillStyle = "#fff4e2"; wrapText("“" + T.f + "”", 640).forEach((l, i) => ctx.fillText(l, m, y + i * 50));
  const by = H - 260; ctx.fillStyle = "#1e1412"; rr(m + 12, by + 12, W - 2 * m, 170, 24); ctx.fill();
  ctx.fillStyle = "#ffd23f"; rr(m, by, W - 2 * m, 170, 24); ctx.fill(); ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = "#1e1412"; ctx.font = "900 70px 'Sofia Sans Extra Condensed'"; ctx.fillText("think you can beat me?", m + 40, by + 82);
  ctx.fillStyle = "#1e1412"; ctx.font = "500 30px 'JetBrains Mono'"; ctx.fillText(CFG.APP_URL.replace(/^https?:\/\//, ""), m + 40, by + 130);
  if (jarImg) { ctx.save(); ctx.translate(W - m - 120, by - 150); ctx.rotate(.12); ctx.drawImage(jarImg, -95, -125, 190, 253); ctx.restore(); }
  cardBlob = await new Promise(r => cv.toBlob(r, "image/png"));
  shareFile = cardBlob ? new File([cardBlob], "stop-the-scroll.png", { type: "image/png" }) : null;
  const url = cv.toDataURL("image/png"); $("#cardImg").src = url;
  $("#linkPrev").textContent = challengeLink().replace(/^https?:\/\//, "").slice(0, 46) + "…";
}
let nameT; $("#name").addEventListener("input", () => { try { localStorage.setItem("sts-name", $("#name").value); } catch (_) {} clearTimeout(nameT); nameT = setTimeout(buildCard, 250); });
const caption = () => `i'm a "${titleFor(score).t.replace(/\.$/, "")}": spotted ${score}/5 scroll-stopping ads in ${secs.toFixed(1)}s. think you can beat me? 20 seconds, no sign-up → ${challengeLink()}  (made with @jammie)`;

/* ---------- share: one button; the rest in a sheet ---------- */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2800); }
function canShareFiles() { try { return !!(shareFile && navigator.canShare && navigator.canShare({ files: [shareFile] })); } catch (_) { return false; } }
$("#shareBtn").addEventListener("click", async () => {
  track("share_tap");
  if (canShareFiles()) {
    try { await navigator.share({ files: [shareFile], text: caption() }); track("share_done", { via: "native" }); toast("sent. now watch them try."); }
    catch (e) { if (e && e.name !== "AbortError") openSheet("#sSheet"); }
    return;
  }
  openSheet("#sSheet");
});
$("#moreBtn").addEventListener("click", () => { track("share_more"); openSheet("#sSheet"); });
async function saveCard() {
  if (!cardBlob) return false;
  const a = document.createElement("a"); a.href = URL.createObjectURL(cardBlob); a.download = "stop-the-scroll.png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return true;
}
async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (_) { return false; } }
$("#sSheet").addEventListener("click", async e => {
  const b = e.target.closest("[data-share]"); if (!b) return;
  const how = b.dataset.share; track("share_done", { via: how });
  if (how === "ig") {
    if (canShareFiles()) { try { await navigator.share({ files: [shareFile] }); return; } catch (_) {} }
    await saveCard(); await copy(challengeLink()); toast("card saved + link copied. add it to your story with a link sticker.");
    if (/android|iphone|ipad/i.test(navigator.userAgent)) setTimeout(() => { location.href = "instagram://story-camera"; }, 900);
  } else if (how === "li") {
    await saveCard(); const ok = await copy(caption());
    toast(ok ? "card saved + caption copied. paste it on linkedin." : "card saved. opening linkedin.");
    setTimeout(() => window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(challengeLink()), "_blank", "noopener"), 700);
  } else if (how === "wa") {
    window.open("https://wa.me/?text=" + encodeURIComponent(caption()), "_blank", "noopener");
  } else if (how === "copy") {
    toast((await copy(challengeLink())) ? "challenge link copied." : challengeLink());
  }
});

/* ---------- sheets ---------- */
let lastFocus = null;
function openSheet(sel) { lastFocus = document.activeElement; const s = $(sel); s.hidden = false; if (MOTION) G.from(sel + " .in", { y: 60, opacity: 0, duration: .4, ease: "expo.out" }); s.querySelector("button,a").focus(); }
function closeSheet(s) { s.hidden = true; lastFocus && lastFocus.focus(); }
$$(".sheet").forEach(s => { s.addEventListener("click", e => { if (e.target === s || e.target.closest("[data-close]")) closeSheet(s); }); s.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(s); }); });

/* ---------- waitlist, play buttons, home ---------- */
$$(".wl").forEach(a => { a.href = CFG.WAITLIST_URL; a.addEventListener("click", () => track("waitlist")); });
["#play", "#play3", "#navPlay"].forEach(id => $(id).addEventListener("click", start));
$("#again").addEventListener("click", () => { track("replay"); start(); });
$("#home").addEventListener("click", () => { openOver(null); scrollTo(0, 0); });
window.__sts = { state: () => ({ score, secs, hits, idx, challenger }), challengeLink, caption };
