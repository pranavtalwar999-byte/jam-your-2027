# jam your 2026 · made with jammie

If your 2026 was a sandwich… Type your brand, page or name. It appears on a 3D jam jar. Then answer 6 quick taps about your year. You get two **bet cards** to post:

1. **How weird was your 2026?** Your year's moods (happy, chill, oops, crazy, sad) become a real sandwich combo. It ranges from strawberries & whipped cream (a great year) to pickle & chocolate or tuna & banana (a weird one). The card shows the sandwich, a weird-o-meter and your mood mix.
2. **If you were a meme.** One of 2026's trending memes, picked to match your mood. It's redrawn in our own style with your name on it. The pool mixes Google India's top memes of 2026 (67, Nihilist Penguin, Ravi Kishan's "money follows"/"jaldi the late", the iPhone-for-a-kidney joke, "Krrish ka gana sunega?") with global ones ("kinda chic", -maxxing, Punch the monkey, the clapping cat, saxophones getting louder…).

Built by our team (The Next Bet, Tumkur) for Jammie's builder challenge. Not an official Jammie product. Meme formats are referenced and redrawn; no original photos or film stills are used.
Live: https://jam-your-2027.vercel.app

## How it hits the 4 checks
- **Playable:** you land on the game itself. Type a name, tap 6 times, get the cards in about 10–15 s. No login.
- **Spreads:** both cards are 1080×1350 images, and each share carries a `?c=` challenge link. Opening it shows "kaapi club's 2026 was a pickle & chocolate and the 67 meme. what was yours?" right on the name box.
- **Reason to share:** a funny, personal result (your year as a sandwich and a trending meme with your brand's name on it). One "share both cards" button; the other options sit in "more ways".
- **Right people:** the questions are written for brands, creators and influencers. Post it on LinkedIn and Instagram, tagging other founders and creators and Jammie.
- **To Jammie:** right under the cards: "that was 6 taps about your year. jammie reads your whole brand, every morning." Then the waitlist link (with utm tags).

## Counting (every step)
`api/t.js` counts anonymous events in Upstash Redis:
- land, type, start, result (by sandwich and meme), share (by channel), waitlist
- the same events split out for players who came from a friend's share

`stats.html` shows the funnel. The keys live in Vercel env vars, never in this repo.

## Built with
- [three.js](https://github.com/mrdoob/three.js) for the 3D jar
- [GSAP + SplitText](https://github.com/greensock/GSAP) for motion
- Canvas for the cards and meme art
- Fonts, all open licence (SIL OFL) and self-hosted:
  - Big Shoulders Display (Chicago Design)
  - Schibsted Grotesk (Schibsted)
  - Cascadia Mono (Microsoft)
  - Anton (for the meme captions)
