import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const baseUrl = (process.env.SITE_PREVIEW_URL ?? "http://127.0.0.1:4173/hgorizont1/").replace(/\/?$/, "/");
const outputDir = path.resolve("artifacts/visual-audit");
const routes = [
  { path: "", name: "home" },
  { path: "en", name: "home-en", lang: "en" },
  { path: "gory", name: "gory" },
  { path: "reki", name: "reki" },
  { path: "lyudi", name: "lyudi" },
  { path: "marshruty", name: "marshruty" },
  { path: "programmy", name: "programmy" },
  { path: "podrostki", name: "obshchiy-marshrut" },
  { path: "komandnye-programmy", name: "team-programmes" },
  { path: "guide", name: "about" },
  { path: "kyrgyzstan", name: "kyrgyzstan" },
  { path: "napravleniya", name: "directions-overview" },
  { path: "booking", name: "booking" },
  { path: "inogorodnim", name: "visitors" },
  { path: "zima", name: "winter" },
];
const viewports = [
  { name: "360x800", width: 360, height: 800 },
  { name: "390x844", width: 390, height: 844 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1280x900", width: 1280, height: 900 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "2560x1440", width: 2560, height: 1440 },
];

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];
const failures = [];

try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });

    for (const route of routes) {
      const page = await context.newPage();
      const pageErrors = [];
      page.on("pageerror", (error) => pageErrors.push(error.message));
      page.on("requestfailed", (request) => {
        if (request.resourceType() === "image") {
          pageErrors.push("image request failed: " + request.url());
        } else if (request.url().includes("/assets/") && /\.(css|js|mjs)(\?|$)/.test(request.url())) {
          pageErrors.push("asset request failed: " + request.url());
        }
      });
      const url = new URL(route.path, baseUrl).toString();
      const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.locator("main h1").first().waitFor({ state: "visible", timeout: 15000 });
      await page.evaluate(() => document.fonts.ready.then(() => true));
      await page.waitForTimeout(350);

      const layout = await page.evaluate(() => {
        const doc = document.documentElement;
        const header = document.querySelector("header");
        const desktopNav = header?.querySelector('nav[aria-label="Основная навигация"]:not(#mobile-nav)');
        const navLinks = desktopNav ? [...desktopNav.querySelectorAll("a")] : [];
        const rects = navLinks.map((link) => {
          const rect = link.getBoundingClientRect();
          return { left: rect.left, right: rect.right };
        });
        const overlaps = rects.slice(1).some((rect, index) => rect.left < rects[index].right - 1);
        return {
          title: document.title,
          heading: document.querySelector("main h1")?.textContent?.trim() ?? "",
          stylesheets: document.styleSheets.length,
          viewportWidth: doc.clientWidth,
          documentWidth: doc.scrollWidth,
          horizontalOverflow: doc.scrollWidth > doc.clientWidth + 1,
          desktopNavVisible: desktopNav ? getComputedStyle(desktopNav).display !== "none" : false,
          desktopNavLinks: navLinks.length,
          desktopNavOverlaps: overlaps,
          desktopDetail: (() => {
            const detail = header?.querySelector("nav:not(#mobile-nav) a > .site-header__nav-detail");
            return detail ? {
              fontDisplay: detail.classList.contains("font-display"),
              fontSize: getComputedStyle(detail).fontSize,
              fontFamily: getComputedStyle(detail).fontFamily,
              expectedFontFamily: getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim(),
            } : null;
          })(),
          logoLoaded: (header?.querySelector("img"))?.naturalWidth > 0,
        };
      });

      const errors = [];
      if (!response || response.status() >= 400) errors.push(`document status ${response?.status() ?? "no response"}`);
      if (!layout.heading) errors.push("missing visible H1");
      if (layout.stylesheets === 0) errors.push("site stylesheet did not load");
      if (layout.horizontalOverflow) errors.push(`horizontal overflow: ${layout.documentWidth}px > ${layout.viewportWidth}px`);
      if (!layout.logoLoaded) errors.push("header logo did not load");
      const quoteAudit = await page.evaluate(async () => {
        const header = document.querySelector("header.site-header");
        const mainRow = header?.querySelector("[data-header-main]");
        const strip = header?.querySelector("[data-header-quote-strip]");
        const quote = strip?.querySelector("[data-header-quote]");
        const location = strip?.querySelector("[data-header-location]");
        const quoteText = quote?.textContent?.replace(/\\s+/g, " ").trim() ?? "";
        const quoteRectBeforeScroll = quote?.getBoundingClientRect();
        const stripRectBeforeScroll = strip?.getBoundingClientRect();
        const stripStyle = strip ? getComputedStyle(strip) : null;
        const quoteStyle = quote ? getComputedStyle(quote) : null;
        const locationVisible = location ? getComputedStyle(location).display !== "none" : false;
        const quoteFits = Boolean(
          quoteRectBeforeScroll && stripRectBeforeScroll &&
          quoteRectBeforeScroll.left >= stripRectBeforeScroll.left - 1 &&
          quoteRectBeforeScroll.right <= stripRectBeforeScroll.right + 1 &&
          quote && quote.scrollWidth <= quote.clientWidth + 1
        );
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const targetScroll = Math.min(500, maxScroll);
        window.scrollTo({ top: targetScroll, behavior: "instant" });
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const scrolledY = window.scrollY;
        const headerRect = header?.getBoundingClientRect();
        const stripRect = strip?.getBoundingClientRect();
        const quoteRect = quote?.getBoundingClientRect();
        const stickyVisible = Boolean(
          header && strip && quote && getComputedStyle(header).position === "sticky" &&
          headerRect && stripRect && quoteRect &&
          headerRect.top >= -1 && headerRect.top <= 1 &&
          stripRect.top >= headerRect.top &&
          stripRect.bottom <= headerRect.bottom &&
          stripRect.bottom > 0 &&
          quoteRect.top >= stripRect.top &&
          quoteRect.bottom <= stripRect.bottom &&
          quoteRect.bottom > 0
        );
        const duplicateInMain = Boolean(
          quoteText && [...document.querySelectorAll("main")].some((main) => main.textContent?.includes(quoteText))
        );
        const backgroundColor = stripStyle?.backgroundColor ?? "";
        const quoteColor = quoteStyle?.color ?? "";
        return {
          text: quoteText,
          lang: quote?.getAttribute("lang") ?? "",
          quoteCount: document.querySelectorAll("[data-header-quote]").length,
          stripFollowsMain: Boolean(mainRow && strip?.previousElementSibling === mainRow),
          stripHasHistoricalClasses: Boolean(
            strip?.classList.contains("bg-graphite-deep") &&
            strip?.classList.contains("border-t") &&
            strip?.classList.contains("border-graphite/15")
          ),
          quoteHasContrast: Boolean(
            quote?.classList.contains("text-graphite-foreground") &&
            backgroundColor &&
            backgroundColor !== "rgba(0, 0, 0, 0)" &&
            quoteColor !== backgroundColor
          ),
          quoteFits,
          duplicateInMain,
          locationText: location?.textContent?.trim() ?? "",
          locationVisible,
          maxScroll,
          scrolledY,
          stickyVisible: stickyVisible && (maxScroll < 50 || scrolledY >= Math.min(100, maxScroll) - 1),
        };
      });
      const expectedQuote = route.lang === "en"
        ? '"The world has a way of expanding" — Reinhold Messner, Crystal Horizon'
        : "«Мир имеет свойство раздвигаться» — Райнхольд Месснер, «Хрустальный горизонт»";
      const expectedLocation = route.lang === "en"
        ? "Beloretsk · Southern Urals"
        : "Белорецк · Южный Урал";
      if (quoteAudit.text !== expectedQuote) errors.push("header Messner quote is missing, untranslated, or changed");
      if (quoteAudit.lang !== (route.lang ?? "ru")) errors.push("header quote lang does not match the page language");
      if (quoteAudit.quoteCount !== 1) errors.push(`expected one header quote, got ${quoteAudit.quoteCount}`);
      if (!quoteAudit.stripFollowsMain) errors.push("dark quote strip must immediately follow the main header row");
      if (!quoteAudit.stripHasHistoricalClasses) errors.push("quote strip lost its original graphite background or top border");
      if (!quoteAudit.quoteHasContrast) errors.push("quote text does not contrast with the graphite strip");
      if (!quoteAudit.quoteFits) errors.push("quote text overflows its strip");
      if (quoteAudit.duplicateInMain) errors.push("duplicate Messner quote found in page content");
      if (quoteAudit.locationText !== expectedLocation) errors.push("header location is missing or untranslated");
      if (viewport.width >= 1024 && !quoteAudit.locationVisible) errors.push("header location should be visible on large screens");
      if (viewport.width < 1024 && quoteAudit.locationVisible) errors.push("header location should be hidden below the large breakpoint");
      if (!quoteAudit.stickyVisible) errors.push("both header rows and the quote must remain visible after scrolling");

      if (
        ["home", "gory"].includes(route.name) &&
        ["390x844", "1440x900"].includes(viewport.name)
      ) {
        await page.screenshot({
          path: path.join(outputDir, `${viewport.name}-${route.name}-scrolled-header-quote.jpg`),
          type: "jpeg",
          quality: 88,
          fullPage: false,
        });
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));

      if (layout.desktopNavVisible && layout.desktopNavLinks !== 4) errors.push(`expected 4 desktop navigation links, got ${layout.desktopNavLinks}`);
      if (layout.desktopNavVisible && layout.desktopNavOverlaps) errors.push("desktop navigation items overlap");
      if (layout.desktopNavVisible && route.lang !== "en") {
        if (!layout.desktopDetail?.fontDisplay || layout.desktopDetail?.fontFamily !== layout.desktopDetail?.expectedFontFamily) errors.push("Russian desktop navigation captions must use the reference Cormorant display face");
        if (layout.desktopDetail?.fontSize !== "14px") errors.push(`Russian desktop navigation captions should be 14px, got ${layout.desktopDetail?.fontSize}`);
      }
      if (route.name === "booking") {
        const contacts = await page.evaluate(() => ({
          phone: document.querySelectorAll('a[href^="tel:"]').length,
          vk: document.querySelectorAll('a[href^="https://vk.ru/"]').length,
          forms: document.querySelectorAll("form").length,
        }));
        if (contacts.phone < 1) errors.push("booking page has no working telephone link");
        if (contacts.vk < 1) errors.push("booking page has no VK contact link");
        if (contacts.forms !== 0) errors.push("unexpected online form; this site is intentionally direct-contact only");
      }
      if (pageErrors.length) errors.push(...pageErrors.map((error) => `page error: ${error}`));

      const screenshotPath = path.join(outputDir, `${viewport.name}-${route.name}.jpg`);
      await page.screenshot({ path: screenshotPath, type: "jpeg", quality: 78, fullPage: false });

      const fullPageRoutes = new Set([
        "home", "gory", "reki", "lyudi", "marshruty", "programmy",
        "obshchiy-marshrut", "team-programmes", "about", "kyrgyzstan",
      ]);
      if (fullPageRoutes.has(route.name) && ["390x844", "1440x900"].includes(viewport.name)) {
        const brokenImages = await page.evaluate(async () => {
          const images = [...document.images];
          images.forEach((img) => { img.loading = "eager"; });
          const pageHeight = document.documentElement.scrollHeight;
          for (let y = 0; y < pageHeight; y += Math.max(600, window.innerHeight)) {
            window.scrollTo(0, y);
            await new Promise((resolve) => requestAnimationFrame(resolve));
          }
          window.scrollTo(0, 0);
          await Promise.all(images.map((img) => img.decode().catch(() => null)));
          return images
            .filter((img) => img.src && img.complete && img.naturalWidth === 0)
            .map((img) => img.currentSrc || img.src);
        });
        if (brokenImages.length) {
          errors.push(...brokenImages.map((src) => "broken image: " + src));
        }
        const expectedStockCount = route.name === "obshchiy-marshrut" || route.name === "team-programmes" ? 3 : 0;
        if (expectedStockCount > 0) {
          const stockAudit = await page.evaluate(() => {
            const figures = [...document.querySelectorAll("figure[data-stock-photo]")];
            return {
              count: figures.length,
              images: figures.map((figure) => {
                const img = figure.querySelector("img");
                const src = img?.currentSrc || img?.src || "";
                return {
                  key: figure.getAttribute("data-stock-photo"),
                  complete: img?.complete === true,
                  naturalWidth: img?.naturalWidth ?? 0,
                  naturalHeight: img?.naturalHeight ?? 0,
                  src,
                  local: img ? new URL(src, location.href).origin === location.origin && src.includes("/hgorizont1/assets/img/") : false,
                };
              }),
            };
          });
          if (stockAudit.count !== expectedStockCount) errors.push(`expected ${expectedStockCount} stock-photo placements, got ${stockAudit.count}`);
          for (const photo of stockAudit.images) {
            if (!photo.complete || photo.naturalWidth <= 0 || photo.naturalHeight <= 0) errors.push(`stock photo did not decode: ${photo.key} (${photo.src})`);
            if (!photo.local) errors.push(`stock photo is not loaded from this site: ${photo.key} (${photo.src})`);
          }
        }
        await page.screenshot({
          path: path.join(outputDir, `${viewport.name}-${route.name}-full.jpg`),
          type: "jpeg",
          quality: 68,
          fullPage: true,
        });
      }

      if (route.name === "home" && ["390x844", "1440x900"].includes(viewport.name)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(150);
        await page.screenshot({
          path: path.join(outputDir, `${viewport.name}-home-header-quote.jpg`),
          type: "jpeg",
          quality: 88,
          fullPage: false,
        });
      }

      if (viewport.width < 1280 && route.name === "home") {
        const menuButton = page.locator('header button[aria-controls="mobile-nav"]');
        await menuButton.click();
        const mobileNav = page.locator("#mobile-nav");
        await mobileNav.waitFor({ state: "visible", timeout: 5000 });
        const mobileLinks = await mobileNav.locator("a").count();
        const hasFourDirections = await Promise.all(
          ["/gory", "/reki", "/lyudi", "/guide"].map(async (suffix) =>
            (await mobileNav.locator(`a[href$="${suffix}"]`).count()) === 1,
          ),
        );
        if (mobileLinks !== 5 || hasFourDirections.some((value) => !value)) {
          errors.push(`mobile menu should have 4 directions plus contact CTA; found ${mobileLinks} links`);
        }
        if (route.lang !== "en") {
          const mobileTypography = await page.evaluate(() => {
            const captions = [...document.querySelectorAll("#mobile-nav .site-header__mobile-detail")];
            return captions.map((caption) => ({
              fontDisplay: caption.classList.contains("font-display"),
              fontSize13: caption.classList.contains("text-[14px]"),
              fontFamily: getComputedStyle(caption).fontFamily,
              expectedFontFamily: getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim(),
            }));
          });
          if (mobileTypography.length !== 4) errors.push(`expected four Russian mobile navigation captions, got ${mobileTypography.length}`);
          if (mobileTypography.some((caption) => !caption.fontDisplay || !caption.fontSize13 || caption.fontFamily !== caption.expectedFontFamily)) {
            errors.push("Russian mobile menu captions must use the reference Cormorant display face at 14px");
          }
        }
        await page.screenshot({
          path: path.join(outputDir, `${viewport.name}-home-mobile-menu.jpg`),
          type: "jpeg",
          quality: 78,
          fullPage: false,
        });
      }

      results.push({ viewport: viewport.name, route: route.path || "/", ...layout, errors });
      if (errors.length) failures.push({ viewport: viewport.name, route: route.path || "/", errors });
      await page.close();
    }

    await context.close();
  }
} finally {
  await browser.close();
}

await writeFile(path.join(outputDir, "report.json"), JSON.stringify({ results, failures }, null, 2));
console.log(`[visual-audit] ${results.length} page/viewport combinations; ${failures.length} failed`);
if (failures.length) {
  for (const failure of failures) console.error(JSON.stringify(failure));
  process.exitCode = 1;
}
