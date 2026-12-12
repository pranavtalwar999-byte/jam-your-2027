/* jam your 2027: settings. Edit these, no other code changes needed. */
window.SPREAD_CONFIG = {
  // Jammie's official waitlist URL. Leave "" until the team has the verified link:
  // the button then shows "waitlist link coming soon." instead of a fake signup.
  JAMMIE_WAITLIST_URL: "",

  // Jammie's public site, used by "explore jammie".
  JAMMIE_URL: "https://jammie.ai/",

  // The jar image. Drop the real photo in as assets/jammie-jar.png and it is used automatically.
  // If that file is missing, the placeholder below is shown instead.
  JAR_SRC: "assets/jammie-jar.png",
  JAR_FALLBACK_SRC: "assets/jammie-jar.svg",

  // Server endpoint for "review my link". Leave as is when deploying on Vercel with api/review-link.js.
  // Set to "" to turn the feature off (users then get the manual questions).
  REVIEW_ENDPOINT: "/api/review-link",

  // Name of the AI provider that reads the link's public page (shown to users before sending).
  REVIEW_PROVIDER_NAME: "Anthropic (Claude)",

  // Your privacy page, once a real one exists. Leave "" to hide the link.
  PRIVACY_URL: "",

  // Public address of this app, printed small on the shared image and in the caption. "" = leave it off.
  APP_URL: "https://jam-your-2027.vercel.app"
};
