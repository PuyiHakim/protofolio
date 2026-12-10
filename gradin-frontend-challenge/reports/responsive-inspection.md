# Browser inspection summary

- Browser: Chrome/158.0.8127.38
- Run: 2026-11-24T08:58:20.213Z
- Widths: 320, 360, 375, 390, 414, 600, 768, 820, 1024, 1280, 1440, 1920 px
- Accessibility smoke checks: one H1, main/nav landmarks, skip link, image alternatives, internal anchor targets, and first keyboard tab stop.
- Screenshot set: `screenshots/<track>-<width>.png`; widths 390 and 1440 are full-page captures.

| Track | Widths inspected | Horizontal overflow | Broken images | Missing anchors | Browser errors |
|---|---:|---|---|---|---:|
| vanilla | 12/12 | None | None | None | 0 |
| tailwind | 12/12 | None | None | None | 0 |
| bootstrap | 12/12 | None | None | None | 0 |
| bulma | 12/12 | None | None | None | 0 |

The report covers Chromium only. Lighthouse scores are summarized in `../QA_REPORT.md`; axe-core, Firefox, and WebKit were not run.