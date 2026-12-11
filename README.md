# RAEA Website

Website for the **Rocketry and Aviation Engineering Association (RAEA)**, a student aerospace club.
Live at **[raea.tech](https://raea.tech)**.

The site covers the club's events, projects, outreach workshops for younger students, industry
tours (such as NASA JPL), chapters, leadership and partnerships, plus a contact/request form.

## Built with

- [Next.js 14](https://nextjs.org) (App Router) and React 18
- Tailwind CSS
- Self-hosted fonts (Archivo, Public Sans, IBM Plex Mono)
- AVIF images sized for each slot on the page

## How it's organized

```
src/
├── app/          # one folder per page: about, events, projects, outreach, tours, chapters, ...
├── components/   # shared pieces: SiteHeader, SiteFooter, Hero, RequestForm, Sheet, ...
└── data/         # all content in JSON: events, team, projects, chapters, partners, gallery, stats
```

All content lives in `src/data/*.json`, so future club officers can update events, team members
or projects without touching any page code.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Docs

- [`docs/SPEC.md`](docs/SPEC.md): the full site and organization specification the site was built from
- [`PHOTOS.md`](PHOTOS.md): where each photo came from and which slots still need one
