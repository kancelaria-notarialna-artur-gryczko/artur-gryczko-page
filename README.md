# Kancelaria Notarialna w Olecku Artur Gryczko

Website built with React, Vite and TypeScript.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: type-check and build for production into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: run Oxlint

## Where to edit content

Most of the content is edited in Pages CMS (next section). It lives in `src/content/`, in JSON files
that the forms save. The `.ts` file with the same name tidies the saved text for the pages. Search
picks up changes automatically.

- `office.json`: phone numbers, e-mail, deputy, address and map position
- `opening-hours.json`: opening hours for Monday to Friday, days with different hours, and a note
- `announcements/`: announcements (Aktualności), one file each
- `services.json`: notarial acts (Czynności notarialne)
- `documents-always.json`, `documents.json`: document checklists
- `fees.json`: price list and the explanation of costs
- `texts.json`: other texts on the pages
- `photos.json`, `photos/`: the photos on the pages

Only in code: names and the notary's chamber (`office.ts`), page titles and descriptions
(`pages.ts`), headings and the privacy policy (`src/pages/`).

## Editing in Pages CMS

The notary edits everything listed above in forms at https://app.pagescms.org, without Git.
`.pages.yml` describes the forms. Every save is a commit to `main`, so it is live after about a
minute. Run `git pull` before working locally to get these commits.

Things to know when changing the forms or the code that reads them:

- Pages CMS drops empty fields, and fields that `.pages.yml` does not describe. The site must work
  without any of them; `src/lib/saved.ts` has the types and helpers for that.
- The number of groups in Czynności notarialne is fixed at five. Raise `max` in `.pages.yml` to add one.
- A price from `fees.json` also shows next to every service whose name starts with the same words
  (`pricesFor` in `fees.ts`), so „Testament” belongs to „Testament notarialny”.
- Services and home page links refer to a document list by its hidden `id`, so its title can change.
  When a list is deleted, the links to it disappear or lead to the Dokumenty page.
- Uploaded photos stay in their original size in `src/content/photos/`. The build makes smaller WebP
  copies without location data (`photoFiles.ts`). Without a photo, or when the build cannot read
  it, the page leaves it out.
- If a build fails, the previous version of the site stays online.

An announcement is shown from its "Pokaż od" day until the end of its "Pokaż do" day, in Polish time.
Without a "Pokaż do" day it is shown for 3 months. Then it disappears from the whole site by itself. The file stays in the folder until someone deletes it.

The box on the home page shows the title and the short text ("Krótka treść") of the newest
announcement and disappears when there are none. The Aktualności page shows the three newest ones and
a button for the older ones. An opened announcement shows the short text and below it the further text
("Dalsza treść"). `announcementTexts.ts` converts both to HTML during the build.

## Map

The map is a drawing that is part of the site, so it loads nothing from other servers.
`src/components/mapShapes.ts` holds the shapes, taken from OpenStreetMap, whose license requires the
note in the corner of the map. The drawing covers the center of Olecko (2.8 × 1.5 km). The logo stands
at the position from `office.json`. If the office moves outside the drawing, only the logo is shown,
until `mapShapes.ts` and `CENTER` in `src/lib/mapPosition.ts` are replaced.

## Hosting

Live address: https://agnotariusz1.pl

Every push to `main` builds the site and publishes it on GitHub Pages
(`.github/workflows/deploy.yml`). The domain's DNS records are managed at OVHcloud.

## Pages without JavaScript

The build saves the whole text of each page in its HTML file, so it is also there for readers that do not
run JavaScript, and it shows sooner on slow connections. `npm run build` makes the site twice: first a copy
that runs in Node (`src/prerender.tsx`), then the website, for which `staticPages.ts` writes the pages with
that copy. In the browser `src/main.tsx` takes over the saved page.

The first render in the browser must match the saved page. For things that depend on the visitor or the day:

- Today's date comes from `useToday`, which starts with the day of the build.
- The page is saved in the light theme. What differs in the dark one is chosen in the stylesheets.
- The scripts in `index.html` run before the page shows. They set the theme, hide announcements that have
  changed since the build, and open the entry from the address.

Without JavaScript the announcements are those from the day of the last build.

## Google

Search engines may list the site: `visibleInSearchEngines` in `src/content/site.ts` is `true`, so the
build adds `sitemap.xml` and `robots.txt`. With `false` every page gets a `noindex` tag instead.

The home page and the contact page also describe the office in a form that search engines read: address, main
phone number, e-mail, map position and opening hours. `src/content/structuredData.ts` makes it from the same files
as the pages, so changes in Pages CMS appear there too. Days whose hours are not times are left out.

The same file gives Google the name of the site, which it shows above the title of a result (`siteData`). The
titles are in `src/content/pages.ts`. Next to the name Google shows `public/favicon.png`, a copy of `favicon.svg`,
which browsers use. After changing the SVG, make the PNG again (192 × 192 pixels).

To make Google notice the site sooner, open the property for the domain in Google Search Console, submit
`https://agnotariusz1.pl/sitemap.xml` and request indexing of the home page.
