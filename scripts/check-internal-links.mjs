import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const rootHtml = await readFile(path.join(dist, "index.html"), "utf8");
const baseMatch = rootHtml.match(/(?:src|href)="(\/[^"]*\/)assets\//);
const base = baseMatch?.[1] ?? "/";
const localOrigin = "https://local.invalid";

async function listHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await listHtmlFiles(fullPath)));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(fullPath);
  }
  return files;
}

async function exists(filePath) {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

function routeForHtml(filePath) {
  const relative = path.relative(dist, filePath).split(path.sep);
  if (relative.length === 1 && relative[0] === "index.html") return "/";
  return `/${relative.slice(0, -1).join("/")}`;
}

function localPathFor(url) {
  const pathname = decodeURIComponent(url.pathname);
  if (base !== "/") {
    const baseWithoutTrailingSlash = base.slice(0, -1);
    if (pathname === baseWithoutTrailingSlash || pathname === base) return "/";
    if (pathname.startsWith(base)) return `/${pathname.slice(base.length)}`;
  }
  return pathname || "/";
}

async function resolveTarget(localPath) {
  const relative = localPath.replace(/^\/+/, "");
  const direct = path.join(dist, relative);
  if (await exists(direct)) return direct;
  if (path.extname(relative)) return null;

  const candidates = relative
    ? [path.join(dist, relative, "index.html"), path.join(dist, `${relative}.html`)]
    : [path.join(dist, "index.html")];

  for (const candidate of candidates) {
    if (await exists(candidate)) return candidate;
  }
  return null;
}

const htmlFiles = await listHtmlFiles(dist);
const broken = [];
let checked = 0;

for (const sourceFile of htmlFiles) {
  const html = await readFile(sourceFile, "utf8");
  const currentRoute = routeForHtml(sourceFile);
  const currentUrl = new URL(
    `${base}${currentRoute === "/" ? "" : currentRoute.slice(1)}`,
    localOrigin,
  );
  const hrefMatches = html.matchAll(/\bhref\s*=\s*(["'])(.*?)\1/gi);

  for (const match of hrefMatches) {
    const href = match[2].trim();
    if (!href || href.startsWith("javascript:") || href.startsWith("data:")) continue;

    let url;
    try {
      url = new URL(href, currentUrl);
    } catch {
      broken.push({ source: currentRoute, href, reason: "invalid URL" });
      continue;
    }

    if (url.origin !== localOrigin) continue;
    checked += 1;
    const localPath = localPathFor(url);
    const targetFile = await resolveTarget(localPath);

    if (!targetFile) {
      broken.push({ source: currentRoute, href, reason: `missing target ${localPath}` });
      continue;
    }

    if (url.hash && targetFile.endsWith(".html")) {
      const fragment = decodeURIComponent(url.hash.slice(1));
      const targetHtml = await readFile(targetFile, "utf8");
      const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const idPattern = new RegExp(`(?:id|name)=(["'])${escaped}\\1`);
      if (!idPattern.test(targetHtml)) {
        broken.push({ source: currentRoute, href, reason: `missing #${fragment} in ${localPath}` });
      }
    }
  }
}

if (broken.length) {
  console.error(`[links] ${broken.length} broken internal link(s) across ${htmlFiles.length} HTML pages:`);
  for (const item of broken) {
    console.error(`- ${item.source}: ${item.href} — ${item.reason}`);
  }
  process.exitCode = 1;
} else {
  console.log(`[links] OK: ${checked} internal href(s) checked across ${htmlFiles.length} HTML pages; base ${base}`);
}
