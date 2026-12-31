# Shrish Mudumby Venugopal

This portfolio uses the Next.js App Router, React, TypeScript and CSS modules.
It generates 15 project pages from `src/data/projects.ts`. The project archive,
research, experience, about and contact pages use the same records.

## Development

Use Node.js 22 and npm. Run these commands from `portfolio/`.

```sh
npm ci
npm run dev
```

Newsreader and Inter are served locally. Their license is in `src/app/fonts/OFL.txt`.
The homepage sculpture is a server-rendered projection of a Möbius strip.
The project illustrations in `src/components/figures` include a small interactive
cache example. The reported benchmark comes from the linked upstream pull request.

## Verification

```sh
npm run lint
npm run lint:content
npm run typecheck
npm run build
npm start -- --hostname 127.0.0.1 --port 3100
```

With the local production server running, use `npm test` in another terminal.
The script checks the sitemap, canonical URLs, page titles, internal links,
redirects, the 404 response and asset budgets. It makes no third-party requests.
The byte budgets use gzip on the HTML and referenced static assets for each page.

Before publishing, check the status of upstream pull requests and research
records. Update the relevant entries in `src/data` when those statuses change.
