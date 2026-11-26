# Test Frontend #2 — Login Modal

The PDF asks for this JSFiddle exercise in four approaches. The completed versions are:

| Approach | Local page | JavaScript |
| --- | --- | --- |
| Vanilla JavaScript | [`index.html`](index.html) | [`script.js`](script.js) |
| jQuery | [`jquery/index.html`](jquery/index.html) | [`jquery/script.js`](jquery/script.js) |
| Vue 3 | [`vue/index.html`](vue/index.html) | [`vue/script.js`](vue/script.js) |
| React | [`react/index.html`](react/index.html) | [`react/script.js`](react/script.js) |

Each version hides the modal on page load, opens it from Login, closes it from Batal, X, the backdrop, or Escape, clears both fields on every open, and animates the modal. Keyboard focus moves into the dialog, stays within it while open, and returns to Login after closing. The submit handler is intentionally a no-op because the exercise provides no authentication service.

## Run locally

Open a version's `index.html`. The jQuery, Vue, and React versions load their dependencies from a CDN, so they need an internet connection. All versions use the shared [`style.css`](style.css); Vue also needs [`vue/style.css`](vue/style.css) for its `<Transition>` animation.

## Move a version to JSFiddle

JSFiddle builds the document around your code panels, so paste only the page fragment into HTML (no `<!doctype>`, `<html>`, `<head>`, or `<body>` tags). Paste the JavaScript file into the JavaScript panel and the shared CSS into CSS. For Vue, append the rules from `vue/style.css` to the shared CSS. The standalone `index.html` files are for local preview; their relative stylesheet paths and script tags do not belong in the Fiddle panels.

- **Vanilla:** leave JavaScript set to No-Library.
- **jQuery:** add `https://code.jquery.com/jquery-4.1.0.min.js` under External Resources before running the JavaScript panel.
- **Vue:** add `https://unpkg.com/vue@3.5.46/dist/vue.global.prod.js` under External Resources before running the JavaScript panel.
- **React:** use [`react/fiddle.html`](react/fiddle.html) in the HTML panel and set JavaScript language to React. Add these two URLs, in order, through Resources → URL: `https://unpkg.com/react@18.3.1/umd/react.development.js` and `https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js`. Set the JavaScript **Load type** to **On DOM Ready** so `#root` exists before React renders. The React language setting transpiles JSX; do not add the local page's Babel or `script.js` script tags to the HTML panel.

The JSFiddle link in the PDF is the starter exercise; these local versions are ready to paste into separate fiddles and save under the user's account.
