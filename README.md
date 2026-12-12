# jam your 2027 · made with jammie

An experiment made for Jammie's builder challenge (not an official Jammie product).

## The user journey
1. **Welcome**: "your journey deserves to spread." → let's get spreading.
2. **What do you do?** Search or pick one of 15 professions (or "other" with your own name for it).
3. **One input stage, two sections** (two steps on phones, two columns on desktop):
   - **your 2026, so far.** Name or brand, one work link (label changes by profession) with an optional **review my link ✦**, up to four profession-specific questions (more behind "more questions"), and a line about your work. Every number accepts 0, has "i don't know", and can be skipped.
   - **what do you want to spread next?** One main goal (required) and an optional second goal, then an optional target number, unit, timeframe, why it matters and biggest challenge. When the current number and the target use the same unit, it shows "your goal: from 7,200 to 10,000 views (+2,800, +38.9%)". There's no percentage when the current number is 0, and no comparison when the units don't match.
4. **The jar falls, tips and the jam spreads.** Swipe up, scroll, press the up arrow or tap "spread the jam". Skip is always there. With reduced motion turned on, it's just a fade and a continue button. Sound is off unless the user turns it on.
5. **Five story cards**: this is your story → where you're starting → what's next → your next small move → ready to spread? Move through them by swiping, with the buttons, the dots or the arrow keys. "edit my answers" goes back with everything kept.
6. **Take it with you**: a 1080 × 1920 PNG that matches the preview, an editable caption, native share where the phone supports it (otherwise "copy link"), and "make another" (asks first). Revenue stays out of the image and caption unless the user ticks the toggle.
7. **Jammie section**: what Jammie does in two lines, plus "join jammie's waitlist →" and "explore jammie".

## Replace the jar image
1. Save the real Jammie jar photo as **`assets/jammie-jar.png`**. A transparent PNG about 600 × 800 px works best, but any proportions are fine (it's never stretched).
2. That's it. Every jar on the site and in the downloaded image uses it automatically. If the file is missing, the placeholder `assets/jammie-jar.svg` is shown instead.
3. To use another filename or format, change `JAR_SRC` in `config.js`.

## Set the official waitlist URL
Open **`config.js`** and set:
```js
JAMMIE_WAITLIST_URL: "https://the-verified-waitlist-link"
```
Until it's set, the button shows "waitlist link coming soon." It never fakes a signup and never collects emails.

## Turn on "review my link" (optional)
The site works fully without it. With it off, the user sees "we couldn't read that link…" and two short manual questions.
1. Deploy this folder to **Vercel**. `api/review-link.js` becomes `/api/review-link` automatically.
2. In Vercel → Settings → Environment Variables, add `ANTHROPIC_API_KEY`. `REVIEW_MODEL` is optional and defaults to `claude-haiku-5-5`.
3. What it does: after the user taps the button and agrees, the server fetches only that public page and checks it's https, isn't an internal or private address, follows at most 3 redirects, respects robots.txt, has an 8-second limit and a 600 KB limit. It sends the page's visible text to the AI, and the user sees editable suggestions under "here's what we found — is this right?". Nothing from the link goes into the story unless the user ticks it. Instagram and LinkedIn usually block automated reading, so those links get the honest fallback. Nothing is stored or logged.
4. Before going public, add a real privacy page and set `PRIVACY_URL` in `config.js`.

## Analytics (optional)
If you add Plausible, Umami or Google Analytics to `index.html`, these events are sent: landing_viewed, experience_started, profession_selected, goal_selected, overview_completed, result_downloaded, share_initiated, share_completed, jammie_section_viewed, waitlist_link_clicked. No names, numbers, links or typed text are ever sent. A waitlist click is just a click, not a signup.

## Files
- `index.html`: layout and styles
- `app.js`: all the logic (plain JavaScript, no build step)
- `config.js`: the settings above
- `assets/`: jar images
- `api/review-link.js`: the optional link-review server function

## Deploy
Vercel: import the folder (no framework, no build command). Netlify or GitHub Pages also work for everything except "review my link".
