# 3S Land Developers

Marketing website for **3S Land Developers** and its Abakash Lake View Society
plot development in Keraniganj, Dhaka. The site is bilingual (English and
Bengali) and routes plot enquiries to the sales team on WhatsApp.

Live site: <https://www.3slanddevelopers.com>

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript (strict)
- Tailwind CSS 4
- Framer Motion and Lucide icons

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the development server          |
| `npm run lint`      | Run ESLint                            |
| `npm run typecheck` | Type-check without emitting files     |
| `npm run build`     | Create the production build           |
| `npm run start`     | Serve the production build locally    |

Run `npm run lint && npm run typecheck && npm run build` before pushing.

## Project structure

```
app/                 Routes: home, about, projects, gallery, contact, sitemap, robots
components/          Shared UI (Navbar, Footer, Hero search)
components/home/     Sections and copy for the home page
context/             Language (English / Bengali) provider
lib/site.ts          Business details: phone numbers, email, address, WhatsApp links
lib/translations.ts  Shared English and Bengali strings
public/images/       Site photography
```

## Editing common details

- **Phone numbers, email, address, WhatsApp links:** edit `lib/site.ts`. Every
  page, the footer and the structured data read from this one file.
- **Shared wording:** `lib/translations.ts`. Home page wording lives in
  `components/home/copy.ts`.
- **Estimator range and down-payment rate:** `components/home/constants.ts`.
  The figures are an indicative range supplied by the client, not a quotation.

## Deployment

The site is hosted on [Vercel](https://vercel.com). Run the checks above locally
before pushing, and review the Vercel preview before promoting changes.
