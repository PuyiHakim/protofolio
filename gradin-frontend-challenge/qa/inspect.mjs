import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(root, "screenshots");
const profileDir = path.join(root, "qa", "chrome-profile-inspection");
const port = 8090;
const debugPort = 9239;
const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const viewports = [320, 360, 375, 390, 414, 600, 768, 820, 1024, 1280, 1440, 1920];
const screenshotWidths = new Set([320, 390, 768, 1024, 1440, 1920]);
const tracks = ["vanilla", "tailwind", "bootstrap", "bulma"];
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, `http://127.0.0.1:${port}`).pathname);
    let filePath = path.resolve(root, `.${pathname}`);
    const relativePath = path.relative(root, filePath);
    if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    if (pathname.endsWith("/")) filePath = path.join(filePath, "index.html");
    const content = await readFile(filePath);
    response.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] ?? "application/octet-stream" });
    response.end(content);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

await mkdir(outputDir, { recursive: true });
await mkdir(profileDir, { recursive: true });
await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(port, "127.0.0.1", resolve);
});

const chrome = spawn(chromePath, [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--no-first-run",
  "--disable-default-apps",
  `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${profileDir}`,
  "about:blank",
], { stdio: "ignore", windowsHide: true });

let browserVersion;
for (let attempt = 0; attempt < 60; attempt += 1) {
  try {
    const response = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
    browserVersion = await response.json();
    break;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
}
if (!browserVersion) throw new Error("Chrome DevTools did not start on the expected port.");

let sequence = 0;
async function createPage(url) {
  const response = await fetch(`http://127.0.0.1:${debugPort}/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
  const target = await response.json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  const listeners = new Set();
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (message.id && pending.has(message.id)) {
      const entry = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) entry.reject(new Error(message.error.message));
      else entry.resolve(message.result);
      return;
    }
    for (const listener of listeners) listener(message);
  });
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  function send(method, params = {}) {
    const id = ++sequence;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }

  function on(listener) { listeners.add(listener); return () => listeners.delete(listener); }
  return { socket, send, on, targetId: target.id };
}

function waitForEvent(page, method, timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => { unsubscribe(); reject(new Error(`Timed out waiting for ${method}`)); }, timeoutMs);
    const unsubscribe = page.on((message) => {
      if (message.method === method) {
        clearTimeout(timeout);
        unsubscribe();
        resolve(message.params);
      }
    });
  });
}

async function evaluate(page, expression, awaitPromise = false) {
  const result = await page.send("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true,
    userGesture: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result?.value;
}

async function navigate(page, url) {
  const loaded = waitForEvent(page, "Page.loadEventFired");
  await page.send("Page.navigate", { url });
  await loaded;
  await evaluate(page, `new Promise(resolve => {
    const images = [...document.images];
    images.forEach(image => image.loading = 'eager');
    const finish = () => resolve(true);
    Promise.all(images.map(image => image.complete ? Promise.resolve() : new Promise(done => {
      image.addEventListener('load', done, { once: true });
      image.addEventListener('error', done, { once: true });
    }))).then(finish);
    setTimeout(finish, 7000);
  }).then(() => Promise.all([...document.images].map(image => image.decode().catch(() => undefined))))`, true);
}

async function saveScreenshot(page, filePath, fullPage = false) {
  let clip;
  if (fullPage) {
    const metrics = await page.send("Page.getLayoutMetrics");
    const size = metrics.cssContentSize ?? metrics.contentSize;
    clip = { x: 0, y: 0, width: Math.ceil(size.width), height: Math.ceil(size.height), scale: 1 };
  }
  const result = await page.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: fullPage,
    ...(clip ? { clip } : {}),
  });
  await writeFile(filePath, Buffer.from(result.data, "base64"));
}

const report = {
  date: new Date().toISOString(),
  browser: browserVersion.Browser,
  viewports,
  tracks: {},
  codepenImports: {},
};

try {
  for (const track of tracks) {
    const url = `http://127.0.0.1:${port}/implementations/${track}/`;
    const page = await createPage(url);
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    await page.send("Network.enable");
    await page.send("Log.enable");
    const browserErrors = [];
    const failedRequests = [];
    page.on((message) => {
      if (message.method === "Runtime.exceptionThrown") browserErrors.push(message.params.exceptionDetails.text);
      if (message.method === "Log.entryAdded" && message.params.entry.level === "error") browserErrors.push(message.params.entry.text);
      if (message.method === "Network.loadingFailed") failedRequests.push({ requestId: message.params.requestId, error: message.params.errorText });
    });

    const checks = [];
    for (const width of viewports) {
      const height = width < 600 ? 844 : width < 900 ? 1024 : 1000;
      await page.send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width <= 760,
        screenWidth: width,
        screenHeight: height,
      });
      await navigate(page, url);
      await evaluate(page, "window.scrollTo(0, 0)");
      const result = await evaluate(page, `(() => {
        const root = document.documentElement;
        const headings = [...document.querySelectorAll('h1')];
        const images = [...document.images].map(image => ({src: image.getAttribute('src'), loaded: image.complete && image.naturalWidth > 0, alt: image.getAttribute('alt')}));
        const anchors = [...document.querySelectorAll('a[href^="#"]')];
        const missingAnchors = anchors.filter(anchor => !document.getElementById(decodeURIComponent(anchor.hash.slice(1)))).map(anchor => anchor.hash);
        const menu = document.querySelector('.menu-mark');
        return {
          viewport: innerWidth,
          documentWidth: root.scrollWidth,
          horizontalOverflow: root.scrollWidth > innerWidth,
          h1Count: headings.length,
          mainLandmark: Boolean(document.querySelector('main')),
          navLandmark: Boolean(document.querySelector('nav[aria-label]')),
          skipLink: Boolean(document.querySelector('a[href="#main"]')),
          missingAnchorTargets: [...new Set(missingAnchors)],
          brokenImages: images.filter(image => !image.loaded).map(image => image.src),
          imagesWithoutAlt: images.filter(image => image.alt === null).map(image => image.src),
          menuDisplay: menu ? getComputedStyle(menu).display : 'missing',
          sectionCount: document.querySelectorAll('main > section').length,
          pageHeight: root.scrollHeight
        };
      })()`);
      checks.push(result);

      if (width === 390) {
        await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
        await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
        result.firstTabTarget = await evaluate(page, "({tag: document.activeElement.tagName, href: document.activeElement.getAttribute('href'), text: document.activeElement.textContent.trim()})");
        result.firstTabTargetIsSkipLink = result.firstTabTarget?.href === "#main";
        result.anchorClickWorks = await evaluate(page, `(() => { const anchor = document.querySelector('a[href="#produk"]'); anchor.click(); return location.hash === '#produk'; })()`);
        await evaluate(page, "history.replaceState(null, '', location.pathname); window.scrollTo(0, 0)");
      }

      if (screenshotWidths.has(width)) {
        const screenshotPath = path.join(outputDir, `${track}-${width}.png`);
        await saveScreenshot(page, screenshotPath, width === 390 || width === 1440);
        result.screenshot = screenshotPath;
      }
    }
    report.tracks[track] = { checks, browserErrors, failedRequests };
    page.socket.close();
    await fetch(`http://127.0.0.1:${debugPort}/json/close/${page.targetId}`);
  }

  for (const track of tracks) {
    const url = `http://127.0.0.1:${port}/codepen-workspaces/${track}/`;
    const page = await createPage(url);
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    await page.send("Network.enable");
    await page.send("Log.enable");
    const browserErrors = [];
    const failedRequests = [];
    page.on((message) => {
      if (message.method === "Runtime.exceptionThrown") browserErrors.push(message.params.exceptionDetails.text);
      if (message.method === "Log.entryAdded" && message.params.entry.level === "error") browserErrors.push(message.params.entry.text);
      if (message.method === "Network.loadingFailed") failedRequests.push({ requestId: message.params.requestId, error: message.params.errorText });
    });

    const checks = [];
    for (const width of [320, 390, 1440]) {
      const height = width < 600 ? 844 : 1000;
      await page.send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width <= 760,
        screenWidth: width,
        screenHeight: height,
      });
      await navigate(page, url);
      const result = await evaluate(page, `(() => {
        const root = document.documentElement;
        const images = [...document.images];
        const anchors = [...document.querySelectorAll('a[href^="#"]')];
        const missingAnchors = anchors.filter(anchor => !document.getElementById(decodeURIComponent(anchor.hash.slice(1)))).map(anchor => anchor.hash);
        const stylesheets = [...document.styleSheets].map(sheet => sheet.href).filter(Boolean);
        return {
          viewport: innerWidth,
          horizontalOverflow: root.scrollWidth > innerWidth,
          h1Count: document.querySelectorAll('h1').length,
          imageCount: images.length,
          brokenImages: images.filter(image => !image.complete || image.naturalWidth === 0).map(image => image.currentSrc.slice(0, 80)),
          embeddedImages: images.filter(image => image.currentSrc.startsWith('data:image/')).length,
          missingAnchorTargets: [...new Set(missingAnchors)],
          localStylesheetLoaded: stylesheets.some(href => href.endsWith('/style.css')),
          frameworkStylesheetLoaded: stylesheets.some(href => href.includes('cdn.jsdelivr.net')),
          pageHeight: root.scrollHeight
        };
      })()`);
      checks.push(result);

      if (width === 1440) {
        const screenshotPath = path.join(root, "reports", `codepen-export-${track}-full.png`);
        await saveScreenshot(page, screenshotPath, true);
        result.screenshot = screenshotPath;
      }
    }
    report.codepenImports[track] = { checks, browserErrors, failedRequests };
    page.socket.close();
    await fetch(`http://127.0.0.1:${debugPort}/json/close/${page.targetId}`);
  }
} finally {
  try { await fetch(`http://127.0.0.1:${debugPort}/json/version`); } catch {}
  chrome.kill();
  server.close();
}

const reportDir = path.join(root, "reports");
await mkdir(reportDir, { recursive: true });
await writeFile(path.join(reportDir, "responsive-inspection.json"), JSON.stringify(report, null, 2));
await writeFile(path.join(reportDir, "codepen-workspace-inspection.json"), JSON.stringify({
  date: report.date,
  browser: report.browser,
  imports: report.codepenImports,
}, null, 2));
const summary = tracks.map(track => {
  const checks = report.tracks[track].checks;
  const overflows = checks.filter(check => check.horizontalOverflow).map(check => check.viewport);
  const brokenImages = [...new Set(checks.flatMap(check => check.brokenImages))];
  const missingAnchors = [...new Set(checks.flatMap(check => check.missingAnchorTargets))];
  return `| ${track} | ${checks.length}/${viewports.length} | ${overflows.length ? overflows.join(", ") : "None"} | ${brokenImages.length ? brokenImages.join(", ") : "None"} | ${missingAnchors.length ? missingAnchors.join(", ") : "None"} | ${report.tracks[track].browserErrors.length} |`;
});
const markdown = [
  "# Browser inspection summary",
  "",
  `- Browser: ${browserVersion.Browser}`,
  `- Run: ${report.date}`,
  `- Widths: ${viewports.join(", ")} px` ,
  "- Accessibility smoke checks: one H1, main/nav landmarks, skip link, image alternatives, internal anchor targets, and first keyboard tab stop.",
  "- Screenshot set: `screenshots/<track>-<width>.png`; widths 390 and 1440 are full-page captures.",
  "",
  "| Track | Widths inspected | Horizontal overflow | Broken images | Missing anchors | Browser errors |",
  "|---|---:|---|---|---|---:|",
  ...summary,
  "",
  "The report covers Chromium only. Lighthouse scores are summarized in `../QA_REPORT.md`; axe-core, Firefox, and WebKit were not run.",
].join("\n");
await writeFile(path.join(reportDir, "responsive-inspection.md"), markdown);
const importSummary = tracks.map(track => {
  const checks = report.codepenImports[track].checks;
  const overflows = checks.filter(check => check.horizontalOverflow).map(check => check.viewport);
  const brokenImages = [...new Set(checks.flatMap(check => check.brokenImages))];
  const localStylesheetMisses = checks.filter(check => !check.localStylesheetLoaded).map(check => check.viewport);
  const frameworkExpected = ["bootstrap", "bulma"].includes(track);
  const frameworkMisses = frameworkExpected ? checks.filter(check => !check.frameworkStylesheetLoaded).map(check => check.viewport) : [];
  return `| ${track} | ${checks.map(check => check.viewport).join(", ")} | ${overflows.length ? overflows.join(", ") : "None"} | ${brokenImages.length ? brokenImages.join(", ") : "None"} | ${localStylesheetMisses.length ? localStylesheetMisses.join(", ") : "None"} | ${frameworkExpected ? (frameworkMisses.length ? frameworkMisses.join(", ") : "Loaded") : "N/A"} | ${report.codepenImports[track].browserErrors.length} |`;
});
const importMarkdown = [
  "# CodePen Project import inspection",
  "",
  `- Browser: ${report.browser}`,
  `- Run: ${report.date}`,
  "- Prepared import packages were loaded from the local workspace at 320, 390, and 1440 px.",
  "- The 1440 px screenshots are full-page captures in this folder.",
  "",
  "| Track | Widths | Horizontal overflow | Broken images | Local stylesheet misses | Framework stylesheet | Browser errors |",
  "|---|---|---|---|---|---|---:|",
  ...importSummary,
  "",
  "This verifies the local import files only; nothing was uploaded to or saved in CodePen.",
].join("\n");
await writeFile(path.join(reportDir, "codepen-workspace-inspection.md"), importMarkdown);
console.log(markdown);
