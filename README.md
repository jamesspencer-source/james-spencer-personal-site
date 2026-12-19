# James M. Spencer Personal Site

Personal profile and work history for GitHub Pages, built with Vite, React, and TypeScript.

## Local development

Use Node.js 22.12 or later. From the repository root:

```bash
npm ci
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

The production build is emitted to `dist/`.

## Checks

```bash
npm run check
```

The check script runs source guardrails, TypeScript, and the production build. It blocks known content regressions such as outdated CTA labels, abstract phrasing that has already been rejected, old headshot asset names, former building-name labels in the public UI, and unintended React Three Fiber usage.

## Content and assets

- `src/App.tsx` contains the first-person profile, laboratory affiliations, program information and contact links.
- `src/professionalContent.ts` contains the expandable notes.
- `src/components/ConferenceAtlas.tsx` contains the meeting details and renders the map only on request. The 2027 meeting is in planning.
- `src/styles.css` and `src/conference-atlas.css` set the typography and layout. Vite bundles DM Sans and Instrument Serif locally. The license notices are in `public/assets/font-licenses.txt`.

The opening pairs James’s name with the original full-frame portrait. Keep the
portrait and its three approved sizes under `public/assets/images/` unchanged.
The monogram, Boston postmark and bacteriophage illustration are original SVGs.
The link preview is `public/og.png`, rendered from `public/assets/images/social-preview.svg`.

The laboratory section credits Brett Wharton beside the HMS Quad photograph.
Source and license details are in `docs/2026-10-hms-quad-hero.md`. The conference
photograph shows James at UCSF Mission Bay on April 21, 2026.

The rejected generated campus aerial and all nine day/dusk/night derivatives
remain excluded. Do not restore these files, reuse them under other names, or
add a generated skyline as a substitute. The asset checks block their
fingerprints as well as their previous paths.

Resume source note: on October 3, 2026, James asked to keep using the existing public resume while he prepares a new version. The linked PDF matches his local Public 2026 resume byte for byte and is preserved. Replace it when he supplies the new approved public version; do not relabel the existing PDF as revised.

`npm run check:site` verifies native fragment targets, deferred map loading, rejected image fingerprints, and checksums for the original portrait and its approved full-frame derivatives. See `docs/2026-09-editorial-rebuild.md` for the review comparison and evidence boundaries.

## Deployment

This repository deploys to GitHub Pages through GitHub Actions.

- Production base path: `/james-spencer-personal-site/`
- Workflow: `.github/workflows/deploy.yml`

When `main` is pushed, the site is built and deployed through the Pages workflow.

The repository's Pages source must be **GitHub Actions**. Do not enable branch-based
publishing from `main`: the repository contains source files, while the workflow
publishes only the built `dist/` artifact. The `github-pages` environment allows
only the `main` branch.

Pull requests run the same checks without publishing. Only the deployment job
receives Pages and identity-token write permissions, and only `main` can upload
or deploy a Pages artifact. Actions are pinned to immutable commits; Dependabot
opens weekly update pull requests for npm packages and GitHub Actions. Updates
require review and are not automatically merged.

Normal direct updates to `main` remain supported. The branch rules block force
pushes and deletion without requiring a pull request for ordinary updates.
