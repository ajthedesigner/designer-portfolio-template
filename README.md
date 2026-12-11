# Designer Portfolio Template

A product-designer portfolio built with Next.js, GSAP and Lenis. It has a pinned scroll intro, liquid-glass surfaces over a soft light field, a résumé page and a case-study template. Everything personal is a placeholder, so you can drop in your own name, work and images.

![Template home page](.github/preview.jpg)

> **Want to make it yours without touching code?** The **Studio edition** adds a visual editor that runs on your own computer. Use it to change colours, fonts, sections, images and every word, with a live preview. [See the live demo](https://ajthedesigner-portfolio-studio.netlify.app) · Get the Studio edition: [India (₹)](https://topmate.io/ajay_surya12/2453955) · [International ($)](https://ajaysur.gumroad.com/l/portfolio-studio)

| | Free edition (this repository) | Studio edition |
| --- | --- | --- |
| Home page, résumé page and case-study page | ✓ | ✓ |
| Change text and projects | In code files (`src/data/`) | Visual editor, or simple text files |
| Colours and fonts | Edit CSS | Pick any colour, upload any font, with a live preview |
| Reorder or hide sections | Edit code | Click |
| Image library with uploads | | ✓ |
| Double-click launchers for Mac and Windows | | ✓ |
| Step-by-step guide for non-coders | | ✓ |
| Licence | MIT | One person's portfolio |

## What's inside

- **Home page.** It has these sections:
  - A hero, followed by a pinned scroll intro where the portrait moves into a framed card and splits into layers.
  - Selected work and a point-of-view section.
  - An experience timeline and a toolkit and credentials panel.
  - Contact.
- **Liquid glass.** The cards, capsules, nav bar and panels use an SVG-displacement glass effect (`src/components/LiquidGlass.tsx`) over a gradient "light field". That way the refraction has something to bend.
- **Palettes.** `fern` is the light theme with a green accent. There are also two dark editorial looks (`ember`, `vapor`) and three older themes (`classic`, `forest`, `midnight`). Change one line to switch.
- **Case-study template.** `/work/sample-project` is a complete case study. It shows each building block: a hero with metadata, a table of contents, chapters, figures, and a phone/desktop comparison viewer.
- **Résumé page.** `/resume` is built from typed data, with an optional "Download PDF" button.
- **Motion with fallbacks.** Smooth scrolling (Lenis), ScrollTrigger scenes and route transitions. With `prefers-reduced-motion`, the site uses static layouts.

## Run locally

You need Node.js 24 and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

`npm start` serves the production build after `npm run build`. The scripts use Next's webpack bundler (`--webpack`).

## Make it yours

All content lives in `src/data/`, so you shouldn't need to touch the components for a first pass.

| File | What to change |
| --- | --- |
| `src/data/site.ts` | Name, page title, description, LinkedIn, location, optional email, optional résumé PDF path, and the palette |
| `src/data/profile.ts` | Hero name lines, intro, stats, employers, approach cards, experience timeline, toolkit and credentials |
| `src/data/projects.ts` | The work cards on the home page and which one links to a case study |
| `src/data/resume.ts` | Everything on `/resume` |
| `src/data/sample-project.ts` | The copy for the sample case study |
| `src/data/sample-assets.json` | Image paths and sizes (width and height must match the real files) |

**Images.** Replace the placeholders in `public/images/sample/`. Update their `width` and `height` in `sample-assets.json`. The portrait works best as a transparent cut-out of about 1200 × 940 px.

**Logo and favicon.** Edit `src/components/LogoMark.tsx` (inline SVG that uses `currentColor`) and `src/app/icon.svg`.

**Résumé PDF.** Put the file in `public/resume/`, then set `resumePdf: "/resume/your-file.pdf"` in `site.ts`. The download button only shows when the file exists.

**More case studies.** Copy `src/app/work/sample-project/` to a new folder under `src/app/work/` and give it its own data file. Then point a card's `caseStudyHref` at it in `projects.ts`. The shared case-study styles are in `src/app/work/case-study.css`.

**Colours and type.** Palette tokens are CSS variables in `src/app/site.css` (search for `[data-palette="fern"]`). Fonts load through `next/font` in `src/app/fonts.ts`.

## Deploy

This is a standard Next.js app. It deploys to Vercel, or to any host that runs `npm run build` and `npm start`, with no extra configuration. It is not a static export, so GitHub Pages won't work without changes.

Canonical and social-image URLs use `NEXT_PUBLIC_SITE_URL` when it is set. Without it, they fall back to Vercel's production hostname, then localhost. If you use a custom domain, set `NEXT_PUBLIC_SITE_URL` to its HTTPS origin. No API keys are needed.

## Project structure

```text
src/
├── app/
│   ├── page.tsx              Home
│   ├── resume/               Résumé page
│   ├── work/sample-project/  Case-study template
│   ├── site.css              Palettes, glass, shared styles
│   └── home.css              Home-page sections and scroll intro
├── components/
│   ├── home/HomeSections.tsx Home-page sections and GSAP scenes
│   ├── CaseStudy*.tsx        Case-study building blocks
│   ├── LiquidGlass.tsx       SVG displacement filter
│   └── SmoothScroll.tsx      Lenis + ScrollTrigger wiring
├── data/                     All editable content
└── lib/                      Site URL and résumé-link helpers
public/images/sample/         Placeholder images
```

## Notes

- The person, employers (Microsoft's sample names Northwind Labs, Contoso and Fabrikam), projects, numbers and images are all fictional placeholders. Replace them before you publish.
- The placeholder images are generated, and each is marked "Placeholder".
- Built with [Next.js](https://nextjs.org), [GSAP](https://gsap.com), [Lenis](https://lenis.darkroom.engineering) and [Tailwind CSS](https://tailwindcss.com).

## License

[MIT](LICENSE). Use it, change it and ship your own portfolio with it. A credit is appreciated but not required.
