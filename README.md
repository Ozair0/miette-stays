# Miette — Private villa stays

[Plan a family getaway](https://miette-stays.vercel.app/)

[![Miette’s villa holiday planner with a family walking across the lawn at Olive Lawn](./preview.webp)](https://miette-stays.vercel.app/)

A family trip planner for a lawn in Sonoma, a redwood retreat in Big Sur and a cliffside pool in Malibu. A scroll-linked picnic scene connects the opening villa view to the stay collection.

## Try the planner

Select **Olive Lawn**, choose an arrival date and set departure four nights later. At $620 per night the subtotal is **$2,480**. Change villas to compare the rate and the number of guests each home can accommodate. Save a favorite or prepare a request with your dates.

The calculation covers nightly charges only. It excludes taxes and fees. The planner does not check inventory, take payment or make reservations. Requests remain downloadable drafts on your device.

## Work on the site

Open `index.html` directly, or serve the repository root with `python -m http.server 8000` and visit [localhost](http://localhost:8000/). The site runs as static HTML, CSS and JavaScript.

- Edit villa descriptions and photos in `index.html` and `app.js`. Keep the planner’s rates and guest limits in sync with the displayed listings.
- Adjust the lawn, typography and responsive scene layouts in `style.css`.
- Test with the keyboard, native touch scrolling and the OS reduced-motion setting. The date and guest controls work without the animated sequence.

## Credits

All villa imagery is AI-generated for this fictional collection. Favorites use local browser storage. The site bundles [Lenis](./assets/lenis-license.txt) under MIT for desktop wheel smoothing. Font licenses cover [DM Sans](./assets/dm-sans.txt), [Playfair Display](./assets/playfair-display.txt) and [Great Vibes](./assets/script.txt).
