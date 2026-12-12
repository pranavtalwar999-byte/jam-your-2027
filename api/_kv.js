// Tiny Upstash Redis REST client (no dependencies). Keys come from Vercel env vars, never the repo.
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
export const ready = () => !!(URL_ && TOKEN);
export async function pipeline(cmds) {
  const r = await fetch(URL_.replace(/\/$/, "") + "/pipeline", {
    method: "POST", headers: { Authorization: "Bearer " + TOKEN, "content-type": "application/json" }, body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error("kv " + r.status);
  return r.json();
}
