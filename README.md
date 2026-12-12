# jam your 2027 · made with jammie

What flavour is your brand in 2027? Type your brand's name and watch it go on a 3D jam jar. Answer 5 quick taps about your brand: what you sell, where sales come from, your 2026, your 2027 dream, and what eats your week. Then get your brand's 2027 jar label with:
- its brand type
- "brand facts"
- a forecast
- a first ad line

Share the label, and the challenge link drops friends straight into the game.

Built by our team (The Next Bet, Tumkur) for Jammie's builder challenge. Not an official Jammie product.
Live: https://jam-your-2027.vercel.app

## How it hits the 4 checks
- **Playable:** you land on the game itself, a name box with one button, then 5 taps. You get a result in about 10–15 s. No login.
- **Spreads:** every result has a 1080×1350 label image and a `?c=` challenge link. Opening the link shows "kaapi club got 'the reel machine'. what does your brand get?" right where you type, not on a home page.
- **Reason to share:** founders get to show off their own brand. The label gives a flattering brand type and a ready-to-use ad line. There's one share button; the other options sit in "more ways".
- **Right people:** every question is about running a D2C brand, Jammie's market. Post it on LinkedIn (tag founders and Jammie) and in D2C/creator Instagram circles.
- **To Jammie:** the label shows "jammie's first ad draft for you", and the weakest brand fact says "jammie can help". After that comes "jammie writes drafts like it, every morning", then the waitlist link (with utm tags).

## Counting (every step)
`api/t.js` counts anonymous events in Upstash Redis:
- land, type, start, result (by brand type), share (by channel), waitlist
- the same events split out for players who came from a friend's share

`stats.html` shows the funnel. The keys live in Vercel env vars (`UPSTASH_REDIS_REST_URL/TOKEN` or `KV_REST_API_URL/TOKEN`), never in this repo.

## Built with
- [three.js](https://github.com/mrdoob/three.js) for the 3D jar: live label, dropping ingredients, filling jam, opening lid (`vendor/jar3d.min.js`, bundled with esbuild)
- [GSAP + SplitText](https://github.com/greensock/GSAP) for motion
- Fonts, all open licence (SIL OFL) and self-hosted:
  - Big Shoulders Display (Chicago Design / Patric King)
  - Schibsted Grotesk (Schibsted)
  - Cascadia Mono (Microsoft)
- Plain HTML/CSS/JS, no framework

Edit `config.js` to change the app URL or the waitlist link.
