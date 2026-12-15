# alternoon.com

Static site, deployed on Vercel (team alternoon). Moved off Webflow on 15 Dec 2026.

- `index.html` is `/`, `es.html` is `/es`, `aeo.html` is `/aeo` (clean URLs set in `vercel.json`).
- `assets/` holds the CSS, JS, fonts and images that used to live on Webflow's CDN.
- `vercel.json` holds the redirects for retired Webflow pages, security headers and asset caching.
- The AEO audit form posts to `api/lead.js`, which emails info@alternoon.com through Resend (reply-to is the lead). It needs `RESEND_API_KEY` in the Vercel project. If the call fails, the form opens a pre-filled email instead.
- `assets/js/webflow.*.js` and jQuery are the Webflow runtime, kept so the pages behave exactly as before.
