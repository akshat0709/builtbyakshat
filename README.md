# Akshat Gupta, portfolio

Next.js 15 (App Router), TypeScript and Tailwind CSS. Every page is static except the badge and link-preview image routes.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

Set `NEXT_PUBLIC_SITE_URL` in the hosting settings to the address people actually use. It feeds canonical links, the
sitemap, link previews and badges. Without it the site uses `https://builtbyakshat.vercel.app`.

## Change the content

| To change | Edit |
| --- | --- |
| Name, email, links, experience, education, courses, awards | `data/profile.ts` |
| Project name, summary, status, role, links | `data/products.ts` |
| A case study: diagram, implementation, decisions, limitations | `data/case-studies/<project>.ts` |
| Skills and which project backs each one | `data/skills.ts` |
| Doors on the homepage (paint, signs, the two doors without a case study) | `components/ui/ProjectDoors.tsx` |
| Milestones in the year counter | `components/ui/StoryTimeline.tsx` |
| Now page and the "Currently building" strip | `data/now.ts` |
| Resume | Replace `public/Akshat_Gupta_Resume.pdf` |

Remove the resume PDF and every download button disappears on the next build. The source of the current PDF is
`resume/resume.html`; print it to PDF from Chrome after editing.

### Add a project

1. Add an entry to `PRODUCTS` in `data/products.ts`. The slug becomes a permanent address.
2. Add the slug to `SLUGS` in `next.config.mjs`, so `/?ref=<slug>` works. A test fails if you forget.
3. For a full case study, add a file in `data/case-studies/` and register it in `data/case-studies/index.ts`.

Diagram boxes are placed on a 1000-unit-wide canvas. An edge leaves and enters a side: `r` is the middle of the right
side, `r+20` is 20 units further along it.

## Tests

```bash
npm run lint
npx tsc --noEmit
npx playwright install chromium   # first time
npm test                          # needs a production build
```

The tests cover old links and QR codes, every internal link, page metadata, the approval demo, keyboard use of
diagrams, and WCAG AA checks on every page at phone and desktop widths.

## Old addresses

`/built/<slug>` redirects to `/projects/<slug>`, and `/?ref=<slug>` and `/?ref=qr-<slug>` still work.
`/toolbox` redirects to `/skills` (the page the menu calls Toolbox).
