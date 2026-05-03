# Spirit Points Bridge

A no-dependency static MVP landing page for **Spirit Points Bridge**, a compliance-first route-planning concept that helps travelers use their own Spirit Airlines points as part of cheaper complete trips.

The site uses plain HTML, CSS, and JavaScript. It does not include a backend, package manager, build step, or third-party dependencies.

## What is included

- Responsive premium startup-style landing page
- Compliance-safe trust messaging:
  - No point brokering
  - No password sharing
  - Traveler controls booking
- Sections for hero, example bridge itinerary, business model, how it works, route request form, pricing, final CTA, and disclaimer
- Client-side route request estimator that suggests:
  - Recommended tier: Starter $9, Bridge Plan $29, or Concierge $79
  - Points per traveler
  - Suggested bridge pattern
  - Mailto link for a manual quote request

## Run locally

Open `index.html` directly in a browser, or run a simple local server:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Deploy

Because the project is static and all assets live at the repository root, it can be deployed directly to:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

Use the repository root as the publish directory. No build command is required.

## Compliance note

Spirit Points Bridge is an independent concept and is not affiliated with Spirit Airlines. The product is positioned as planning help only. It does not sell, transfer, broker, pool, or convert points, and travelers remain responsible for booking directly through their own airline, hotel, and travel-provider accounts.
