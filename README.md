# Kancelaria Notarialna w Olecku Artur Gryczko

Website built with React, Vite and TypeScript.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: type-check and build for production into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: run Oxlint

## Where to edit content

All text lives in `src/content/`. Search picks up changes automatically.

- `office.ts`: name, address, phone, e-mail, opening hours
- `services.ts`: notarial acts (Czynności notarialne)
- `documents.ts`: document checklists
- `fees.ts`: fees
- `photos.ts`: photo slots

A value of `null` shows a "do uzupełnienia" placeholder on the page. To add a photo, put the
file in `public/photos/` and set `src` for its slot, for example `src: '/photos/portret.jpg'`.

## Hosting

Live address: https://agnotariusz1.pl

Every push to `main` builds the site and publishes it on GitHub Pages
(`.github/workflows/deploy.yml`). The domain's DNS records are managed at OVHcloud.

## Making the site visible in Google

The site currently asks search engines not to list it. Once the content is complete:

1. Set `visibleInSearchEngines` to `true` in `src/content/site.ts`.
2. Commit and push. The build then drops the `noindex` tag and adds `sitemap.xml` and `robots.txt`.
3. In Google Search Console, open the property for the domain, submit
   `https://agnotariusz1.pl/sitemap.xml` and request indexing of the home page.
