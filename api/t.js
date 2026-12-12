// Counts each step of the funnel: anonymous counters only (no names, no IPs, no answers stored).
import { ready, pipeline } from "./_kv.js";
const EVENTS = new Set(["land", "start", "result", "share_tap", "share_more", "share_done", "what_jammie", "waitlist", "replay"]);
const VIA = new Set(["native", "ig", "li", "wa", "copy"]);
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
  if (e === "result" && Number.isInteger(b.s) && b.s >= 0 && b.s <= 5) keys.push("sts:score:" + b.s);
  if (!ready()) return res.status(204).end();
  try { await pipeline(keys.map(k => ["INCR", k])); } catch (_) {}
  return res.status(204).end();
}
