import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(root, "codepen-workspaces");
const tracks = ["vanilla", "tailwind", "bootstrap", "bulma"];

function mimeType(filePath) {
  return path.extname(filePath).toLowerCase() === ".svg" ? "image/svg+xml" : "image/webp";
}

for (const track of tracks) {
  const sourceDir = path.join(root, "implementations", track);
  const outputDir = path.join(outputRoot, track);
  await mkdir(outputDir, { recursive: true });

  let html = await readFile(path.join(sourceDir, "index.html"), "utf8");
  html = html.replace(/<link\s+rel="preload"[^>]*>\s*/g, "");
  html = html.replace(/href="styles\.css"/g, 'href="style.css"');

  const localImages = [...html.matchAll(/(?:src|href)="((?:\.\.\/)*assets\/[^\"]+)"/g)];
  for (const match of localImages) {
    const relativePath = match[1];
    const assetPath = path.resolve(sourceDir, relativePath);
    const data = await readFile(assetPath);
    const dataUri = `data:${mimeType(assetPath)};base64,${data.toString("base64")}`;
    html = html.replaceAll(match[0], match[0].replace(relativePath, dataUri));
  }

  await writeFile(path.join(outputDir, "index.html"), html);
  await copyFile(path.join(sourceDir, "styles.css"), path.join(outputDir, "style.css"));
}

console.log(`Wrote CodePen Project imports for: ${tracks.join(", ")}`);
