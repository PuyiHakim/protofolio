# CodePen workspace setup

The PDF screenshot shows CodePen's **Project Editor**. Four self-contained Project imports are prepared in [`codepen-workspaces/`](codepen-workspaces/), one folder and ZIP per implementation.

## Import into the Project Editor

1. Extract the ZIP for the variant you want to publish.
2. Create a **new** CodePen Project. Open the extracted variant folder in File Explorer, select `index.html` and `style.css`, and drag both into the Project's root. In Chrome or Edge, CodePen also supports dragging a whole directory into a Project.
3. Confirm the live preview shows the ALIR page, save with the corresponding name below, and make sure the Project is public.
4. Repeat with a separate Project for each of the four tracks. Copy each saved Project URL into [`SUBMISSION.md`](SUBMISSION.md).

Use these names to keep the four submissions distinct: `ALIR — Vanilla CSS`, `ALIR — Tailwind CSS`, `ALIR — Bootstrap 5`, and `ALIR — Bulma`.

The two files are standalone: local SVG and WebP images are embedded in `index.html`, so there is no separate image upload step. Bootstrap and Bulma load their pinned CSS from jsDelivr and need an internet connection. The Tailwind CSS is already compiled to `style.css`.

CodePen's [Project file guide](https://blog.codepen.io/documentation/directories-and-files/) confirms directory drag-and-drop in Chrome or Edge. The imports avoid separate media uploads, which CodePen documents as a PRO feature for Projects. This bundle targets the Project Editor shown in the PDF; a standard Pen uses separate HTML/CSS/JS panels instead ([Pen Editor guide](https://blog.codepen.io/documentation/pen-editor/)).

The account session is not connected to this workspace, so the files are prepared for import but Projects have not been saved or published from the account.

## Prepared imports

| Track | Folder | ZIP |
|---|---|---|
| Vanilla CSS | [`codepen-workspaces/vanilla`](codepen-workspaces/vanilla) | [`vanilla.zip`](codepen-workspaces/vanilla.zip) |
| Tailwind CSS | [`codepen-workspaces/tailwind`](codepen-workspaces/tailwind) | [`tailwind.zip`](codepen-workspaces/tailwind.zip) |
| Bootstrap 5 | [`codepen-workspaces/bootstrap`](codepen-workspaces/bootstrap) | [`bootstrap.zip`](codepen-workspaces/bootstrap.zip) |
| Bulma | [`codepen-workspaces/bulma`](codepen-workspaces/bulma) | [`bulma.zip`](codepen-workspaces/bulma.zip) |

Local browser verification is recorded in [`reports/codepen-workspace-inspection.md`](reports/codepen-workspace-inspection.md), with full-page captures alongside it.
