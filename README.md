# HRDC website redesign

Redesign of https://hrdcsa.org.za/ in React + Vite + Tailwind CSS v4. The style follows the Mahumani Technologies reference site.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where things live

| What | File |
| --- | --- |
| Colours and fonts | `src/index.css` (`@theme`) |
| Menu and footer links | `src/data/navigation.js` |
| Address, phone numbers, emails, copyright | `src/data/site.js` |
| Homepage text | `src/data/home.js` |
| Inner page text (About, Who We Are, Strategy, ...) | `src/data/pages.js` |
| Staff, strategy PDFs | `src/data/lists.js` |
| News, reports, articles (generated from the WordPress API) | `src/data/posts.js` + `public/data/posts/*.json` |
| Publications & Research documents (generated) | `src/data/documents.js` |
| Conference and summit pages (generated) | `src/data/conferences.js` |
| Images | `public/images/` (downloaded from the live site) |

## Filling in content

The wording must match the live site exactly. Any text field set to `null` shows a yellow
**Content pending** box on the page. Paste the exact text from the live page or its screenshot into that field.
Search the project for `TODO-CONTENT` to find every item that still needs filling in or checking.

## Pages not rebuilt yet

The `/area/...` pages and the Terms/Privacy/Disclaimer pages still link to the live site
(see `src/data/navigation.js`). The 4th HRDC Summit 2021 is a separate site and stays an outside link.

Documents, videos and most gallery photos still load from `hrdcsa.org.za/wp-content/...` and the old
summit folders. Copy those files across (or keep the old folders online) before WordPress is removed.

## Deploy

`vercel.json` rewrites every path to `index.html`, so links such as `/about-us` work on Vercel.
The contact forms send through Formspree: set `VITE_FORMSPREE_ID` in the Vercel project settings
(see `.env.example`). Without it, pressing Send opens the visitor's email app addressed to the HRDC contacts.
