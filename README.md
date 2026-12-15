# alternoon.com

Static site, deployed on Vercel (team alternoon). Moved off Webflow on 15 Dec 2026.

- `index.html` is `/`, `es.html` is `/es`, `aeo.html` is `/aeo` (clean URLs set in `vercel.json`).
- `assets/` holds the CSS, JS, fonts and images that used to live on Webflow's CDN.
- `vercel.json` holds the redirects for retired Webflow pages, security headers and asset caching.
- The AEO audit form opens a pre-filled email to info@alternoon.com. Swap it for a real form handler when one is chosen.
- `assets/js/webflow.*.js` and jQuery are the Webflow runtime, kept so the pages behave exactly as before.
