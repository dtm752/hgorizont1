import { spawn, spawnSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const origin = "http://127.0.0.1:4173";
const baseUrl = new URL("/hgorizont1/", origin);
const artifactDir = join(process.cwd(), "artifacts", "browser-qa");
const failures = [];
const results = [];

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function findExecutable(candidates) {
  for (const candidate of candidates) {
    const result = spawnSync("which", [candidate], { encoding: "utf8" });
    if (result.status === 0 && result.stdout.trim()) return result.stdout.trim();
  }
  throw new Error(`Chromium executable not found. Checked: ${candidates.join(", ")}`);
}

async function waitFor(check, label, timeoutMs = 20000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const value = await check();
      if (value) return value;
    } catch {
      // The preview server or browser may still be starting.
    }
    await delay(250);
  }
  throw new Error(`Timed out waiting for ${label}`);
}

const preview = spawn(
  "npm",
  ["run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
  { stdio: "ignore" },
);

let chrome;
let socket;
let profile;
let nextId = 0;
const pending = new Map();
const eventHandlers = new Map();

function send(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

function onEvent(method, handler) {
  const handlers = eventHandlers.get(method) ?? [];
  handlers.push(handler);
  eventHandlers.set(method, handlers);
}

function waitForEvent(method, timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Timed out waiting for CDP event ${method}`)), timeoutMs);
    const handler = (params) => {
      clearTimeout(timer);
      const handlers = eventHandlers.get(method) ?? [];
      eventHandlers.set(method, handlers.filter((item) => item !== handler));
      resolve(params);
    };
    onEvent(method, handler);
  });
}

async function evaluate(expression, awaitPromise = false) {
  const response = await send("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true,
    userGesture: true,
  });
  if (response.exceptionDetails) {
    throw new Error(response.exceptionDetails.text ?? "Browser evaluation failed");
  }
  return response.result?.value;
}

async function setViewport(width, height) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 768,
    screenWidth: width,
    screenHeight: height,
  });
  await delay(150);
}

function makeUrl(path) {
  const relative = path === "/" ? "" : path.replace(/^\//, "");
  return new URL(relative, baseUrl).toString();
}

async function navigate(path) {
  const loaded = waitForEvent("Page.loadEventFired");
  await send("Page.navigate", { url: makeUrl(path) });
  await loaded;
  await evaluate(
    `(async () => {
      await document.fonts.ready;
      for (const image of document.querySelectorAll('img[loading="lazy"]')) image.loading = "eager";
      await Promise.all(Array.from(document.images, (image) => new Promise((resolve) => {
        if (image.complete) return resolve();
        const finish = () => resolve();
        image.addEventListener("load", finish, { once: true });
        image.addEventListener("error", finish, { once: true });
        setTimeout(finish, 7000);
      })));
      return true;
    })()`,
    true,
  );
  await delay(250);
}

async function inspectPage(path, width, height, screenshot = true) {
  await setViewport(width, height);
  const data = await evaluate(`(() => {
    const root = document.documentElement;
    const body = document.body;
    const links = Array.from(document.querySelectorAll("a[href]"));
    const nav = document.querySelector('header nav:not(#mobile-nav)');
    return {
      title: document.title,
      h1: document.querySelector("main h1")?.textContent?.trim() ?? null,
      viewportWidth: window.innerWidth,
      documentWidth: Math.max(root.scrollWidth, body.scrollWidth),
      horizontalOverflow: Math.max(root.scrollWidth, body.scrollWidth) > window.innerWidth + 1,
      brokenImages: Array.from(document.images)
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src),
      emptyLinks: links
        .filter((link) => !link.getAttribute("href") || ["#", "javascript:void(0)"].includes(link.getAttribute("href")))
        .map((link) => link.textContent?.trim() || "(без подписи)"),
      linkCount: links.length,
      buttonCount: document.querySelectorAll("button").length,
      formCount: document.forms.length,
      phoneLinks: document.querySelectorAll('a[href^="tel:"]').length,
      vkLinks: document.querySelectorAll('a[href*="vk.ru"]').length,
      desktopNavDisplay: nav ? getComputedStyle(nav).display : "missing",
      desktopNavLinks: nav ? Array.from(nav.querySelectorAll("a")).map((link) => ({
        label: link.textContent?.replace(/\s+/g, " ").trim(),
        href: link.getAttribute("href"),
        current: link.getAttribute("aria-current"),
        rect: (() => { const r = link.getBoundingClientRect(); return { left: r.left, right: r.right }; })(),
      })) : [],
      contactCtaInPrimaryNav: Array.from(nav?.querySelectorAll("a") ?? [])
        .some((link) => /Связаться|Контакты/.test(link.textContent ?? "")),
    };
  })()`);

  const name = path === "/" ? "home" : path.slice(1).replaceAll("/", "-");
  if (screenshot) {
    const capture = await send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    });
    await writeFile(join(artifactDir, `${name}-${width}x${height}.png`), Buffer.from(capture.data, "base64"));
  }

  const entry = { path, width, height, ...data };
  results.push(entry);
  assert(Boolean(data.h1), `Missing H1: ${path} at ${width}x${height}`);
  assert(!data.horizontalOverflow, `Horizontal overflow: ${path} at ${width}x${height} (${data.documentWidth}px)`);
  assert(data.brokenImages.length === 0, `Broken images: ${path} at ${width}x${height}: ${data.brokenImages.join(", ")}`);
  assert(data.emptyLinks.length === 0, `Empty links: ${path} at ${width}x${height}: ${data.emptyLinks.join(", ")}`);
  assert(!data.contactCtaInPrimaryNav, `Contact CTA leaked into primary navigation: ${path}`);
  if (["/gory", "/reki", "/lyudi", "/guide"].includes(path)) {
    assert(data.desktopNavLinks.some((link) => link.current === "page" && link.href?.endsWith(path)), `Desktop active state missing for ${path}`);
  }
  return data;
}

async function testNavigation() {
  await navigate("/");
  await setViewport(1366, 768);
  const desktop = await evaluate(`(() => {
    const nav = document.querySelector('header nav:not(#mobile-nav)');
    const links = Array.from(nav?.querySelectorAll("a") ?? []);
    const expected = ["/gory", "/reki", "/lyudi", "/guide"];
    return {
      count: links.length,
      hrefs: links.map((link) => new URL(link.href).pathname.replace("/hgorizont1", "")),
      labels: links.map((link) => link.textContent?.replace(/\s+/g, " ").trim()),
      overlap: links.some((link, index) => index > 0 &&
        links[index - 1].getBoundingClientRect().right > link.getBoundingClientRect().left + 1),
      expected,
    };
  })()`);
  assert(desktop.count === 4, `Desktop navigation should contain four Russian directions; got ${desktop.count}`);
  assert(JSON.stringify(desktop.hrefs) === JSON.stringify(desktop.expected), `Unexpected desktop navigation destinations: ${desktop.hrefs.join(", ")}`);
  assert(!desktop.overlap, "Desktop navigation items overlap at 1366x768");

  const desktopClick = await evaluate(`(() => {
    const link = document.querySelector('header nav:not(#mobile-nav) a[href$="/gory"]');
    if (!link) return false;
    link.click();
    return true;
  })()`);
  assert(desktopClick, "Could not click desktop Mountains navigation item");
  await waitFor(() => evaluate('location.pathname.endsWith("/gory")'), "desktop route navigation");

  await navigate("/");
  await setViewport(390, 844);
  const mobile = await evaluate(`(() => {
    const button = document.querySelector('header button[aria-controls="mobile-nav"]');
    if (!button) return { found: false };
    button.click();
    const nav = document.querySelector("#mobile-nav");
    return {
      found: true,
      expanded: button.getAttribute("aria-expanded"),
      hrefs: Array.from(nav?.querySelectorAll("a") ?? [])
        .filter((link) => ["/gory", "/reki", "/lyudi", "/guide"].some((path) => link.href.endsWith(path)))
        .map((link) => new URL(link.href).pathname.replace("/hgorizont1", "")),
    };
  })()`);
  await delay(150);
  assert(mobile.found && mobile.expanded === "true", "Mobile navigation did not open");
  assert(JSON.stringify(mobile.hrefs) === JSON.stringify(["/gory", "/reki", "/lyudi", "/guide"]), `Mobile navigation destinations mismatch: ${mobile.hrefs?.join(", ")}`);

  const mobileClick = await evaluate(`(() => {
    const link = document.querySelector('#mobile-nav a[href$="/reki"]');
    if (!link) return false;
    link.click();
    return true;
  })()`);
  assert(mobileClick, "Could not click mobile Rivers navigation item");
  await waitFor(() => evaluate('location.pathname.endsWith("/reki")'), "mobile route navigation");

  for (const [path, href] of [["/gory", "/gory"], ["/reki", "/reki"], ["/lyudi", "/lyudi"], ["/guide", "/guide"]]) {
    await navigate(path);
    await setViewport(390, 844);
    const active = await evaluate(`(() => {
      const button = document.querySelector('header button[aria-controls="mobile-nav"]');
      button?.click();
      return Array.from(document.querySelectorAll('#mobile-nav a[aria-current="page"]'))
        .some((link) => link.href.endsWith(${JSON.stringify(href)}));
    })()`);
    assert(active, `Mobile active state missing for ${path}`);
  }

  await navigate("/gory");
  await setViewport(1366, 768);
  const contactCta = await evaluate(`(() => {
    const link = document.querySelector('header a[href$="#contacts"]');
    if (!link) return false;
    link.click();
    return true;
  })()`);
  assert(contactCta, "Header contact CTA is missing");
  await waitFor(() => evaluate('location.hash === "#contacts"'), "header contact CTA navigation");
  assert(await evaluate('document.querySelector("#contacts") !== null'), "Header contact CTA target is missing");

  await navigate("/en");
  await setViewport(1366, 768);
  const english = await evaluate(`(() => {
    const links = Array.from(document.querySelectorAll('header nav:not(#mobile-nav) a'));
    return {
      count: links.length,
      labels: links.map((link) => link.textContent?.replace(/\s+/g, " ").trim()),
      hrefs: links.map((link) => link.getAttribute("href")),
    };
  })()`);
  assert(english.count === 3, `English navigation changed unexpectedly: ${english.count} links`);
  assert(english.labels.some((label) => label.includes("Mountains · Rivers")), "English Mountains · Rivers item missing");
  assert(english.labels.some((label) => label.includes("People")), "English People item missing");
  assert(english.labels.some((label) => label.includes("Team")), "English Team item missing");
}

async function testContactActions() {
  await navigate("/booking");
  await setViewport(390, 844);
  const contacts = await evaluate(`(() => ({
    forms: document.forms.length,
    phones: Array.from(document.querySelectorAll('a[href^="tel:"]')).map((link) => link.getAttribute("href")),
    vk: Array.from(document.querySelectorAll('a[href*="vk.ru"]')).map((link) => link.getAttribute("href")),
    hasNoWebFormNotice: document.body.innerText.includes("На сайте нет веб-форм для отправки заявок"),
    hasNoOnlinePaymentNotice: document.body.innerText.includes("Сайт не принимает онлайн-оплату"),
  }))()`);
  assert(contacts.forms === 0, `Unexpected web form on booking page: ${contacts.forms}`);
  assert(contacts.phones.length >= 2, "Booking page is missing direct telephone links");
  assert(contacts.vk.some((url) => url.includes("vk.ru/ivaniutaandrei")), "Booking page is missing the organizer's VK link");
  assert(contacts.hasNoWebFormNotice, "Booking page does not explain direct contact instead of web forms");
  assert(contacts.hasNoOnlinePaymentNotice, "Booking page does not explain that online payment is unavailable");
}

async function main() {
  await mkdir(artifactDir, { recursive: true });
  const chromePath = findExecutable(process.env.CHROME_BIN ? [process.env.CHROME_BIN] : ["google-chrome", "chromium", "chromium-browser"]);
  profile = await mkdtemp(join(tmpdir(), "hgorizont-browser-qa-"));

  await waitFor(async () => {
    const response = await fetch(baseUrl);
    return response.ok;
  }, "Vite preview server");

  chrome = spawn(chromePath, [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--disable-background-networking",
    "--disable-extensions",
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-debugging-port=9222",
    "--remote-allow-origins=*",
    `--user-data-dir=${profile}`,
    "about:blank",
  ], { stdio: "ignore" });

  await waitFor(async () => {
    const response = await fetch("http://127.0.0.1:9222/json/version");
    return response.ok;
  }, "Chromium DevTools endpoint");

  const targetResponse = await fetch("http://127.0.0.1:9222/json/new?about:blank", { method: "PUT" });
  if (!targetResponse.ok) throw new Error("Could not create a Chromium page target");
  const target = await targetResponse.json();

  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data.toString());
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result ?? {});
    } else if (message.method) {
      for (const handler of eventHandlers.get(message.method) ?? []) handler(message.params ?? {});
    }
  });

  await send("Page.enable");
  await send("Runtime.enable");
   const pages = [
    "/", "/gory", "/reki", "/lyudi", "/marshruty", "/programmy",
    "/podrostki", "/komandnye-programmy", "/guide", "/kyrgyzstan",
    "/napravleniya", "/booking",
  ];
  for (const path of pages) {
    for (const [width, height] of [[390, 844], [1366, 768]]) {
      await navigate(path);
      await inspectPage(path, width, height);
    }
  }

  await navigate("/");
  for (const [width, height] of [[360, 800], [1440, 900], [1920, 1080], [2560, 1440]]) {
    await inspectPage("/", width, height);
  }

  await testNavigation();
  await testContactActions();

  const report = {
    baseUrl: baseUrl.toString(),
    browser: chromePath,
    pagesChecked: pages.length,
    screenshots: results.length,
    viewportWidths: [360, 390, 1366, 1440, 1920, 2560],
    checks: {
      horizontalOverflow: "checked on every page and viewport",
      images: "all eagerly loaded page images checked",
      navigation: "desktop, mobile, active states, and English menu",
      contactActions: "phone and VK links; no web form or online payment",
      internalLinks: "also checked by the existing check:links step",
    },
    results,
    failures,
  };
  await writeFile(join(artifactDir, "report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    pagesChecked: report.pagesChecked,
    screenshots: report.screenshots,
    viewportWidths: report.viewportWidths,
    failures: report.failures,
    artifactDir,
  }, null, 2));

  if (failures.length) process.exitCode = 1;
}

try {
  await main();
} finally {
  if (socket?.readyState === WebSocket.OPEN) socket.close();
  if (chrome && !chrome.killed) chrome.kill("SIGTERM");
  if (preview && !preview.killed) preview.kill("SIGTERM");
  if (profile) await rm(profile, { recursive: true, force: true });
}
