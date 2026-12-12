# jam your 2026 · made with jammie

Who's unwrapping 2026? Pick your group: business owner, creator/influencer, or agency/freelancer/marketing team. Type your name if you like; it goes on a 3D jam jar. Then answer 5 quick taps about your year. Each answer is a scoop of jam: a wooden spoon brings a dollop and tips it into the jar, and the jam rises. Out come two **bet cards**, printed like jar labels:

1. **How weird was your 2026?** Your year's moods (happy, chill, oops, crazy, sad) become a real sandwich combo. It ranges from strawberries & whipped cream (a great year) to pickle & chocolate or tuna & banana (a weird one). The card shows the sandwich, a weird-o-meter and your mood mix.
2. **If you were a meme.** One of 2026's trending memes, picked to match your mood. It's redrawn in our own style with your name on it. The pool mixes Google India's top memes of 2026 (67, Nihilist Penguin, Ravi Kishan's "money follows"/"jaldi the late", the iPhone-for-a-kidney joke, "Krrish ka gana sunega?") with global ones ("kinda chic", -maxxing, Punch the monkey, the clapping cat, saxophones getting louder…).

Built by our team (The Next Bet, Tumkur) for Jammie's builder challenge. Not an official Jammie product. Meme formats are referenced and redrawn; no original photos or film stills are used.
Live: https://jam-your-2027.vercel.app

## How it hits the 4 checks
- **Playable:** you land on the game itself. Pick a group, tap 5 times, get the cards in about 10–15 s. No login.
- **Spreads:** both cards are 1080×1350 images, and each share carries a `?c=` challenge link. Opening it shows "kaapi club's 2026 was a pickle & chocolate and the 67 meme. what was yours?" right on the name box.
- **Reason to share:** a funny, personal result (your year as a sandwich and a trending meme with your brand's name on it). One "share both cards" button; the other options sit in "more ways".
- **Right people:** the three groups are Jammie's customers: business owners (D2C/e-commerce), creators and influencers, and agencies or marketing teams. Each gets its own 5 questions. Post it on LinkedIn and Instagram, tagging other founders and creators and Jammie.
- **To Jammie:** next to the cards: a jammie tip based on what you said you would fix next year, then "jammie reads your brand, every morning" and the waitlist link (with utm tags).

## Counting (every step)
`api/t.js` counts anonymous events in Upstash Redis:
- land, type, start, result (by sandwich and meme), share (by channel), waitlist
- the same events split out for players who came from a friend's share

`stats.html` shows the funnel. The keys live in Vercel env vars, never in this repo.

## Built with
- [three.js](https://github.com/mrdoob/three.js) for the 3D jar (toon-shaded, outlined)
- [GSAP + SplitText](https://github.com/greensock/GSAP) for motion
- Canvas for the cards and meme art
- Fonts, all open licence (SIL OFL), from Google Fonts via [fontsource](https://github.com/fontsource/fontsource), self-hosted:
  - Fraunces (Undercase Type) for headings
  - Atkinson Hyperlegible (Braille Institute) for text
  - Cascadia Mono (Microsoft) for small labels
  - Anton for the meme captions
- [rough-notation](https://github.com/rough-stuff/rough-notation) for the hand-drawn circles and underlines
- [modern-normalize](https://github.com/sindresorhus/modern-normalize) as the CSS baseline, so every browser starts from the same place
- [Open Props](https://github.com/argyleink/open-props) easing curves for every transition
- [Lucide](https://github.com/lucide-icons/lucide) icons, one family across the buttons, the share sheet and the meme art (no emoji, so cards look the same on every phone)
- [Simple Icons](https://github.com/simple-icons/simple-icons) for the Instagram and WhatsApp marks in the share sheet
- [focus-trap](https://github.com/focus-trap/focus-trap) + [tabbable](https://github.com/focus-trap/tabbable) so the dialogs work by keyboard: focus stays inside, Esc closes, focus comes back

## Design notes (why it doesn't look machine-made)
- **One design system:** colour, type, spacing, radius and shadow tokens in one stylesheet. Fluid type scale (utopia.fyi method), so headings resize smoothly from phone to desktop.
- **Print, not plastic:** soft layered paper shadows and a light paper grain instead of hard black offsets, glows or gradients. The result cards are printed like jar labels, with a nutrition-label "year facts" box.
- **Real type rules:** sentence case, curly quotes and apostrophes, balanced headlines, no orphans, tabular numbers for percentages and counters, proper nouns spelled properly (Ravi Kishan, Google India, iPhone, Shopify).
- **Calm motion:** short ease-out fades and rises; no bouncing, shaking or spinning. All motion switches off for people who ask their phone for reduced motion.
- **Hand-made art:** the sandwiches, the jar character and the meme scenes are drawn in code by us; the 3D jar lid label is sized to the lid's real proportions so the type is never stretched.
- **Honest copy:** no invented numbers. The card shows the date it was made, not a fake serial number; percentages come from your own answers.
- **Small product details:** a share bar that stays at the bottom of the phone screen until the main share button is in view, a link-copy fallback for older browsers, an app manifest and home-screen icon, keyboard focus rings, 44 px+ tap targets.