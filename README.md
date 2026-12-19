# Gowri Shankar M — Portfolio

Engineering projects, experience and research by Gowri Shankar M. Built with Next.js, TypeScript, React, Tailwind CSS, Motion for React and Lucide icons.

The portfolio features [BlueGrid](https://github.com/gowrishankar28057-bit/bluegrid-2.0), [NIYAMNETRA](https://github.com/gowrishankar28057-bit/NIYAMNETRA), [Silent Voice](https://github.com/gowrishankar28057-bit/Silent-Voice) and [PROCOGNITO](https://github.com/gowrishankar28057-bit/P-R-O-C-O-G-N-I-T-O). The remaining 16 projects are currently under deployment and awaiting upload to GitHub.

## Start locally

Use Node.js 22.13 or newer. The project was built with Node.js 24.22.

```powershell
git clone https://github.com/gowrishankar28057-bit/gowri-shankar-portfolio.git
cd gowri-shankar-portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in Firefox or another modern browser.

```powershell
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The lockfile and exact dependency versions are included. No environment variables, database, account connection or API credentials are required.

## Pages and navigation

Home (`/`), About (`/about`), Projects (`/projects`), Experience (`/experience`), Research (`/research`) and Contact (`/contact`) are separate pages, selected from the menu. Long content can scroll normally on smaller screens. The responsive menu closes with Escape and restores keyboard focus.

The teal loading screen leads into Home in 1.72 seconds. Its orbit, the two lines of the name, the portrait and gold divider share a CSS timeline. The moving nebula, layers of stars and occasional shooting star run independently of scrolling. After the entrance, the text and portrait stay still.

The introduction runs once per browser tab session. Open a fresh private window or clear the `gowri-portfolio-visited` session-storage item to replay it. Browsers with reduced motion enabled skip the intro and display a still homepage. When a browser blocks session storage, a full reload can repeat the intro.

## Customize content

| File | Content |
| --- | --- |
| `src/config/personal.ts` | Name, education, statistics, portrait, resume and social links |
| `src/config/skills.ts` | Skill groups, descriptions, tags and technical capabilities |
| `src/config/projects.ts` | Featured projects, GitHub URLs, ordering, categories and the count awaiting upload |
| `src/config/journey.ts` | Internships, leadership, open source and achievements |
| `src/config/research.ts` | Public research labels, statuses and optional approved details |
| `src/app/globals.css` | Navigation, hero, about, projects and responsive styling |
| `src/app/intro.css` | Intro duration, handoff, name reveal, background movement, stars and reduced motion |
| `src/components/orbit.tsx` | Teal and gold black-hole illustration |
| `src/components/star-field.tsx` and `public/images/stars.svg` | Twinkling points of light and moving star layers |
| `src/components/journey.css` | Experience and research layouts |

Projects are maintained manually. When a project becomes available, add its entry to `projects` and reduce `projectsUnderDeployment` by one. The About page adds the two counts to show the total. Search and category filtering apply to the projects with published links.

The résumé PDF is maintained separately from the website configuration. The downloadable version lists the Sona Comstar internship from June to July 2026.

## Assets and licensing

The portfolio source code is available under the [MIT License](LICENSE). The personal photograph and résumé belong to Gowri Shankar M. Replace them with your own files if you adapt this site.

The Webb observations are cropped and colour-graded under CC BY 4.0. Full attribution and source links are available on `/credits` and in [ASSET-CREDITS.md](ASSET-CREDITS.md). The fonts retain their SIL Open Font Licenses in `public/fonts/`.

## Deployment on Vercel

1. Import the GitHub repository into Vercel and select **Next.js**.
2. Keep the repository root as the project directory and use the default build command `npm run build`.
3. Deploy with the default framework output settings. No environment variables are needed.

All portfolio pages are prerendered. Next.js handles local image optimization.

## Verification

`npm test` checks the project links, search, category filtering, empty/reset states, separate navigation URLs, active page, mobile menu/Escape behavior and resume-link attributes using a simulated DOM. It does not measure layout, browser rendering or accessibility scores.

See [VERIFICATION.md](VERIFICATION.md) for the actual executed checks and browser-verification limitations. No Lighthouse score is claimed.
