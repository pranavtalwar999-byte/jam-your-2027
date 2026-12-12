# stop the scroll · made with jammie

Two ads, one stops the scroll. Pick it, 5 rounds, about 20 seconds, no sign-up.
You get a title you can flex ("scroll sniper.", "hook hunter."…), a share card, and a challenge link that drops your friend straight into the game against your score.

Built by team (The Next Bet, Tumkur) for Jammie's builder challenge. Not an official Jammie product.
Live: https://jam-your-2027.vercel.app

## How it hits the 4 checks
- **Playable:** opens straight into one button. 5 rounds × 4 s max, result in under 30 s. No login.
- **Spreads:** every result has a 1080×1350 share card + a `?c=` challenge link. Opening it lands on "beat riya." and one tap starts the game, not a home page.
- **Reason to share:** the result is a skill title + score + time, and a direct challenge to friends. One share button.
- **Right people:** the game is about judging D2C ad hooks, so it is made for D2C founders, marketers and creators, Jammie's buyers. Post on LinkedIn (tag Jammie) and marketing/creator Instagram.
- **To Jammie:** the result screen says "you just judged 5 ads. jammie writes them." → waitlist link with utm tags.

## Counting (every step)
`api/t.js` counts anonymous events (land, start, result, share, waitlist; split by players who came from a friend's share) in Upstash Redis. `stats.html` shows the funnel. Keys live in Vercel env vars (`UPSTASH_REDIS_REST_URL/TOKEN` or `KV_REST_API_URL/TOKEN`), never in this repo.

## Built with
- [three.js](https://github.com/mrdoob/three.js) for the 3D jar (`vendor/jar3d.min.js`, bundled with esbuild)
- [GSAP + SplitText](https://github.com/greensock/GSAP) for motion
- Fonts: Sofia Sans Extra Condensed, Hanken Grotesk, JetBrains Mono (open-source, SIL OFL), self-hosted
- Plain HTML/CSS/JS, no framework, no build step for the page

Edit `config.js` to change the app URL or the waitlist link.
