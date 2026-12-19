# Portfolio verification

## Build and code checks

- `npm run lint` — passed with no warnings or errors.
- `npm run typecheck` — passed.
- `npm run build` — passed after the final source changes. Next.js prerendered Home, About, Projects, Experience, Research, Contact and Credits.
- Dependency installation reported zero known vulnerabilities in the installed package set.

## Project links and interface behavior

`npm test` completed successfully with 12 checks in a simulated DOM.

1. Exactly four resume projects render, with their exact GitHub destinations.
2. Search matches the resume descriptions.
3. The AI & ML filter returns NIYAMNETRA and Silent Voice.
4. Search and category filtering combine and show an empty state when appropriate.
5. Clearing filters restores the four projects.
6. External project anchors use a new tab and `noopener`.
7. The active navigation item reflects the current route.
8. All menu links lead to separate page URLs.
9. The mobile menu toggle updates its accessible expanded state.
10. Escape closes the menu and restores focus.
11. The resume anchor has the actual PDF path and a download attribute.
12. The project count shows 4 of 20 with 16 awaiting upload, and the total stays at 20 during search.

These checks execute component behavior. They do not validate the CSS layout or the operating system’s download UI.

## Production HTTP checks

A production server was started locally on port 3001. All six portfolio routes returned HTTP 200. Their server-rendered HTML contained only the selected page’s section, with all navigation destinations present. The Projects response contained the exact four GitHub links from the PDF. The source contains no GitHub API request or repository importer.

The résumé lists Sona Comstar from June to July 2026 and UNLOX from June 2026 to the present. The corrected PDF retains both pages and all seven original hyperlink destinations. The portrait, all three astronomical WebP backgrounds, both local fonts and Credits page returned HTTP 200.

## Reference and responsive review

The Projects page displays four linked projects. A separate note identifies the 16 remaining projects under deployment and awaiting GitHub upload. About shows 20 total projects.

A source review checked the desktop, tablet and mobile breakpoints and corrected a narrow-phone skill-heading overflow risk and duplicated experience-page gutters. The homepage animation is independent of scrolling, and menu links still select separate routes.

## Loading and Home animation

Eight checks against the built page’s pre-paint script passed. They cover the first visit, repeat visits, reduced motion and storage read/write failures. If session storage is blocked, full reloads can repeat the intro.

Offline Firefox renders of the production markup and CSS were inspected at 1440 × 900 for the loading screen, transition and two points in the space animation, and at 390 × 844 for the mobile homepage. The samples show the nebula and foreground stars changing position while the portrait and name remain stationary after their entrance. A further contrast adjustment darkened the menu background and improved text contrast, and the loader mark fades earlier in the transition.

These timed frames do not measure live frame rate or performance on a physical phone. The other pages were not visually compared in Firefox. No Lighthouse score is claimed.

See [README.md](README.md) for setup and deployment instructions and [ASSET-CREDITS.md](ASSET-CREDITS.md) for image credits.
