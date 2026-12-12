// POST /api/review-link  { "url": "https://..." }
// Vercel serverless function (Node 18+), no dependencies.
// Reads ONLY the public page at the link the user typed, then (if ANTHROPIC_API_KEY is set)
// asks the model for editable suggestions. Nothing is stored or logged.
//
// Safety: https only, no credentials, port 443, DNS answers checked against private/internal
// ranges at connect time (stops DNS-rebinding), manual redirects (max 3, each re-checked),
// robots.txt respected, 8 s timeouts, 600 KB cap, HTML only.

const https = require("https");
const dns = require("dns");
const net = require("net");

const UA = "jam-your-2027-link-review/1.0 (+one-off user-requested preview)";
const MAX_BYTES = 600 * 1024;
const TIMEOUT_MS = 8000;
const hits = new Map(); // best-effort per-instance rate limit

function privateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
      (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19));
  }
  if (net.isIPv6(ip)) {
    const x = ip.toLowerCase();
    if (x === "::" || x === "::1") return true;
    const m = x.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (m) return privateIp(m[1]);
    return /^(fc|fd|fe8|fe9|fea|feb|ff)/.test(x) || x.startsWith("64:ff9b") || x.startsWith("2001:db8");
  }
  return true;
}

function checkUrl(raw) {
  let u;
  try { u = new URL(String(raw || "").trim()); } catch { return null; }
  if (u.protocol !== "https:" || u.username || u.password) return null;
  if (u.port && u.port !== "443") return null;
  const h = u.hostname.toLowerCase();
  if (!h.includes(".") || h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal")) return null;
  if (net.isIP(h.replace(/^\[|\]$/g, "")) && privateIp(h.replace(/^\[|\]$/g, ""))) return null;
  return u;
}

// lookup that refuses private addresses, used for the actual connection
function safeLookup(hostname, options, cb) {
  dns.lookup(hostname, { all: true }, (err, addrs) => {
    if (err) return cb(err);
    const ok = addrs.filter(a => !privateIp(a.address));
    if (!ok.length || ok.length !== addrs.length) return cb(new Error("blocked address"));
    if (options && options.all) return cb(null, ok);
    cb(null, ok[0].address, ok[0].family);
  });
}

function get(u, maxBytes) {
  return new Promise((resolve, reject) => {
    const req = https.request(u, {
      method: "GET", lookup: safeLookup, timeout: TIMEOUT_MS,
      headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,text/plain;q=0.5", "accept-encoding": "identity" }
    }, res => {
      const chunks = []; let size = 0;
      res.on("data", c => { size += c.length; if (size > maxBytes) { req.destroy(); resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString("utf8"), truncated: true }); } else chunks.push(c); });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString("utf8") }));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    req.end();
  });
}

async function robotsAllows(u) {
  try {
    const r = await get(new URL("/robots.txt", u.origin), 64 * 1024);
    if (r.status >= 400) return true;
    let applies = false, rules = [];
    for (const line of r.body.split(/\r?\n/)) {
      const [k, ...rest] = line.split(":"); const key = (k || "").trim().toLowerCase(), val = rest.join(":").trim();
      if (key === "user-agent") applies = val === "*" || UA.toLowerCase().startsWith(val.toLowerCase());
      else if (applies && key === "disallow" && val) rules.push(val);
      else if (applies && key === "allow" && val) rules.push("!" + val);
    }
    const path = u.pathname + u.search;
    let best = null;
    for (const r of rules) { const allow = r.startsWith("!"), p = allow ? r.slice(1) : r; if (path.startsWith(p.replace(/\*.*$/, "")) && (!best || p.length > best.p.length)) best = { p, allow }; }
    return !best || best.allow;
  } catch { return true; }
}

async function fetchPage(start) {
  let u = start;
  for (let i = 0; i < 4; i++) {
    if (!(await robotsAllows(u))) return { blocked: true };
    const r = await get(u, MAX_BYTES);
    if ([301, 302, 303, 307, 308].includes(r.status) && r.headers.location) {
      const next = checkUrl(new URL(r.headers.location, u).href);
      if (!next) return { failed: true };
      u = next; continue;
    }
    if (r.status !== 200) return { failed: true };
    const ct = String(r.headers["content-type"] || "");
    if (!/text\/html|application\/xhtml/.test(ct)) return { failed: true };
    return { html: r.body, url: u.href };
  }
  return { failed: true };
}

const decode = s => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
function extract(html) {
  const meta = n => { const m = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${n}["'][^>]*content=["']([^"']*)`, "i")) || html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${n}["']`, "i")); return m ? decode(m[1]).trim() : ""; };
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ""])[1]).trim();
  const heads = [...html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map(m => decode(m[1].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, 12);
  const text = decode(html.replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim().slice(0, 5000);
  return { title: title.slice(0, 200), description: (meta("description") || meta("og:description")).slice(0, 400), ogTitle: meta("og:title").slice(0, 200), headings: heads, text };
}

const NUMBERY = /\d[\d,.]*\s*(k|m|lakh|crore|followers|subscribers|customers|clients|orders|sales|revenue|views|visitors|users|downloads|₹|\$|%)/i;
async function suggest(page) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  const prompt = `You help a person describe their own work. Below is the PUBLIC text of a web page they linked to. Using ONLY this text, return JSON with:
"does": one short lowercase phrase starting with "you" describing what the person or business appears to do (or "" if unclear),
"audience": who the work appears to serve, short lowercase phrase (or "" if not visible),
"add": up to 2 short lowercase details they might want to add themselves for a better overview (things missing from the page, phrased as suggestions, no numbers),
"question": one simple follow-up question if something important is unclear (or ""),
"confident": true only if the page clearly shows what they do.
Never state or guess followers, traffic, customers, revenue, rankings, reviews, performance or achievements. Never claim access to analytics. Return JSON only.

PAGE TITLE: ${page.title}
OG TITLE: ${page.ogTitle}
DESCRIPTION: ${page.description}
HEADINGS: ${page.headings.join(" | ")}
TEXT: ${page.text.slice(0, 3500)}`;
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: process.env.REVIEW_MODEL || "claude-haiku-5-5", max_tokens: 400, messages: [{ role: "user", content: prompt }] }),
    signal: AbortSignal.timeout(12000)
  });
  if (!r.ok) return null;
  const j = await r.json();
  const txt = (j.content || []).map(c => c.text || "").join("");
  const m = txt.match(/\{[\s\S]*\}/); if (!m) return null;
  let o; try { o = JSON.parse(m[0]); } catch { return null; }
  const clean = s => { s = String(s || "").replace(/\s+/g, " ").trim().slice(0, 120); return NUMBERY.test(s) ? "" : s; };
  return { does: clean(o.does), audience: clean(o.audience), add: (Array.isArray(o.add) ? o.add : []).map(clean).filter(Boolean).slice(0, 2), question: clean(o.question), confident: o.confident === true };
}

module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  res.setHeader("content-type", "application/json");
  if (req.method !== "POST") { res.statusCode = 405; return res.end(JSON.stringify({ status: "failed" })); }
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0] || "x";
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 60000); list.push(now); hits.set(ip, list);
  if (list.length > 6) { res.statusCode = 429; return res.end(JSON.stringify({ status: "failed" })); }
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const u = checkUrl(body && body.url);
  if (!u) return res.end(JSON.stringify({ status: "failed", reason: "invalid_url" }));
  if (!process.env.ANTHROPIC_API_KEY) return res.end(JSON.stringify({ status: "failed", reason: "no_ai" }));
  try {
    const p = await fetchPage(u);
    if (!p.html) return res.end(JSON.stringify({ status: "failed", reason: p.blocked ? "blocked" : "unreadable" }));
    const page = extract(p.html);
    if (!page.title && !page.description && page.text.length < 40) return res.end(JSON.stringify({ status: "failed", reason: "empty" }));
    const s = await suggest(page);
    if (!s) return res.end(JSON.stringify({ status: "failed", reason: "ai_unavailable" }));
    if (!s.confident || (!s.does && !s.audience)) return res.end(JSON.stringify({ status: "unclear", question: s.question || "what do you do?" }));
    return res.end(JSON.stringify({ status: "ok", findings: { does: s.does, audience: s.audience, add: s.add, question: s.question } }));
  } catch {
    return res.end(JSON.stringify({ status: "failed", reason: "error" }));
  }
};

module.exports._test = { checkUrl, privateIp, extract };
