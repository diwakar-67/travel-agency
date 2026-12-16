# Travel Agency

Website for a travel agency — itineraries, flights, stays, visas and on-trip support.
Static files only: HTML, CSS and a small JavaScript file. No build step, no framework,
no dependencies.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page: header, hero, trips, services, process, about, contact, footer |
| `style.css` | All styling, both colour themes, responsive rules |
| `script.js` | Theme switch and mobile menu, about 90 lines, no libraries |
| `wrangler.jsonc` | Tells Cloudflare to serve this folder as static assets |

## Before you publish

1. **Brand name.** "Travel Agency" is a placeholder. It appears in the `<title>`, the meta
   description, the header wordmark, the footer copyright and the favicon monogram (the two
   letters `ta` in the data URI at the top of `index.html`). Replace all five.
2. **Contact email.** `djdiwakar07@gmail.com` appears four times in `index.html` (two
   `mailto:` buttons, the nav "Plan a trip" button, and the address line in the contact
   section). Search and replace every match.
3. **Trip details.** The six routes and their seasons are in the `#trips` section; edit the
   names, nights and months to match what you actually sell.
4. **Footer year.** Update `&copy; 2026` when the year changes.

## Theme

Light and dark, black/white/grey only. The switch sits in the header and the choice is
stored in `localStorage`, so it survives a reload. With no stored choice the page follows
the operating system setting.

- Tokens for both themes: the top of `style.css` (`:root` and `[data-theme="dark"]`)
- The theme is set on `<html data-theme="light|dark">` by a short inline script in
  `index.html`, before first paint, so the page never flashes the wrong theme
- Change a colour in both token blocks to keep the two themes consistent

There are no gradients, no background patterns and no background animation anywhere.
If you add a colour, add it as a token in both blocks, not as a hex value in a rule.

## Deploying on Cloudflare

The project is a Worker with static assets, so `wrangler.jsonc` must stay in the
repository root. Build settings in the Cloudflare dashboard:

| Field | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `exit 0` |
| Deploy command | `npx wrangler deploy` |

Every push to `main` redeploys. The site has no server-side code, so it also works
unchanged on Cloudflare Pages, Netlify, GitHub Pages or Vercel.

## Notes

- Font: Lato, loaded from Google Fonts.
- Icons: inline SVG in `index.html`, one stroke width, no icon library and no emoji.
- Accessibility: skip link, visible focus rings, `aria-expanded` on the menu button,
  `aria-pressed` on the theme button, and a `prefers-reduced-motion` block.
- Tested at 360 px and 1280 px wide in both themes.
