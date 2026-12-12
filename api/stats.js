// Read-only funnel numbers for the team (counts only).
import { ready, pipeline } from "./_kv.js";
const NAMES = ["land", "type", "start", "result", "share_tap", "share_more", "share_done", "what_jammie", "waitlist", "replay",
  "land:share", "start:share", "result:share", "share_done:share", "waitlist:share",
  "share_done:native", "share_done:ig", "share_done:li", "share_done:wa", "share_done:copy",
  "meme:nihilist", "meme:punch", "meme:canon", "meme:kidney", "meme:money", "meme:maxxing", "meme:twenty", "meme:sixseven", "meme:krrish", "meme:shield", "meme:kindachic", "meme:new2016", "meme:jaldi", "meme:sax", "meme:clapcat"];
export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  if (!ready()) return res.status(200).json({ connected: false });
  try {
    const out = await pipeline(NAMES.map(n => ["GET", "sts:" + n]));
    const c = {}; NAMES.forEach((n, i) => { c[n] = Number(out[i] && out[i].result) || 0; });
    res.status(200).json({ connected: true, at: new Date().toISOString(), counts: c });
  } catch (e) { res.status(200).json({ connected: true, error: "read failed" }); }
}
