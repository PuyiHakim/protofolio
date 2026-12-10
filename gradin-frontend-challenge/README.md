# GRADIN Frontend Challenge — ALIR

Static, responsive product concept for a reusable water bottle. The public GRADIN brief requests a responsive HTML/CSS layout; its Whimsical board shows a header, hero image, four product benefits, awards, retail channels, and footer across mobile, tablet, and desktop.

The concept is named **ALIR**. It is fictional. Product details, warranty, awards, and retailer availability shown in the page are visual design content, not factual claims. The original board screenshot and requirement inventory are in [`reference/gradin-brief-board.png`](reference/gradin-brief-board.png) and [`BRIEF_ANALYSIS.md`](BRIEF_ANALYSIS.md).

## Implementations

| Track | Folder | Stack |
|---|---|---|
| Vanilla CSS | [`implementations/vanilla`](implementations/vanilla) | Semantic HTML, CSS Grid/Flexbox, no JS or CSS framework |
| Tailwind CSS | [`implementations/tailwind`](implementations/tailwind) | Tailwind CSS 4.3 CLI build |
| Bootstrap 5 | [`implementations/bootstrap`](implementations/bootstrap) | Bootstrap 5.3 grid, containers, responsive and spacing utilities |
| Bulma | [`implementations/bulma`](implementations/bulma) | Bulma 1.0 columns, containers, and responsive modifiers |

Each folder is independently previewable and carries its own local assets. Bootstrap and Bulma load their CSS through version-pinned jsDelivr links. Tailwind is compiled to a local static stylesheet.

## Run locally

Serve the project root so relative assets resolve:

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open one of:

- <http://127.0.0.1:8080/implementations/vanilla/>
- <http://127.0.0.1:8080/implementations/tailwind/>
- <http://127.0.0.1:8080/implementations/bootstrap/>
- <http://127.0.0.1:8080/implementations/bulma/>

To rebuild Tailwind after changing its markup or tokens:

```powershell
cd implementations/tailwind
npm ci
npm run build
```

## Assets

Product photos are local WebP copies of free-to-use Unsplash images. Their photographer/source pages and the original SVG illustrations are listed in [`assets/ASSETS.md`](assets/ASSETS.md).

## QA commands and evidence

With Node.js and Chrome installed, run:

```powershell
node qa/inspect.mjs
```

The script serves each track locally, inspects Chromium at 12 widths (320–1920 px), checks overflow, image loading, anchor targets, landmarks and the first keyboard tab stop, and writes screenshots plus a JSON/Markdown report under `screenshots/` and `reports/`.

The browser checks and Lighthouse snapshots are summarized in [`QA_REPORT.md`](QA_REPORT.md). Machine-readable browser and Lighthouse reports are stored under [`reports/`](reports/).

## Public submission links

No CodePen or StackBlitz project has been published. This workspace has no authenticated session for those platforms, so [`SUBMISSION.md`](SUBMISSION.md) records each track as `NOT_PUBLISHED` rather than inventing public URLs.

Four standalone CodePen Project imports are ready in [`CODEPEN_SETUP.md`](CODEPEN_SETUP.md) and [`codepen-workspaces/`](codepen-workspaces/). They contain only `index.html` and `style.css`; local images are embedded in the HTML.
