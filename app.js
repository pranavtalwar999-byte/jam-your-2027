/* jam your 2027 — made with jammie (an experiment for jammie's builder challenge) */
{
const CFG = Object.assign({JAMMIE_WAITLIST_URL:"",JAMMIE_URL:"https://jammie.ai/",JAR_SRC:"assets/jammie-jar.png",JAR_FALLBACK_SRC:"assets/jammie-jar.svg",REVIEW_ENDPOINT:"/api/review-link",REVIEW_PROVIDER_NAME:"an AI provider",PRIVACY_URL:"",APP_URL:""}, window.SPREAD_CONFIG || {});
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = () => matchMedia("(min-width:1000px)").matches;

/* ---------- data ---------- */
const CUR = ["INR","USD","EUR","GBP","AED","SGD","AUD","CAD"];
const PLAT = ["instagram","youtube","linkedin","pinterest","x","other"];
const Q = {
  biz:[{k:"what",l:"what do you sell?",t:"text",ph:"e.g. handmade soy candles"},
       {k:"orders",l:"how many orders do you get in a typical month?",t:"num",u:"orders",s:"orders a month"},
       {k:"visitors",l:"how many people visit your website in a typical month?",h:"if known",t:"num",u:"visitors",s:"website visitors a month"},
       {k:"followers",l:"your audience size on your main social platform",t:"num",u:"followers",s:"followers"},
       {k:"revenue",l:"monthly revenue",h:"private. never shown in your shared image unless you turn it on.",t:"money",u:"money",s:"revenue a month",more:1}],
  creator:[{k:"platform",l:"which platform do you post on most?",t:"choice",o:PLAT},
       {k:"followers",l:"how many followers do you have right now?",t:"num",u:"followers",s:"followers"},
       {k:"views",l:"your typical views per post",h:"if known",t:"num",u:"views",s:"views per post"},
       {k:"freq",l:"how often do you post?",t:"choice",o:["every day","a few times a week","weekly","a few times a month","rarely"]}],
  photo:[{k:"what",l:"what kind of photography do you do?",t:"text",ph:"e.g. wildlife, weddings, street"},
       {k:"projects",l:"how many projects or shoots have you completed?",h:"if known",t:"num",u:"projects",s:"projects & shoots"},
       {k:"views",l:"your monthly views",h:"if known, e.g. from instagram or pinterest",t:"num",u:"views",s:"monthly views"},
       {k:"proud",l:"which photo or project are you most proud of?",t:"text",ph:"e.g. the kingfisher at dawn"},
       {k:"followers",l:"followers on your main platform",t:"num",u:"followers",s:"followers",more:1},
       {k:"platform",l:"where do you share most?",t:"choice",o:PLAT,more:1}],
  dev:[{k:"what",l:"what are you building or learning?",t:"text",ph:"e.g. a python chatbot"},
       {k:"projects",l:"how many projects have you completed?",t:"num",u:"projects",s:"projects completed"},
       {k:"proud",l:"one milestone you’re proud of",t:"text",ph:"e.g. my first open-source pr"},
       {k:"platform",l:"where do you share your work?",t:"choice",o:["github","linkedin","x","my own site","other"]},
       {k:"problems",l:"coding problems solved",t:"num",u:"problems",s:"problems solved",more:1},
       {k:"followers",l:"followers on that platform",t:"num",u:"followers",s:"followers",more:1}],
  create:[{k:"what",l:"what do you create?",t:"text",ph:"e.g. illustrations, songs, short stories"},
       {k:"projects",l:"how many projects, pieces or releases have you made?",t:"num",u:"projects",s:"pieces made"},
       {k:"followers",l:"your current audience size",h:"if known",t:"num",u:"followers",s:"followers"},
       {k:"proud",l:"one piece or milestone you’re proud of",t:"text"},
       {k:"platform",l:"where do you share most?",t:"choice",o:PLAT,more:1}],
  cause:[{k:"what",l:"what cause do you work on?",t:"text",ph:"e.g. planting trees in lucknow"},
       {k:"volunteers",l:"how many volunteers are involved?",h:"if known",t:"num",u:"volunteers",s:"volunteers"},
       {k:"activities",l:"what activities or events have you completed?",t:"text",ph:"e.g. 3 plantation drives, 1 clean-up"},
       {k:"proud",l:"one outcome or moment you’re proud of",t:"text"},
       {k:"reached",l:"people reached",h:"only if you have this number",t:"num",u:"people",s:"people reached",more:1},
       {k:"followers",l:"followers on your main platform",t:"num",u:"followers",s:"followers",more:1}],
  local:[{k:"what",l:"what do you offer?",t:"text",ph:"e.g. home-baked cakes"},
       {k:"city",l:"which city do you serve?",h:"optional",t:"text"},
       {k:"customers",l:"about how many customers do you serve in a typical month?",h:"if known",t:"num",u:"customers",s:"customers a month"},
       {k:"channel",l:"how do people usually find you?",t:"choice",o:["word of mouth","instagram","google maps","whatsapp","delivery apps","other"]},
       {k:"followers",l:"followers on your main platform",t:"num",u:"followers",s:"followers",more:1}],
  freelance:[{k:"what",l:"what services do you offer?",t:"text",ph:"e.g. brand identity design"},
       {k:"projects",l:"how many projects or clients have you completed?",t:"num",u:"projects",s:"projects completed"},
       {k:"followers",l:"your audience on your main platform",h:"if known",t:"num",u:"followers",s:"followers"},
       {k:"proud",l:"one project you’re proud of",t:"text"},
       {k:"customers",l:"clients in a typical month",t:"num",u:"customers",s:"clients a month",more:1}],
  coach:[{k:"what",l:"what do you teach or coach?",t:"text",ph:"e.g. spoken english"},
       {k:"customers",l:"students or clients in a typical month",h:"if known",t:"num",u:"customers",s:"students a month"},
       {k:"followers",l:"your audience on your main platform",h:"if known",t:"num",u:"followers",s:"followers"},
       {k:"proud",l:"one moment you’re proud of",t:"text"}],
  student:[{k:"what",l:"what are you learning or creating?",t:"text",ph:"e.g. python and robotics"},
       {k:"achieved",l:"what have you made or achieved so far?",t:"text",ph:"e.g. built a desk robot"},
       {k:"knowmore",l:"what would you like more people to know about your work?",t:"text"},
       {k:"starting",l:"i’m just getting started",t:"toggle"},
       {k:"followers",l:"your current audience",t:"num",u:"followers",s:"followers",more:1}],
  other:[{k:"what",l:"what do you do, in a line?",t:"text"},{k:"custom",t:"custom"}]
};
const PROFS = [
  ["founder","business founder / store owner","store","biz","your website or store link","https://yourstore.com","you sell"],
  ["d2c","ecommerce or d2c brand","shopping-bag","biz","your website or store link","https://yourstore.com","you sell"],
  ["freelance","freelancer / consultant","briefcase","freelance","a link that shows your work","https://yourportfolio.com","you offer"],
  ["creator","content creator","video","creator","your Instagram profile link","https://instagram.com/yourname",""],
  ["photo","photographer","camera","photo","your Instagram, Pinterest or portfolio link","https://instagram.com/yourname","you photograph"],
  ["artist","artist / designer","palette","create","your portfolio or social profile link","https://behance.net/yourname","you create"],
  ["dev","developer / coder","code","dev","your GitHub, LinkedIn or portfolio link","https://github.com/yourname","you’re building"],
  ["music","musician / performer","music","create","your music or social profile link","https://soundcloud.com/yourname","you create"],
  ["writer","writer","pen-line","create","your writing, newsletter or portfolio link","https://yourname.substack.com","you write"],
  ["coach","educator / coach","graduation-cap","coach","your website or social profile link","https://yourwebsite.com","you teach"],
  ["cause","nonprofit / social cause","heart-handshake","cause","your organisation’s website or social profile link","https://instagram.com/yourcause","you work on"],
  ["food","restaurant / food business","utensils","local","your website or store link","https://yourwebsite.com","you offer"],
  ["local","local service business","wrench","local","your website or store link","https://yourwebsite.com","you offer"],
  ["student","student / aspiring creator","book-open","student","a link that shows your work","https://github.com/yourname","you’re learning"],
  ["other","other","sparkles","other","a link that shows your work","https://yourwebsite.com","you do"]
].map(([id,label,icon,qs,link,ph,verb]) => ({id,label,icon,qs,link,ph,verb}));
const P = id => PROFS.find(p => p.id === id);
const ICONS = {"store": "<path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\" /> <path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\" /> <path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\" />", "shopping-bag": "<path d=\"M16 10a4 4 0 0 1-8 0\" /> <path d=\"M3.103 6.034h17.794\" /> <path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\" />", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />", "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />", "camera": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />", "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />", "code": "<path d=\"m16 18 6-6-6-6\" /> <path d=\"m8 6-6 6 6 6\" />", "music": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" /> <circle cx=\"6\" cy=\"19\" r=\"3\" />", "pen-line": "<path d=\"M13 21h8\" /> <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "heart-handshake": "<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\" />", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" />", "book-open": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />", "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />"};
const icon = n => `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const GOALS = {reach:"reach more people",audience:"grow my audience",customers:"get more customers",sales:"make more sales",projects:"book more projects or clients",share:"share more work",engagement:"increase engagement",community:"build a community",launch:"launch something new",consistent:"create more consistently",awareness:"raise awareness for a cause",skill:"learn or build a new skill",other:"other"};
const GFOR = {biz:["customers","sales","reach","audience","launch","engagement"],freelance:["projects","reach","audience","share","launch"],creator:["audience","engagement","reach","consistent","community","launch"],photo:["projects","audience","share","reach","consistent"],create:["audience","share","projects","community","launch","consistent"],dev:["skill","share","launch","projects","audience"],coach:["customers","audience","community","launch","reach"],cause:["awareness","community","reach","launch"],local:["customers","reach","sales","audience"],student:["skill","share","audience","launch","consistent"],other:["reach","audience","customers","launch","share"]};
const UNITS = {followers:"followers",views:"views",customers:"customers",orders:"orders",projects:"projects",visitors:"website visitors",volunteers:"volunteers",people:"people reached",problems:"problems solved",posts:"posts",money:"money",other:"other…"};
const GUNIT = {reach:"views",audience:"followers",customers:"customers",sales:"orders",projects:"projects",share:"posts",engagement:"views",community:"followers",launch:"other",consistent:"posts",awareness:"people",skill:"projects",other:"other"};
const TF = ["30 days","3 months","6 months","1 year","custom"];
const CHAL = {time:"not enough time",post:"i’m not sure what to post",audience:"finding the right audience",budget:"a limited budget",consistent:"staying consistent",starting:"i’m just getting started",other:"other",skip:"skip"};
const MOVE = {reach:"post one piece this week that shows how you work, not just the result.",audience:"pick one platform and show up there three times this week.",customers:"ask your last three happy customers if you can share what they said.",sales:"pick your best-seller and tell the story of how it’s made in one post.",projects:"choose one recent project and share the story behind it this week.",share:"share one piece you made this month, with one line on why you made it.",engagement:"end your next post with a simple question people can answer in a word.",community:"reply to everyone who comments this week, and invite one person to join you.",launch:"tell people what you’re launching before it’s ready. share one sneak peek.",consistent:"pick one small posting slot a week and protect it like a meeting.",awareness:"share one photo from your last activity and one line on why it mattered.",skill:"learn in public: post one thing you figured out this week.",other:"write down one tiny step toward this and do it this week."};
const CHALNOTE = {time:"keep it small. fifteen minutes is enough.",post:"stuck on what to post? start with something you made recently.",audience:"picture one person you’d love to see it, and post for them.",budget:"this one costs nothing but a little time.",consistent:"do it once this week. that’s the whole streak for now.",starting:"starting counts. the first post is the hardest one."};

/* ---------- state ---------- */
const KEY = "spread-your-story-v1";
const blank = () => ({prof:"",profOther:"",f:{currency:"INR",tcur:"INR"},found:[],g1:"",g2:"",tf:"",chal:"",incMoney:false,step:1});
let S = blank();
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && typeof s === "object") S = Object.assign(blank(), s, {f:Object.assign(blank().f, s.f || {})}); } catch(e){}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
const f = k => S.f[k] ?? "";

function track(ev){ try { window.plausible && window.plausible(ev); window.gtag && window.gtag("event", ev); window.umami && window.umami.track && window.umami.track(ev); } catch(e){} }
function toast(t){ const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2600); }

/* ---------- numbers ---------- */
function parseNum(v){
  if (v === "" || v === "idk" || v == null) return null;
  const s = String(v).replace(/[,\s₹$€£]/g, "");
  if (!/^\d+(\.\d+)?$/.test(s)) return NaN;
  return Number(s);
}
const nf = new Intl.NumberFormat("en-IN", {maximumFractionDigits:1});
const fmt = n => nf.format(n);
function money(n, cur){ try { return new Intl.NumberFormat("en-IN", {style:"currency", currency:cur || "INR", maximumFractionDigits:0}).format(n); } catch(e){ return (cur || "") + " " + fmt(n); } }

/* ---------- jar image ---------- */
function loadJars(){
  $$("img.jar").forEach(img => {
    img.onerror = () => { if (img.dataset.fb) return; img.dataset.fb = 1; img.src = CFG.JAR_FALLBACK_SRC; };
    img.src = CFG.JAR_SRC || CFG.JAR_FALLBACK_SRC;
  });
}
let jarImg = null;
function jarForCanvas(){
  return new Promise(res => {
    if (jarImg) return res(jarImg);
    const i = new Image(); let tried = false;
    i.onload = () => { jarImg = i; res(i); };
    i.onerror = () => { if (!tried && CFG.JAR_FALLBACK_SRC){ tried = true; i.src = CFG.JAR_FALLBACK_SRC; } else res(null); };
    i.src = CFG.JAR_SRC || CFG.JAR_FALLBACK_SRC;
  });
}

/* ---------- navigation ---------- */
const SCREENS = ["welcome","profScreen","stageScreen","storyScreen"];
function show(id){
  SCREENS.forEach(s => { $("#"+s).hidden = s !== id; });
  window.scrollTo({top:0});
  steps();
}
function steps(){
  const cur = !$("#profScreen").hidden ? 0 : !$("#stageScreen").hidden ? (desktop() ? 1.5 : S.step) : !$("#storyScreen").hidden ? 3 : -1;
  const names = ["what you do","your 2026","what’s next","spread"];
  $$(".steps").forEach(ol => { ol.innerHTML = names.map((n,i) => `<li class="${i < cur ? "done" : ""} ${(i === cur || (cur === 1.5 && (i === 1 || i === 2))) ? "now" : ""}" ${i === Math.floor(cur) ? 'aria-current="step"' : ""}>${i+1}. ${n}</li>`).join(""); });
}
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (!g) return;
  e.preventDefault();
  ({welcome:() => show("welcome"), prof:() => { renderProfs(); show("profScreen"); }})[g.dataset.go]();
});
$("#home").addEventListener("click", e => { e.preventDefault(); show("welcome"); });
$("#start").addEventListener("click", () => { track("experience_started"); renderProfs(); show("profScreen"); $("#profSearch").focus({preventScroll:true}); });

/* ---------- screen 2: profession ---------- */
function renderProfs(){
  const q = $("#profSearch").value.trim().toLowerCase();
  const list = PROFS.filter(p => !q || p.label.includes(q) || p.id.includes(q) || (q.length > 2 && p.label.replace(/[^a-z ]/g," ").split(" ").some(w => w.startsWith(q))));
  $("#profGrid").innerHTML = list.map(p => `<button type="button" class="prof" data-prof="${p.id}" aria-pressed="${S.prof === p.id}">${icon(p.icon)}<span>${esc(p.label)}</span></button>`).join("");
  $("#noProf").hidden = list.length > 0;
  $("#otherBox").hidden = S.prof !== "other";
  $("#profOther").value = S.profOther;
  $("#profNext").disabled = !S.prof;
}
$("#profSearch").addEventListener("input", renderProfs);
$("#profGrid").addEventListener("click", e => {
  const b = e.target.closest("[data-prof]"); if (!b) return;
  const was = S.prof; S.prof = b.dataset.prof; save(); renderProfs(); track("profession_selected");
  if (S.prof === "other") $("#profOther").focus();
  if (was !== S.prof){ $("#nice").textContent = "nice. let’s see where your story starts."; }
  $("#profNext").focus({preventScroll:true});
  if (S.prof === "other") $("#profOther").focus();
});
$("#profOther").addEventListener("input", e => { S.profOther = e.target.value.slice(0,40); save(); });
$("#profNext").addEventListener("click", () => { S.step = 1; renderStage(); show("stageScreen"); });

const profLabel = () => S.prof === "other" ? (S.profOther.trim() || "something of my own") : (P(S.prof)?.label || "");
const qset = () => Q[P(S.prof)?.qs || "other"];

/* ---------- screen 3: two-section input stage ---------- */
function qHTML(q){
  const id = "q-"+q.k, v = f(q.k), h = q.h ? ` <span class="help">(${esc(q.h)})</span>` : "";
  if (q.t === "text") return `<div class="f"><label for="${id}">${esc(q.l)}${h}</label><input class="field" id="${id}" data-k="${q.k}" maxlength="80" value="${esc(v)}" placeholder="${esc(q.ph || "")}"></div>`;
  if (q.t === "num" || q.t === "money"){
    const idk = v === "idk";
    const cur = q.t === "money" ? `<select class="field" data-k="currency" aria-label="currency" style="flex:0 1 110px">${CUR.map(c => `<option ${f("currency") === c ? "selected" : ""}>${c}</option>`).join("")}</select>` : "";
    return `<div class="f"><label for="${id}">${esc(q.l)}${h}</label><div class="numrow">${cur}<input class="field" id="${id}" data-k="${q.k}" data-num="1" inputmode="decimal" autocomplete="off" placeholder="${idk ? "i don’t know" : "e.g. 0, 120, 7200"}" value="${idk ? "" : esc(v)}" ${idk ? "disabled" : ""}><button type="button" class="chip sm" data-idk="${q.k}" aria-pressed="${idk}">i don’t know</button></div><p class="err" id="err-${q.k}" hidden></p></div>`;
  }
  if (q.t === "choice") return `<div class="f"><span class="lab" id="l-${q.k}">${esc(q.l)}${h}</span><div class="chips" role="group" aria-labelledby="l-${q.k}">${q.o.map(o => `<button type="button" class="chip sm" data-ck="${q.k}" data-cv="${esc(o)}" aria-pressed="${f(q.k) === o}">${esc(o)}</button>`).join("")}</div></div>`;
  if (q.t === "toggle") return `<label class="toggle"><input type="checkbox" data-k="${q.k}" data-bool="1" ${f(q.k) ? "checked" : ""}> ${esc(q.l)}</label>`;
  if (q.t === "custom") return `<div class="f"><span class="lab">your own numbers <span class="help">(up to three, optional)</span></span>${[1,2,3].map(i => `<div class="numrow"><input class="field" data-k="c${i}l" maxlength="30" placeholder="label, e.g. tattoos done" value="${esc(f("c"+i+"l"))}" aria-label="label ${i}"><input class="field" data-k="c${i}v" maxlength="20" placeholder="value, e.g. 40" value="${esc(f("c"+i+"v"))}" aria-label="value ${i}"></div>`).join("")}</div>`;
  return "";
}
function renderStage(){
  const p = P(S.prof); if (!p) return;
  $("#profName").textContent = profLabel();
  $("#linkLabel").textContent = p.link + " (optional)";
  $("#q-link").placeholder = p.ph;
  ["name","link","desc","target","why","goalOther","unitOther","tfOther"].forEach(k => { const el = $("#q-"+k) || $(`[data-k="${k}"]`); if (el && document.activeElement !== el) el.value = f(k); });
  const qs = qset(), main = qs.filter(q => !q.more), more = qs.filter(q => q.more);
  $("#qs").innerHTML = main.map(qHTML).join("") + (more.length ? `<button type="button" class="more" id="moreBtn" aria-expanded="${!!S.more}">${S.more ? "fewer questions −" : "more questions (optional) +"}</button><div id="moreQs" class="f" style="gap:16px" ${S.more ? "" : "hidden"}>${more.map(qHTML).join("")}</div>` : "");
  // goals
  const rel = GFOR[p.qs] || GFOR.other, all = S.allGoals ? Object.keys(GOALS).filter(g => g !== "other") : rel;
  const list = [...new Set([...all, ...(S.g1 && S.g1 !== "other" ? [S.g1] : []), ...(S.g2 ? [S.g2] : []), "other"])];
  $("#goals1").innerHTML = list.map(g => `<button type="button" class="chip" data-g1="${g}" aria-pressed="${S.g1 === g}">${GOALS[g]}</button>`).join("") + (S.allGoals ? "" : `<button type="button" class="more" id="allGoals">see all goals +</button>`);
  $("#goals2").innerHTML = list.filter(g => g !== S.g1 && g !== "other").map(g => `<button type="button" class="chip sm two" data-g2="${g}" aria-pressed="${S.g2 === g}">${GOALS[g]}</button>`).join("");
  $("#goalOther").hidden = S.g1 !== "other";
  $("#q-unit").innerHTML = Object.entries(UNITS).map(([k,l]) => `<option value="${k}" ${f("unit") === k ? "selected" : ""}>${l}</option>`).join("");
  $("#q-tcur").innerHTML = CUR.map(c => `<option ${f("tcur") === c ? "selected" : ""}>${c}</option>`).join("");
  $("#q-tcur").hidden = f("unit") !== "money";
  $("#q-unitOther").hidden = f("unit") !== "other";
  $("#tf").innerHTML = TF.map(t => `<button type="button" class="chip sm" data-tf="${t}" aria-pressed="${S.tf === t}">${t}</button>`).join("");
  $("#q-tfOther").hidden = S.tf !== "custom";
  $("#chal").innerHTML = Object.entries(CHAL).map(([k,l]) => `<button type="button" class="chip sm" data-chal="${k}" aria-pressed="${S.chal === k}">${l}</button>`).join("");
  $("#stage").dataset.step = S.step;
  renderFound(); renderCalc(); steps();
}
const stageEl = $("#stageScreen");
stageEl.addEventListener("input", e => {
  const el = e.target.closest("[data-k]"); if (!el) return;
  const k = el.dataset.k;
  S.f[k] = el.dataset.bool ? el.checked : el.value;
  if (k === "unit"){ S.f.unitTouched = 1; $("#q-tcur").hidden = el.value !== "money"; $("#q-unitOther").hidden = el.value !== "other"; }
  if (el.dataset.num) validateNum(el);
  if (k === "link"){ $("#linkErr").hidden = true; }
  save(); renderCalc();
});
stageEl.addEventListener("change", e => { const el = e.target.closest("[data-k]"); if (el && el.tagName === "SELECT"){ S.f[el.dataset.k] = el.value; save(); renderCalc(); } });
stageEl.addEventListener("focusout", e => { const el = e.target.closest("[data-num]"); if (el) validateNum(el, true); });
stageEl.addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  const d = t.dataset;
  if (d.idk){ S.f[d.idk] = f(d.idk) === "idk" ? "" : "idk"; save(); renderStage(); $(`[data-idk="${d.idk}"]`).focus(); return; }
  if (d.ck){ S.f[d.ck] = f(d.ck) === d.cv ? "" : d.cv; save(); t.parentElement.querySelectorAll("[data-ck]").forEach(b => b.setAttribute("aria-pressed", S.f[d.ck] === b.dataset.cv)); return; }
  if (d.g1){ S.g1 = S.g1 === d.g1 ? "" : d.g1; if (S.g2 === S.g1) S.g2 = ""; if (S.g1 && !S.f.unitTouched) S.f.unit = GUNIT[S.g1] || "other"; $("#goalErr").hidden = true; track("goal_selected"); save(); renderStage(); $(`[data-g1="${d.g1}"]`)?.focus(); if (S.g1 === "other") $("#goalOther").focus(); return; }
  if (d.g2){ S.g2 = S.g2 === d.g2 ? "" : d.g2; save(); renderStage(); $(`[data-g2="${d.g2}"]`)?.focus(); return; }
  if (d.tf){ S.tf = S.tf === d.tf ? "" : d.tf; save(); renderStage(); $(`[data-tf="${d.tf}"]`)?.focus(); if (S.tf === "custom") $("#q-tfOther").focus(); return; }
  if (d.chal){ S.chal = S.chal === d.chal ? "" : d.chal; save(); renderStage(); $(`[data-chal="${d.chal}"]`)?.focus(); return; }
  if (d.step){ S.step = +d.step; save(); $("#stage").dataset.step = S.step; steps(); $(S.step === 2 ? "#s2" : "#s1").scrollIntoView({behavior: reduced() ? "auto" : "smooth"}); $(S.step === 2 ? "#h-s2" : "#h-s1").setAttribute("tabindex","-1"); $(S.step === 2 ? "#h-s2" : "#h-s1").focus({preventScroll:true}); return; }
  if (t.id === "moreBtn"){ S.more = !S.more; save(); renderStage(); $("#moreBtn").focus(); return; }
  if (t.id === "allGoals"){ S.allGoals = 1; save(); renderStage(); return; }
});
function validateNum(el, strict){
  const v = el.value.trim(), n = parseNum(v), err = $("#err-" + el.dataset.k);
  const bad = v !== "" && (isNaN(n) || n < 0);
  el.setAttribute("aria-invalid", bad && strict ? "true" : "false");
  if (err){ err.hidden = !(bad && strict); err.textContent = "numbers only, like 0, 120 or 7,200. or tap “i don’t know”."; }
  return !bad;
}

/* ---------- comparison (labelled "your goal", never a forecast) ---------- */
function currentFor(unit){
  if (!unit || unit === "other"){
    const uo = f("unitOther").trim().toLowerCase();
    if (S.prof === "other" && uo) for (const i of [1,2,3]) if (f("c"+i+"l").trim().toLowerCase() === uo){ const n = parseNum(f("c"+i+"v")); if (n != null && !isNaN(n)) return {n, label:f("c"+i+"l")}; }
    return null;
  }
  const q = qset().find(q => (q.t === "num" || q.t === "money") && q.u === unit);
  if (!q) return null;
  const n = parseNum(f(q.k));
  if (n == null || isNaN(n)) return null;
  if (unit === "money" && f("currency") !== f("tcur")) return null;
  return {n, label:q.s};
}
function goalCalc(){
  const t = parseNum(f("target"));
  if (t == null || isNaN(t)) return null;
  const unit = f("unit") || "other";
  const unitTxt = unit === "money" ? "" : unit === "other" ? (f("unitOther").trim() || "") : UNITS[unit];
  const show = n => unit === "money" ? money(n, f("tcur")) : fmt(n);
  const out = {target:t, unit, unitTxt, targetTxt: show(t) + (unitTxt ? " " + unitTxt : ""), money: unit === "money"};
  const cur = currentFor(unit);
  if (cur){
    out.from = show(cur.n);
    if (t > cur.n){
      out.abs = "+" + show(t - cur.n);
      if (cur.n > 0) out.pct = "+" + fmt((t - cur.n) / cur.n * 100) + "%";
    }
  }
  return out;
}
function renderCalc(){
  const c = goalCalc(), box = $("#calc");
  if (!c){ box.hidden = true; return; }
  box.hidden = false;
  box.textContent = "your goal: " + (c.from ? `from ${c.from} to ${c.targetTxt}` : c.targetTxt) + (c.abs ? ` (${c.abs}${c.pct ? ", " + c.pct : ""})` : "") + (S.tf ? " · " + tfTxt() : "");
}
const tfTxt = () => S.tf === "custom" ? f("tfOther").trim() : S.tf ? "in " + S.tf : "";

/* ---------- link review (optional, honest) ---------- */
function normUrl(v){
  v = String(v || "").trim(); if (!v) return "";
  if (!/^[a-z]+:\/\//i.test(v)) v = "https://" + v;
  try { const u = new URL(v); if (u.protocol !== "https:" || !u.hostname.includes(".")) return null; return u.href; } catch(e){ return null; }
}
$("#reviewBtn").addEventListener("click", () => {
  const u = normUrl(f("link"));
  const err = $("#linkErr");
  if (!u){ err.hidden = false; err.textContent = u === "" ? "add a link first, or skip this. it’s optional." : "that doesn’t look like a secure https:// link. check it, or skip this."; $("#q-link").focus(); return; }
  err.hidden = true;
  S.f.link = u; $("#q-link").value = u; save();
  $("#reviewOut").innerHTML = `<div class="found"><h4>before we look</h4><p style="margin:0">we’ll fetch the public page at this link on our server and send its visible text to ${esc(CFG.REVIEW_PROVIDER_NAME)} to suggest details about your work. we don’t store the link, the page or the reply.${CFG.PRIVACY_URL ? ` <a href="${esc(CFG.PRIVACY_URL)}">privacy</a>` : ""}</p><div class="review"><button type="button" class="pill" id="reviewYes">ok, review it</button><button type="button" class="pill ghost" id="reviewNo">no thanks</button></div></div>`;
  $("#reviewYes").focus();
});
$("#reviewOut").addEventListener("click", async e => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.id === "reviewNo"){ $("#reviewOut").innerHTML = ""; return; }
  if (t.id === "reviewYes"){
    $("#reviewOut").innerHTML = `<p class="help">reading your link…</p>`;
    S.review = "loading";
    let data = null;
    if (CFG.REVIEW_ENDPOINT && /^https?:$/.test(location.protocol)){
      const ac = new AbortController(), to = setTimeout(() => ac.abort(), 20000);
      try {
        const r = await fetch(CFG.REVIEW_ENDPOINT, {method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify({url:f("link")}), signal:ac.signal});
        if (r.ok && (r.headers.get("content-type") || "").includes("json")) data = await r.json();
      } catch(err){} finally { clearTimeout(to); }
    }
    if (data && data.status === "ok" && data.findings){
      const F = data.findings, items = [];
      if (F.does) items.push({kind:"does", text:String(F.does).slice(0,120)});
      if (F.audience) items.push({kind:"audience", text:String(F.audience).slice(0,120)});
      S.found = items.map(i => Object.assign(i, {ok:false}));
      S.foundAdd = (F.add || []).slice(0,2).map(String);
      S.foundQ = F.question ? String(F.question).slice(0,140) : "";
      S.review = "ok";
    } else if (data && data.status === "unclear"){
      S.found = []; S.foundAdd = []; S.foundQ = data.question ? String(data.question).slice(0,140) : "what do you do?"; S.review = "unclear";
    } else { S.found = []; S.foundAdd = []; S.foundQ = ""; S.review = "failed"; }
    save(); renderFound();
    return;
  }
});
$("#reviewOut").addEventListener("input", e => {
  const el = e.target;
  if (el.dataset.fi != null){ const it = S.found[+el.dataset.fi]; if (el.type === "checkbox") it.ok = el.checked; else { it.text = el.value; it.edited = true; } save(); }
  if (el.dataset.k){ S.f[el.dataset.k] = el.value; save(); }
});
function renderFound(){
  const out = $("#reviewOut");
  if (!S.review || S.review === "loading"){ if (S.review !== "loading") out.innerHTML = out.innerHTML.includes("reviewYes") ? out.innerHTML : ""; return; }
  const manual = `<div class="f"><label for="m-what">what do you do?</label><input class="field" id="m-what" data-k="manualWhat" maxlength="80" value="${esc(f("manualWhat"))}"></div><div class="f"><label for="m-who">who is your work for?</label><input class="field" id="m-who" data-k="manualWho" maxlength="80" value="${esc(f("manualWho"))}"></div>`;
  if (S.review === "failed"){ out.innerHTML = `<div class="found"><h4>we couldn’t read that link. you can still tell us about your work below.</h4>${manual}</div>`; return; }
  const NAMES = {does:"what you appear to do", audience:"who it seems to be for"};
  const items = S.found.map((it,i) => `<div class="fitem"><input type="checkbox" data-fi="${i}" id="fi-${i}" ${it.ok ? "checked" : ""} aria-label="yes, use this"><div class="f"><label for="ft-${i}">${NAMES[it.kind]} <span class="src">· ${it.edited ? "from your link, edited by you" : "from your link"}</span></label><input class="field" id="ft-${i}" data-fi="${i}" value="${esc(it.text)}"></div></div>`).join("");
  const add = (S.foundAdd || []).length ? `<p class="help" style="margin:0"><b>you might want to add:</b> ${S.foundAdd.map(esc).join(" · ")}</p>` : "";
  const q = S.foundQ ? `<div class="f"><label for="m-q">${esc(S.foundQ)}</label><input class="field" id="m-q" data-k="foundAnswer" maxlength="80" value="${esc(f("foundAnswer"))}"><span class="src">your answer</span></div>` : "";
  out.innerHTML = S.review === "unclear"
    ? `<div class="found"><h4>we couldn’t confirm this from your link.</h4>${q || manual}</div>`
    : `<div class="found"><h4>here’s what we found — is this right?</h4><p class="help" style="margin:0">tick only what’s true. nothing from your link goes into your story unless you tick it.</p>${items}${add}${q}</div>`;
}
$("#clearLink").addEventListener("click", () => { S.f.link = ""; S.found = []; S.foundAdd = []; S.foundQ = ""; S.review = ""; S.f.foundAnswer = ""; $("#q-link").value = ""; $("#reviewOut").innerHTML = ""; $("#linkErr").hidden = true; save(); toast("link and findings removed"); });

/* ---------- validate + spread ---------- */
$("#spreadBtn").addEventListener("click", () => {
  let first = null;
  $$("#stageScreen [data-num]").forEach(el => { if (!validateNum(el, true) && !first) first = el; });
  if (first){ S.step = first.closest("#s2") ? 2 : 1; $("#stage").dataset.step = S.step; steps(); first.focus(); toast("one number needs a fix"); return; }
  if (!S.g1){ S.step = 2; $("#stage").dataset.step = 2; steps(); $("#goalErr").hidden = false; $("#goals1 button").focus(); return; }
  openJar();
});

/* ---------- screen 5: jar falls, jam spreads ---------- */
let audioOn = false, actx = null;
function plop(freq){ if (!audioOn) return; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(freq, actx.currentTime); o.frequency.exponentialRampToValueAtTime(freq/3, actx.currentTime + .25); g.gain.setValueAtTime(.25, actx.currentTime); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + .3); o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + .32); } catch(e){} }
$("#soundBtn").addEventListener("click", e => { audioOn = !audioOn; e.target.setAttribute("aria-pressed", audioOn); e.target.textContent = "sound: " + (audioOn ? "on" : "off"); if (audioOn) plop(440); });
let jarTimers = [], jarDone = false, sy = null;
function openJar(){
  const st = $("#jarStage");
  jarDone = false; jarTimers.forEach(clearTimeout); jarTimers = [];
  st.className = "jarstage"; st.hidden = false; $("#swipeCue").classList.remove("on");
  document.body.style.overflow = "hidden";
  if (reduced()){
    st.classList.add("rm"); $("#spreadJam").textContent = "continue";
    $("#swipeCue").classList.add("on"); $("#spreadJam").focus();
  } else {
    $("#spreadJam").textContent = "spread the jam";
    void st.offsetWidth; st.classList.add("go");
    jarTimers.push(setTimeout(() => plop(220), 950), setTimeout(() => plop(160), 2050), setTimeout(() => { $("#swipeCue").classList.add("on"); $("#spreadJam").focus(); }, 2700));
    $("#skipAnim").focus();
  }
}
function spreadJam(){
  if (jarDone) return; jarDone = true;
  const st = $("#jarStage");
  if (reduced()) return finishJar();
  plop(120); st.classList.add("spread");
  jarTimers.push(setTimeout(finishJar, 850));
}
function finishJar(){
  jarDone = true; jarTimers.forEach(clearTimeout);
  $("#jarStage").hidden = true; document.body.style.overflow = "";
  buildStory(); show("storyScreen"); $("#reel").focus({preventScroll:true}); window.scrollTo({top:0});
}
$("#spreadJam").addEventListener("click", spreadJam);
$("#skipAnim").addEventListener("click", finishJar);
const jst = $("#jarStage");
jst.addEventListener("pointerdown", e => { sy = e.clientY; });
jst.addEventListener("pointerup", e => { if (sy != null && sy - e.clientY > 40 && $("#swipeCue").classList.contains("on")) spreadJam(); sy = null; });
jst.addEventListener("wheel", e => { if (e.deltaY > 20 && $("#swipeCue").classList.contains("on")) spreadJam(); }, {passive:true});
document.addEventListener("keydown", e => {
  if (jst.hidden) return;
  if (e.key === "Escape") finishJar();
  else if ((e.key === "ArrowUp" || e.key === "PageDown") && $("#swipeCue").classList.contains("on")){ e.preventDefault(); spreadJam(); }
});

/* ---------- screen 6: overview cards ---------- */
function confirmed(kind){ const it = (S.found || []).find(i => i.kind === kind && i.ok && i.text.trim()); return it ? it.text.trim() : ""; }
function storyLine(){
  const p = P(S.prof);
  const does = confirmed("does") || f("manualWhat").trim();
  const desc = f("desc").trim(), what = f("what").trim();
  if (desc) return desc;
  if (does) return does;
  if (what) return p.verb ? `${p.verb} ${what}.` : what;
  if (S.prof === "creator" && f("platform")) return `you create on ${f("platform")}.`;
  if (f("starting")) return "you’re just getting started, and that’s a great place to start.";
  return "every story starts somewhere. this is yours.";
}
function stats(forShare){
  const out = [];
  for (const q of qset()){
    if (q.t === "custom"){ for (const i of [1,2,3]){ const l = f("c"+i+"l").trim(), v = f("c"+i+"v").trim(); if (l && v) out.push({v, l, n:parseNum(v)}); } continue; }
    if (q.t !== "num" && q.t !== "money") continue;
    const n = parseNum(f(q.k));
    if (n == null || isNaN(n)) continue;
    if (q.t === "money" && !(forShare ? S.incMoney : S.incMoney)) continue;
    out.push({v: q.t === "money" ? money(n, f("currency")) : fmt(n), l:q.s, n, money: q.t === "money"});
  }
  return out.slice(0,3);
}
function proudLine(){ return f("proud").trim() || f("achieved").trim() || f("activities").trim() || ""; }
function goalTxt(g){ return g === "other" ? (f("goalOther").trim() || "my own goal") : GOALS[g] || ""; }
function move(){ return MOVE[S.g1] || MOVE.other; }
function cards(){
  const p = P(S.prof), name = f("name").trim(), st = stats(false), c = goalCalc();
  const aud = confirmed("audience") || f("manualWho").trim();
  const moneyHidden = c && c.money && !S.incMoney;
  const goalBlock = `<div class="goalbox"><div class="t">your goal</div><div class="big">${esc(goalTxt(S.g1))}</div>${S.g2 ? `<p>and: ${esc(goalTxt(S.g2))}</p>` : ""}${c && !moneyHidden ? `<p style="margin-top:8px"><b>${esc(c.from ? `from ${c.from} to ${c.targetTxt}` : c.targetTxt)}</b>${S.tf ? " " + esc(tfTxt()) : ""}</p>${c.abs ? `<p style="color:var(--pink);font-weight:700">${esc(c.abs)}${c.pct ? " · " + esc(c.pct) : ""} · your goal, not a forecast</p>` : ""}` : moneyHidden ? `<p style="margin-top:8px">target: private (turn it on below to show it)</p>` : S.tf ? `<p>${esc(tfTxt())}</p>` : ""}</div>`;
  return [
    `<article class="sc c1" aria-label="card 1 of 5"><div class="k">01 · this is your story.</div><h3>this is <em>your</em> story.</h3><div class="big">${esc(name || profLabel())}</div>${name ? `<p style="color:var(--pink);font-weight:600">${esc(profLabel())}</p>` : ""}<p style="font-size:21px">${esc(storyLine())}</p>${aud ? `<p>for ${esc(aud)}</p>` : ""}<div class="foot">made with jammie</div></article>`,
    `<article class="sc c2" aria-label="card 2 of 5"><div class="k">02 · where you’re starting.</div><h3>where you’re starting.</h3>${st.length ? st.map(s => `<div class="stat"><span class="v">${esc(s.v)}</span><span class="l">${esc(s.l)}</span></div>`).join("") + (st.some(s => s.n === 0) ? `<p class="foot" style="opacity:1">zero is a starting line, not a score.</p>` : "") : `<p style="font-size:22px">no numbers needed. you’re a ${esc(profLabel())}${proudLine() ? `, and you’ve already done this: <b>${esc(proudLine())}</b>` : f("starting") ? ", and you’re just getting started" : ""}.</p><p>every journey starts before the numbers do.</p>`}${st.length && proudLine() ? `<p>proud of: <b>${esc(proudLine())}</b></p>` : ""}<div class="foot">your numbers, as you entered them.</div></article>`,
    `<article class="sc c3" aria-label="card 3 of 5"><div class="k">03 · what’s next.</div><h3>what’s next.</h3>${goalBlock}<div class="f"><label for="whyEdit" style="font-weight:700">why it matters (edit me)</label><input class="why" id="whyEdit" maxlength="90" value="${esc(f("why"))}" placeholder="add a line about why this matters"></div><div class="foot">goals are yours. nobody can promise results, and we don’t.</div></article>`,
    `<article class="sc c4" aria-label="card 4 of 5"><div class="k">04 · your next small move.</div><h3>your next small move.</h3><p style="font-size:24px;font-weight:600">${esc(move())}</p>${S.chal && CHALNOTE[S.chal] ? `<p>you said: “${esc(CHAL[S.chal])}”. ${esc(CHALNOTE[S.chal])}</p>` : ""}<div class="foot">a suggested starting point, not a guaranteed growth plan.</div></article>`,
    `<article class="sc c5 stripes" aria-label="card 5 of 5"><div class="k">05 · ready to spread?</div><h3>ready to spread?</h3><div class="big" style="color:var(--pink)">${esc(name || profLabel())}</div>${st[0] ? `<p><b style="font-size:26px">${esc(st[0].v)}</b> ${esc(st[0].l)}</p>` : ""}<p><b>my goal:</b> ${esc(goalTxt(S.g1))}${c && !moneyHidden ? " · " + esc(c.targetTxt) : ""}${S.tf ? " " + esc(tfTxt()) : ""}</p><p style="font-style:italic">${esc(f("why").trim() || storyLine())}</p><button class="btn cream" type="button" data-jump="share" style="align-self:flex-start">save & share ↓</button><div class="foot">made with jammie</div></article>`
  ];
}
let cardIdx = 0, io = null;
function buildStory(){
  const cs = cards();
  $("#reel").innerHTML = cs.join("");
  $("#dots").innerHTML = cs.map((_,i) => `<button role="tab" aria-label="card ${i+1}" aria-current="${i === 0}" data-dot="${i}"></button>`).join("");
  cardIdx = 0;
  const reel = $("#reel");
  const upd = () => {
    const kids = [...reel.children], mid = reel.getBoundingClientRect().left + reel.clientWidth/2;
    let best = 0, bd = Infinity;
    kids.forEach((k,i) => { const r = k.getBoundingClientRect(), d = Math.abs(r.left + r.width/2 - mid); if (d < bd){ bd = d; best = i; } });
    cardIdx = best;
    $$("#dots button").forEach((b,i) => b.setAttribute("aria-current", i === cardIdx));
    $("#prevCard").disabled = cardIdx === 0;
    $("#nextCard").textContent = cardIdx === kids.length - 1 ? "save & share ↓" : "continue →";
  };
  reel.onscroll = () => { cancelAnimationFrame(reel._raf); reel._raf = requestAnimationFrame(upd); };
  io = {observe(){}, disconnect(){}};
  reel.scrollLeft = 0; upd();
  $("#prevCard").disabled = true;
  S.capEdited = false; renderShare(); track("overview_completed");
  if (CFG.PRIVACY_URL){ $("#privacy").hidden = false; $("#privacy").href = CFG.PRIVACY_URL; }
}
function goCard(i){
  const cs = $("#reel").children; if (!cs.length) return;
  if (i >= cs.length){ $("#share").scrollIntoView({behavior: reduced() ? "auto" : "smooth"}); return; }
  i = Math.max(0, i);
  cs[i].scrollIntoView({behavior: reduced() ? "auto" : "smooth", inline:"center", block:"nearest"});
}
$("#prevCard").addEventListener("click", () => goCard(cardIdx - 1));
$("#nextCard").addEventListener("click", () => goCard(cardIdx + 1));
$("#dots").addEventListener("click", e => { const b = e.target.closest("[data-dot]"); if (b) goCard(+b.dataset.dot); });
$("#reel").addEventListener("keydown", e => { if (e.target.closest("input")) return; if (e.key === "ArrowRight"){ e.preventDefault(); goCard(cardIdx + 1); } if (e.key === "ArrowLeft"){ e.preventDefault(); goCard(cardIdx - 1); } });
$("#reel").addEventListener("input", e => { if (e.target.id === "whyEdit"){ S.f.why = e.target.value; save(); clearTimeout(S._w); S._w = setTimeout(() => { const c5 = $("#reel").children[4]; if (c5){ const tmp = document.createElement("div"); tmp.innerHTML = cards()[4]; c5.replaceWith(tmp.firstElementChild); io.observe($("#reel").children[4]); } renderShare(); }, 300); } });
$("#storyScreen").addEventListener("click", e => { if (e.target.closest("[data-jump]")) $("#share").scrollIntoView({behavior: reduced() ? "auto" : "smooth"}); });
$("#editAns").addEventListener("click", () => { S.step = 1; renderStage(); show("stageScreen"); });

/* ---------- screen 7: share image (1080 x 1920) ---------- */
const cv = $("#cv"), ctx = cv.getContext("2d");
const FD = "'Sofia Sans Extra Condensed','Arial Narrow',sans-serif", FB = "'Hanken Grotesk',system-ui,sans-serif", FM = "'JetBrains Mono',ui-monospace,monospace";
const C = {red:"#d7192f",deep:"#8e111f",cream:"#fff4e2",choc:"#1e1412",pink:"#ffb3c4"};
function wrap(text, maxW, maxLines){
  const words = String(text).split(/\s+/).filter(Boolean), lines = []; let line = "";
  for (const w of words){ const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line){ lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line);
  if (lines.length > maxLines){ const k = lines.slice(0, maxLines); let l = k[maxLines-1]; while (ctx.measureText(l + "…").width > maxW && l.includes(" ")) l = l.slice(0, l.lastIndexOf(" ")); k[maxLines-1] = l + "…"; return k; }
  return lines;
}
function fit(text, weightFamily, size, min, maxW, maxLines){
  let s = size, lines;
  const widest = ls => Math.max(...ls.map(l => ctx.measureText(l).width));
  do { ctx.font = weightFamily.replace("#", s); lines = wrap(text, maxW, 99); s -= 6; } while ((lines.length > maxLines || widest(lines) > maxW) && s >= min);
  s += 6; ctx.font = weightFamily.replace("#", s); return {lines: wrap(text, maxW, maxLines), size: s};
}
function rr(x,y,w,h,r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }
function shareParts(){
  const name = f("name").trim(), st = stats(true), c = goalCalc();
  const moneyOk = !(c && c.money) || S.incMoney;
  return {title: name || profLabel(), sub: name ? profLabel() : "", metric: st[0] || null, goal: goalTxt(S.g1), target: c && moneyOk ? c : null, tf: tfTxt(), line: f("why").trim() || storyLine()};
}
function drawShare(jar){
  const W = 1080, H = 1920, m = 84, d = shareParts();
  ctx.fillStyle = C.red; ctx.fillRect(0,0,W,H);
  ctx.save(); ctx.fillStyle = "rgba(142,17,31,.24)"; for (let i = -6; i < 12; i++){ ctx.save(); ctx.translate(i*260, 0); ctx.transform(1,0,-.47,1,0,0); ctx.fillRect(0,0,130,H); ctx.restore(); } ctx.restore();
  ctx.fillStyle = C.cream; ctx.font = `500 30px ${FM}`; ctx.fillText("my story, spread.", m, 130);
  ctx.font = `700 30px ${FB}`; const cw = ctx.measureText("made with jammie").width + 48; rr(W-m-cw, 92, cw, 56, 28); ctx.fillStyle = C.choc; ctx.fill(); ctx.fillStyle = C.cream; ctx.fillText("made with jammie", W-m-cw+24, 131);
  let y = 300;
  const t = fit(d.title, `900 #px ${FD}`, 190, 96, W-2*m, 2); ctx.fillStyle = C.cream;
  t.lines.forEach((l,i) => ctx.fillText(l, m, y + i*t.size*.9)); y += (t.lines.length-1)*t.size*.9 + 30;
  if (d.sub){ ctx.font = `700 42px ${FB}`; ctx.fillStyle = C.pink; wrap(d.sub, W-2*m, 1).forEach(l => ctx.fillText(l, m, y + 46)); y += 70; }
  y += 40;
  ctx.font = `italic 500 42px ${FB}`; ctx.fillStyle = C.cream;
  const ll = wrap(d.line, W-2*m, 3); ll.forEach((l,i) => ctx.fillText(l, m, y + 44 + i*58)); y += ll.length*58 + 60;
  if (d.metric){
    ctx.font = `500 28px ${FM}`; ctx.fillStyle = C.pink; ctx.fillText("where i’m starting", m, y + 20); y += 40;
    const mv = fit(d.metric.v, `900 #px ${FD}`, 210, 100, W-2*m, 1); ctx.fillStyle = C.cream; ctx.fillText(mv.lines[0], m, y + mv.size*.82); y += mv.size*.82 + 16;
    ctx.font = `700 40px ${FB}`; ctx.fillText(d.metric.l, m, y + 40); y += 90;
  }
  // goal block
  const bx = m, bw = W-2*m, by = Math.max(y + 10, 1060); let inner = by + 76;
  ctx.font = `900 104px ${FD}`; const gl = wrap(d.goal, bw-96, 2);
  const tLine = d.target ? (d.target.from ? `from ${d.target.from} to ${d.target.targetTxt}` : d.target.targetTxt) + (d.tf ? " " + d.tf : "") : d.tf;
  ctx.font = `700 38px ${FB}`; const tLines = tLine ? wrap(tLine, bw-96, 2).length : 0;
  const bh = 76 + gl.length*96 + (tLine ? 60 + (tLines-1)*48 + 10 : 0) + (d.target && d.target.abs ? 56 : 0) + 50;
  ctx.save(); ctx.shadowColor = "rgba(60,0,10,.35)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; rr(bx, by, bw, bh, 40); ctx.fillStyle = C.cream; ctx.fill(); ctx.restore();
  ctx.font = `500 28px ${FM}`; ctx.fillStyle = C.red; ctx.fillText("my goal", bx+48, inner); inner += 20;
  ctx.font = `900 104px ${FD}`; ctx.fillStyle = C.choc; gl.forEach((l,i) => ctx.fillText(l, bx+48, inner + 88 + i*96)); inner += gl.length*96 + 8;
  if (tLine){ ctx.font = `700 38px ${FB}`; ctx.fillStyle = C.choc; const tl = wrap(tLine, bw-96, 2); tl.forEach((l,i) => ctx.fillText(l, bx+48, inner + 54 + i*48)); inner += 60 + (tl.length-1)*48; }
  if (d.target && d.target.abs){ ctx.font = `700 32px ${FB}`; ctx.fillStyle = C.red; ctx.fillText(wrap(`${d.target.abs}${d.target.pct ? " · " + d.target.pct : ""} · a goal, not a forecast`, bw-96, 1)[0], bx+48, inner + 44); }
  // jar + jam, only in the free space under the goal box
  const boxBottom = by + bh;
  if (jar){
    const ratio = (jar.naturalHeight / jar.naturalWidth) || 4/3;
    let jh = Math.min(280, H - 50 - (boxBottom + 24)), jw = jh / ratio;
    if (jh >= 130){
      const jx = W - m - jw, jy = H - 50 - jh;
      ctx.fillStyle = C.deep; ctx.beginPath(); ctx.ellipse(jx + jw*.4, jy + jh - 4, jw*.8, 26, 0, 0, Math.PI*2); ctx.fill();
      ctx.save(); ctx.translate(jx + jw/2, jy + jh/2); ctx.rotate(-.08); ctx.drawImage(jar, -jw/2, -jh/2, jw, jh); ctx.restore();
    }
  }
  ctx.fillStyle = C.cream; ctx.font = `700 40px ${FB}`; ctx.fillText("made with jammie", m, H - 150);
  ctx.font = `500 26px ${FM}`; ctx.fillStyle = "rgba(255,244,226,.8)";
  ctx.fillText(CFG.APP_URL ? "jam yours: " + CFG.APP_URL.replace(/^https?:\/\//,"") : "jam your 2027", m, H - 104);
  ctx.fillText("an experiment for jammie’s builder challenge", m, H - 66);
}
let shareBlob = null, shareFile = null;
async function renderShare(){
  const hasMoney = parseNum(f("revenue")) != null && !isNaN(parseNum(f("revenue"))) && qset().some(q => q.t === "money") || (f("unit") === "money" && parseNum(f("target")) != null);
  $("#moneyToggle").hidden = !hasMoney; $("#incMoney").checked = !!S.incMoney;
  try { await document.fonts.ready; } catch(e){}
  const jar = await jarForCanvas();
  shareBlob = null;
  drawShare(jar);
  try { $("#shareImg").src = cv.toDataURL("image/png"); }
  catch(e){ drawShare(null); $("#shareImg").src = cv.toDataURL("image/png"); }
  if (!S.capEdited) $("#caption").value = caption();
  shareFile = null;
  cv.toBlob(b => { if (b) shareFile = new File([b], fname(), {type:"image/png"}); }, "image/png");
  shareSetup();
}
function caption(){
  const d = shareParts();
  return [`my story, spread.`, ``, `where i am: ${d.sub ? d.title + ", " + d.sub : d.title}${d.metric ? " · " + d.metric.v + " " + d.metric.l : ""}`, `my goal: ${d.goal}${d.target ? " · " + d.target.targetTxt : ""}${d.tf ? " " + d.tf : ""}`, f("why").trim() ? `why: ${f("why").trim()}` : "", ``, `made with jammie${CFG.APP_URL ? " · jam yours: " + CFG.APP_URL : ""}`].filter((l,i,a) => l !== "" || (a[i-1] !== "" && i > 0)).join("\n").trim();
}
$("#caption").addEventListener("input", () => { S.capEdited = true; });
$("#incMoney").addEventListener("change", e => { S.incMoney = e.target.checked; save(); S.capEdited = false; const cs = cards(); [...$("#reel").children].forEach((c,i) => { const tmp = document.createElement("div"); tmp.innerHTML = cs[i]; const n = tmp.firstElementChild; c.replaceWith(n); io.observe(n); }); renderShare(); });
const getBlob = () => new Promise(res => cv.toBlob(b => res(b), "image/png"));
const fname = () => ((f("name").trim() || "my") + "-story").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") + ".png";
let dlCap = null;
try { window.claude && window.claude.use && window.claude.use("downloads").then(d => { dlCap = d; }).catch(() => {}); } catch(e){}
$("#dl").addEventListener("click", async () => {
  const b = await getBlob(); const msg = $("#shareMsg");
  if (!b){ msg.textContent = "couldn’t make the image. press and hold the preview to save it instead."; return; }
  if (dlCap){
    try { await dlCap.save({filename: fname(), data: b}); msg.textContent = "saved to your device."; track("result_downloaded"); }
    catch(e){ msg.textContent = "the download didn’t go through. you can press and hold (or right-click) the preview to save it."; }
    return;
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  track("result_downloaded");
  msg.textContent = "your download should start now. if it doesn’t, press and hold (or right-click) the preview to save it.";
});
function shareLink(){ return CFG.APP_URL || (/^https?:$/.test(location.protocol) && !/claude|usercontent/.test(location.host) ? location.origin + location.pathname : ""); }
let canFileShare = false;
function shareSetup(){
  try { canFileShare = !!(navigator.canShare && navigator.canShare({files:[new File([""], "a.png", {type:"image/png"})]})); } catch(e){ canFileShare = false; }
  const btn = $("#shareBtn"), inIG = /Instagram/i.test(navigator.userAgent);
  $("#igHint").innerHTML = inIG
    ? "you’re inside instagram’s browser, which can’t hand the image back to stories. tap <b>⋯</b> (top right) → <b>open in browser</b>, then tap this button again."
    : "pick instagram, whatsapp or facebook and we’ll take you there with your story.";
  if (canFileShare){ btn.textContent = "share somewhere else"; btn.hidden = false; }
  else if (shareLink()){ btn.textContent = "copy link"; btn.hidden = false; }
  else btn.hidden = true;
}
$("#shareBtn").addEventListener("click", async () => {
  const msg = $("#shareMsg");
  if (canFileShare){
    track("share_initiated");
    try { const file = shareFile || new File([await getBlob()], fname(), {type:"image/png"}); await navigator.share({files:[file], text: $("#caption").value}); msg.textContent = "shared."; track("share_completed"); }
    catch(e){ if (e && e.name !== "AbortError") msg.textContent = "sharing didn’t work here. download it instead, then post it from your gallery."; }
    return;
  }
  try { await navigator.clipboard.writeText(shareLink()); msg.textContent = "link copied."; } catch(e){ msg.textContent = "couldn’t copy. the link is: " + shareLink(); }
});
/* ---------- share picker: instagram, whatsapp, facebook ----------
   on phones that can share files, the image goes straight to the system share menu and we tell people
   which app to tap (browsers don't let a website hand a file to one named app).
   everywhere else each app gets its own route: instagram story camera, a whatsapp message, facebook's share page. */
const isPhone = () => /android|iphone|ipad|ipod/i.test(navigator.userAgent);
const APPN = {ig:"instagram", wa:"whatsapp", fb:"facebook"};
const PICKHINT = {ig:"tap <b>instagram</b>, then <b>story</b>.", wa:"tap <b>whatsapp</b>, then pick a chat or <b>my status</b>.", fb:"tap <b>facebook</b>, then choose <b>story</b> or <b>post</b>."};
function pickOpen(){ const d = $("#appPick"); d.hidden = false; d.querySelector("[data-app]").focus(); }
function pickClose(){ $("#appPick").hidden = true; $("#igStory").focus(); }
$("#igStory").addEventListener("click", pickOpen);
$("#pickClose").addEventListener("click", pickClose);
$("#appPick").addEventListener("click", e => { if (e.target.id === "appPick") pickClose(); const b = e.target.closest("[data-app]"); if (b) shareTo(b.dataset.app); });
$("#appPick").addEventListener("keydown", e => { if (e.key === "Escape") pickClose(); });
function goBtn(href, label){ return ` <a class="btn red golink" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`; }
async function saveImage(){
  const b = await getBlob(); if (!b) return false;
  try {
    if (dlCap) await dlCap.save({filename: fname(), data: b});
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
    track("result_downloaded"); return true;
  } catch(e){ return false; }
}
async function shareTo(app){
  const msg = $("#shareMsg"), cap = $("#caption").value, link = shareLink();
  track("share_initiated");
  if (canFileShare && shareFile){
    // call share straight from the tap (no awaits first) so iphones keep it allowed
    const data = app === "ig" ? {files:[shareFile]} : {files:[shareFile], text: cap}; // instagram drops the image if text comes with it
    const p = navigator.share(data);
    $("#appPick").hidden = true;
    msg.innerHTML = "your phone’s share menu is open. " + PICKHINT[app];
    try { await p; msg.innerHTML = `sent. if you picked ${APPN[app]}, you’re one tap from posting.`; track("share_completed"); }
    catch(e){ if (e && e.name === "AbortError"){ msg.textContent = ""; return; } await fallback(app, cap, link); }
    return;
  }
  $("#appPick").hidden = true;
  await fallback(app, cap, link);
}
async function fallback(app, cap, link){
  const msg = $("#shareMsg");
  const saved = await saveImage();
  const savedTxt = saved ? "we saved your story image." : "press and hold (or right-click) the preview to save your image first.";
  if (app === "ig"){
    msg.innerHTML = isPhone()
      ? `${savedTxt} now open instagram’s story camera, swipe up and pick it.${goBtn("instagram://story-camera","open instagram stories →")}`
      : `${savedTxt} instagram stories can only be posted from the phone app, so send it to your phone, then in instagram tap + → story and pick it.`;
    return;
  }
  if (app === "wa"){
    const text = cap + (link && !cap.includes(link) ? "\n" + link : "");
    msg.innerHTML = `${savedTxt} whatsapp opens with your caption ready. attach the image with the 📎 (or + ) button.${goBtn("https://wa.me/?text=" + encodeURIComponent(text), "open whatsapp →")}`;
    return;
  }
  if (app === "fb"){
    msg.innerHTML = link
      ? `${savedTxt} facebook’s share page opens with your link. to post the image itself, open the facebook app → create story → pick it.${goBtn("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(link), "open facebook →")}`
      : `${savedTxt} open the facebook app, tap create story (or what’s on your mind) and pick the image.${isPhone() ? goBtn("fb://", "open facebook →") : ""}`;
  }
}
$("#copyCap").addEventListener("click", async () => {
  const ta = $("#caption");
  try { await navigator.clipboard.writeText(ta.value); toast("caption copied"); }
  catch(e){ ta.focus(); ta.select(); $("#shareMsg").textContent = "your caption is selected. press ctrl+c (or cmd+c) to copy it."; }
});
function askConfirm(){ return new Promise(res => { const d = $("#confirm"); d.hidden = false; $("#confirmNo").focus(); const done = v => { d.hidden = true; $("#confirmYes").onclick = $("#confirmNo").onclick = null; res(v); }; $("#confirmYes").onclick = () => done(true); $("#confirmNo").onclick = () => done(false); d.onkeydown = e => { if (e.key === "Escape") done(false); }; }); }
async function reset(){ if (!(await askConfirm())) return; S = blank(); try { localStorage.removeItem(KEY); } catch(e){} $("#profSearch").value = ""; $("#nice").textContent = ""; $("#reviewOut").innerHTML = ""; show("welcome"); toast("answers cleared"); }
$("#again").addEventListener("click", reset); $("#clearAll").addEventListener("click", reset); $("#clearFoot").addEventListener("click", reset);

/* ---------- screen 8: jammie ---------- */
(function jammie(){
  $("#explore").href = CFG.JAMMIE_URL || "https://jammie.ai/";
  const u = (CFG.JAMMIE_WAITLIST_URL || "").trim();
  let ok = false; try { ok = new URL(u).protocol === "https:"; } catch(e){}
  const w = $("#waitlist");
  if (ok){
    const a = document.createElement("a"); a.className = w.className; a.id = "waitlist"; a.textContent = w.textContent; a.href = u; a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", () => track("waitlist_link_clicked")); w.replaceWith(a);
  } else {
    w.setAttribute("aria-disabled", "true"); w.addEventListener("click", () => { $("#soon").hidden = false; }); $("#soon").hidden = false;
  }
  let seen = false; new IntersectionObserver(es => { if (!seen && es.some(e => e.isIntersecting)){ seen = true; track("jammie_section_viewed"); } }, {threshold:.4}).observe($("#jammie"));
})();

/* ---------- boot ---------- */
loadJars(); track("landing_viewed");
addEventListener("resize", () => { clearTimeout(S._r); S._r = setTimeout(steps, 150); });
window.__spread = {state: () => S, goalCalc, stats, shareParts, caption}; // for tests
}
