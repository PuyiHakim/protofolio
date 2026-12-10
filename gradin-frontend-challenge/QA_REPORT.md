# QA report

**Status:** `PARTIALLY_COMPLETE_WITH_BLOCKERS` — local implementations, CodePen import packages, and browser QA are complete. Public submission is still blocked because no authenticated CodePen or StackBlitz session was available.

## Browser inspection

Run on 2026-11-20 with Chrome 158.0.8127.37 using [`qa/inspect.mjs`](qa/inspect.mjs).

- Inspected each implementation at 320, 360, 375, 390, 414, 600, 768, 820, 1024, 1280, 1440, and 1920 px.
- All four tracks passed all 12 widths with no horizontal overflow, broken images, missing in-page anchor targets, or browser errors.
- Smoke checks covered one H1, main and labeled navigation landmarks, skip link, image alternatives, keyboard focus starting at the skip link, and an in-page anchor click.
- Visual review covered full-page desktop and mobile screenshots. Screenshots are in [`screenshots/`](screenshots/); 390 px and 1440 px images are full-page captures.
- The inspector waits for image decoding before capturing screenshots, so lazy-loaded images appear in the evidence.

Machine-readable results: [`reports/responsive-inspection.json`](reports/responsive-inspection.json) and [`reports/responsive-inspection.md`](reports/responsive-inspection.md).

## Lighthouse

Lighthouse 13.6.0, headless Chrome, local HTTP server, categories: Performance, Accessibility, Best Practices, and SEO. Scores below are from one run per track.

| Track | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Vanilla CSS | 100 | 100 | 100 | 100 |
| Tailwind CSS | 100 | 100 | 100 | 100 |
| Bootstrap 5 | 97 | 100 | 100 | 100 |
| Bulma | 92 | 100 | 100 | 100 |

JSON reports: [`vanilla`](reports/lighthouse-vanilla.json), [`tailwind`](reports/lighthouse-tailwind.json), [`bootstrap`](reports/lighthouse-bootstrap.json), and [`bulma`](reports/lighthouse-bulma.json).

Performance varies with CDN and network timing; these are local audit snapshots, not a production measurement. Lighthouse also flags potential image-delivery savings (about 61–65 KiB per track) and unused framework CSS for Bootstrap and Bulma. The page already serves local WebP product images; the framework tracks intentionally load their pinned framework stylesheets from jsDelivr.

## CodePen Project import packages

Four imports are ready in [`codepen-workspaces/`](codepen-workspaces/) and [`CODEPEN_SETUP.md`](CODEPEN_SETUP.md). Each archive has `index.html` and `style.css` at its root; images are embedded in the HTML so the workspace does not need separate media uploads.

The exports were inspected in Chromium 158 at 320, 390, and 1440 px. All four had no horizontal overflow, broken images, missing local stylesheet, or browser errors. Bootstrap and Bulma loaded their framework stylesheet. Full-page preview captures and detailed results are in [`reports/codepen-workspace-inspection.md`](reports/codepen-workspace-inspection.md) and [`reports/codepen-workspace-inspection.json`](reports/codepen-workspace-inspection.json).

## Build and coverage limits

- Tailwind dependency installation (`npm ci --no-audit --no-fund`) and production CSS build (`npm run build`) completed successfully. The install logged an environment policy warning for the optional `@parcel/watcher` install hook; the Tailwind build still passed.
- axe-core, Firefox, and WebKit were not run. Lighthouse accessibility scores and the browser smoke checks do not replace a full assistive-technology review.
- No public URLs are claimed. The local imports have not been uploaded or saved in the user's account. See [`SUBMISSION.md`](SUBMISSION.md) for the publication status of each track.
