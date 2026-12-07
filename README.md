# Ceylon Odyssey

A field guide to Sri Lanka: twelve places, the roads and railways between them, and which side of the island to be on each month.

Next.js (App Router) + Tailwind v4 + TypeScript, built as a static export.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run deploy   # build, then upload ./out to Cloudflare Workers static assets
```

## Content

- All copy and data live in `src/data/places.ts` (places, monthly ratings, routes, journey times).
- Photos are from Unsplash and video from Pexels, stored in `public/photos` and `public/video`. Each photo was checked against its Unsplash location tag before captioning. Credits are listed in the site footer.
- Photos come in two widths (`name.webp` and `name-sm.webp`); clips are 720p H.264 with no audio and load only when scrolled near.

## Accessibility

- Skip link, labelled map pins, and a native range input for the month slider.
- Every video has a pause button. Videos never autoplay when `prefers-reduced-motion` is set.

Designed and built by [CodeMithuru](https://wa.me/94769028006).
