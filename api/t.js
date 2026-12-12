// Counts each step of the jam your 2026 funnel: anonymous counters only (no names, no IPs, no answers stored).
import { ready, pipeline } from "./_kv.js";
const EVENTS = new Set(["land", "type", "start", "result", "share_tap", "share_more", "share_done", "what_jammie", "waitlist", "replay"]);
const SANDWICHES = /^[a-z+]{3,14}$/, MEMES = new Set(["nihilist", "punch", "canon", "kidney", "money", "maxxing", "twenty", "sixseven", "krrish", "shield", "kindachic", "new2016", "jaldi", "sax", "clapcat"]);
const VIA = new Set(["native", "ig", "li", "wa", "copy", "dl"]);
export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") return res.status(405).end();
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (_) { b = {}; } }
  if (!b || typeof b !== "object") b = {};
  const e = String(b.e || "");
  if (!EVENTS.has(e)) return res.status(204).end();
  const fromShare = b.src === "share";
  const keys = ["sts:" + e];
  if (fromShare) keys.push("sts:" + e + ":share");
  if (e === "share_done" && VIA.has(b.via)) keys.push("sts:share_done:" + b.via);
  if (e === "result" && typeof b.s === "string" && SANDWICHES.test(b.s)) keys.push("sts:sandwich:" + b.s);
  if (e === "result" && MEMES.has(b.m)) keys.push("sts:meme:" + b.m);
  if (!ready()) return res.status(204).end();
  try { await pipeline(keys.map(k => ["INCR", k])); } catch (_) {}
  return res.status(204).end();
}
