# James M. Spencer

[Professional profile](https://jamesspencer-source.github.io/james-spencer-personal-site/) for James M. Spencer, a research operations leader in Boston. React and TypeScript supply the content and interactions. Vite builds the static site for GitHub Pages.

## Local development

Use Node.js 22.12 or later. Run these commands from the repository root.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite. Run `npm run check` before publishing. It checks the content, assets, navigation and types, builds the site, then verifies the rendered HTML. Use `npm run preview` to inspect that build at the Pages base path.

## Editing the profile

- `src/App.tsx` holds James’s introduction, lab affiliations, program and board responsibilities, education and contact links.
- `src/professionalContent.ts` supplies the four concurrent appointments, laboratory responsibilities and eight weeks of the [2026 Community Phages program](https://jamesspencer-source.github.io/community-phages-site/schedule/). The program start year is known. The month is unspecified.
- `src/meetings.ts` holds the conference dates, locations and James’s role. The national meeting in 2027 is still in planning. The participant figures refer to the 2025 meeting.
- `src/components/ConferenceAtlas.tsx` renders the meeting controls and text. `ConferenceMap.tsx` loads the map geometry as the section approaches the viewport. All four entries remain readable without JavaScript.
- `src/styles.css` and `src/conference-atlas.css` set the layout and typography. `src/print.css` expands the laboratory responsibilities and lists every meeting with its year on paper. The build serves DM Sans locally. Its license is in `public/assets/font-licenses.txt`.

The timeline shows when each appointment began. James joined the advisory board in December 2022 and became chair in July 2025. The two lab population ranges describe people James supports. They do not indicate how many people report to him.

## Photos and downloads

Keep the original studio portrait and its three approved sizes in `public/assets/images/` unchanged. The layout displays the full frame. The 1,200 × 630 sharing image, `public/og.png`, comes from `public/assets/images/social-preview.svg` and the 720-pixel portrait stored alongside it.

The laboratory section credits Brett Wharton beside his photograph of the Harvard Medical School Quad. See [source and license details](docs/2026-10-hms-quad-hero.md). The conference photograph shows James at UCSF Mission Bay on April 21, 2026. The [meeting notes](docs/2026-10-conference-details.md) describe the sources for the 2026 panels.

Keep the existing [public résumé](public/assets/resume/james-m-spencer-resume.pdf) in place until James supplies an approved replacement. The website redesign did not revise this PDF.

The asset checks protect the portrait and exclude the previously rejected generated aerial and its nine derivatives. Keep generated campus and skyline substitutes out of the site.

## Publishing

`npm run build` produces `dist/`. The compiler renders the profile to HTML at build time, so visitors can follow the page links before React loads. The interactive version uses that same HTML. Run `git diff --check` and review the desktop, tablet and mobile layouts, including keyboard navigation and the conference selectors.

GitHub Actions publishes only `dist/` under `/james-spencer-personal-site/` on pushes to `main`. Keep the Pages source set to **GitHub Actions** and the `github-pages` environment restricted to `main`. Ordinary direct pushes to `main` remain supported. The branch rules block deletion and force pushes.

[The workflow](.github/workflows/deploy.yml) runs the same checks for pull requests without publishing. Only the deployment job has Pages and identity-token write permissions. Actions use pinned commits. Dependabot proposes weekly updates for npm packages and GitHub Actions for review.
