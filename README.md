# Aurelia — a gilded orangery wedding invitation

An ivory-paper invitation suite with engraved antique gold: a rose wreath
crowning the sealed envelope, an arch-topped invitation card, a chronicle of
the couple's garden story, an evening-garden reading of Sonnet CXVI, the
day's engraved programme, the orangery itself in watercolour, a countdown,
an RSVP reply card, and a closing word beneath a draped garland.

**Design:** Orangery ivory + engraved gold + blush garden rose + sage and
deep fern greens · Bodoni Moda display · Playfair Display editorial ·
Pinyon Script romantic hand · Homemade Apple marginalia · Libre Caslon
Text prose · Jost labels.

## Features

1. **The opening** — an ivory envelope crowned with a gilded wreath,
   sealed with an engraved gold medallion (pure SVG, crisp at any size),
   with drifting petals in the glasshouse light.
2. **The invitation card** — arch-topped, double-hairline gold frame,
   rose-spray crown and draped swag.
3. **The chronicle** — the couple's story with a Playfair dropcap,
   keepsake quote and engraved vignettes.
4. **The reading** — Sonnet CXVI on an evening-garden band, framed in
   gold hairlines with a wreath crown.
5. **Save the date** — foil-gold numerals, real .ics download and
   Google Calendar link.
6. **The programme** — six engraved cards with roman-numeral rings.
7. **Palette, moments, venue, countdown, RSVP, closing** — everything a
   guest needs; every text and colour editable in the atelier.

## The atelier (customize.html)

- Every string, colour, typeface and moment is editable; click any
  element to recolour it, hide it, or edit its text in place.
- Publish flow issues per-invitation links (stored in D1) and gathers
  every RSVP for you at **/replies**.

## Tech

- Plain HTML/CSS/JS — no framework. Motion via GSAP (CDN, optional);
  everything degrades gracefully without it.
- `npm run build` → `./dist` (cache-busted, build-stamped) — served by a
  Cloudflare Worker (`worker.js`) with `/api/rsvp` + `/api/publish`
  functions and a D1 binding.
- Art: hand-painted watercolour botanicals (WebP, alpha) + crisp inline
  SVG ornaments; no raster cutouts on text-critical pieces.

## Develop

```sh
npm install
npm run build
npx wrangler dev --port 8788   # worker + assets + api locally
```

- D1: the shared `mumtaz-invitations` database in the same Cloudflare
  account (rows are keyed per invitation id — sharing is safe).
- Deploy: `bash scripts/deploy/deploy-site.sh aurelia-invitation ACCOUNT2`
  from the project root.
