# Kancelaria Notarialna w Olecku Artur Gryczko

Website built with React, Vite and TypeScript.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: type-check and build for production into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: run Oxlint

## Where to edit content

All text lives in `src/content/`. Search picks up changes automatically.

- `office.ts`: name, address, phone, e-mail
- `opening-hours.json`: opening hours for Monday to Friday, and days with different hours
- `announcements/`: announcements (Aktualności), one file each
- `services.ts`: notarial acts (Czynności notarialne)
- `documents.ts`: document checklists
- `fees.ts`: fees
- `photos.ts`: photo slots

A value of `null` (or an empty value in a `.json` file) shows a "do uzupełnienia" placeholder on the page. To add a photo, put the
file in `public/photos/` and set `src` for its slot, for example `src: '/photos/portret.jpg'`.

## Editing in Pages CMS

Announcements and opening hours can be edited in forms at https://app.pagescms.org, without Git.
`.pages.yml` describes the forms. Every save is a commit to `main`, so it is live after about a
minute. Run `git pull` before working locally to get these commits.

An announcement is shown from its "Pokaż od" day until the end of its "Pokaż do" day, in Polish time.
Without a "Pokaż do" day it is shown for 3 months. Then it disappears from the whole site by itself. The file stays in the folder until someone deletes it.

The box on the home page shows the title and the short text ("Krótka treść") of the two newest
announcements and disappears when there are none. The Aktualności page shows the three newest ones and
a button for the older ones. An opened announcement shows the short text and below it the further text
("Dalsza treść"). `announcementTexts.ts` converts both to HTML during the build.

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
