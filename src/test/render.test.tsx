import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
} from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";

/**
 * Проверяет то, на что жаловался владелец: меню должно показывать подписи,
 * а не ключи вида "header.nav.routes". Раньше i18n вырезался сборщиком, и
 * тесты данных этого не замечали.
 */
async function renderAt(path: string) {
  cleanup();
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: [path] }),
    defaultPreloadStaleTime: 0,
  });

  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );

  await screen.findByRole("banner");
  const links = screen
    .getAllByRole("link", { hidden: true })
    .map((el) => el.textContent?.trim() ?? "");
  return links;
}

describe("static site metadata", () => {
  it("uses the verified instructor qualification wording", () => {
    const html = readFileSync("index.html", "utf8");
    expect(html).toContain("Аттестованный инструктор-проводник. Сведения о действующей аттестации внесены в единый федеральный реестр.");
    expect(html).not.toMatch(/инструктор-проводник с лицензией/i);
  });
});

describe("rendered navigation", () => {
  it("uses the same homepage visual structure in Russian as in English", async () => {
    await renderAt("/");
    const hero = document.querySelector("main > section");
    expect(hero?.querySelector("picture img")).toBeTruthy();
    expect(hero?.querySelector(".home-hero__scrim")).toBeTruthy();
    expect(hero?.querySelector("h1")).toBeTruthy();
    expect(document.querySelectorAll("#routes article").length).toBe(3);
    expect(document.querySelector('#routes a[href="/marshruty"]')?.textContent).toMatch(/Смотреть все маршруты/i);
    expect(document.querySelector('.home-hero a[href="/marshruty"]')).toBeTruthy();
    expect(document.querySelector("#directions")).toBeNull();
    expect(document.querySelector("#trust")).toBeTruthy();
    const header = document.querySelector("header.site-header");
    const mainRow = header?.querySelector("[data-header-main]");
    const quoteStrip = header?.querySelector("[data-header-quote-strip]");
    const quote = quoteStrip?.querySelector("[data-header-quote]");
    const location = quoteStrip?.querySelector("[data-header-location]");
    expect(quote?.textContent).toBe("«Мир имеет свойство раздвигаться» — Райнхольд Месснер, «Хрустальный горизонт»");
    expect(quote?.getAttribute("lang")).toBe("ru");
    expect(quoteStrip?.previousElementSibling).toBe(mainRow);
    expect(quoteStrip?.className).toContain("bg-graphite-deep");
    expect(quote?.className).toContain("text-[15px]");
    expect(location?.textContent?.trim()).toBe("Белорецк · Южный Урал");
    expect(quoteStrip?.querySelectorAll("[data-header-quote]")).toHaveLength(1);
    expect(mainRow?.querySelector("[data-header-quote]")).toBeNull();
    expect(header?.className).toContain("sticky");
    expect(header?.className).toContain("top-0");
    expect(document.querySelector("main .crystal-quote")).toBeNull();
    expect(document.querySelector("#trust")).toBeTruthy();
    expect(document.querySelector("#river picture img")).toBeTruthy();
    expect(document.querySelector("#contacts")).toBeTruthy();
    expect(document.querySelector(".home-hero")).toBeTruthy();
    expect(document.querySelector(".home-hero__facets")).toBeTruthy();
    expect(document.querySelector(".mineral-routes .mineral-route-card")).toBeTruthy();
    expect(document.querySelector("#river.river-feature .river-feature__media")).toBeTruthy();
    expect(document.querySelector("#multiday.mineral-expeditions")).toBeTruthy();
  });

  it("renders the same quote strip on internal pages", async () => {
    await renderAt("/gory");
    const header = document.querySelector("header.site-header");
    const mainRow = header?.querySelector("[data-header-main]");
    const quoteStrip = header?.querySelector("[data-header-quote-strip]");
    expect(quoteStrip?.previousElementSibling).toBe(mainRow);
    expect(quoteStrip?.querySelector("[data-header-quote]")?.textContent).toContain("Райнхольд Месснер");
  });

  it("renders the English quote and location from the EN locale", async () => {
    await renderAt("/en");
    const quote = await screen.findByText('"The world has a way of expanding" — Reinhold Messner, Crystal Horizon');
    expect(quote.closest("[data-header-quote-strip]")).toBeTruthy();
    expect(document.querySelector("[data-header-location]")?.textContent?.trim()).toBe("Beloretsk · Southern Urals");
    expect(quote.getAttribute("lang")).toBe("en");
  });

  it("carries the crystal and river visual language into the catalogue and route detail", async () => {
    await renderAt("/marshruty");
    expect(document.querySelector(".catalog-hero")).toBeTruthy();
    expect(document.querySelector(".catalog-pill")).toBeTruthy();
    expect(document.querySelector(".catalog-river-feature")).toBeTruthy();

    await renderAt("/marshrut-yalangas");
    expect(document.querySelector(".route-detail-hero")).toBeTruthy();
    expect(document.querySelector(".route-detail-panel")).toBeTruthy();
  });

  it("uses the same visual shell on programmes, guide and family detail pages", async () => {
    await renderAt("/programmy");
    expect(document.querySelector(".catalog-hero")).toBeTruthy();
    expect(document.querySelector(".catalog-route-card")).toBeTruthy();

    await renderAt("/guide");
    expect(document.querySelector(".guide-hero")).toBeTruthy();
    expect(document.querySelector(".guide-portrait-frame")).toBeTruthy();

    await renderAt("/podrostki");
    expect(document.querySelector(".program-detail-hero")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: /Когда стало трудно разговаривать/i })).toBeTruthy();
    expect(document.querySelectorAll("figure[data-stock-photo] img[alt]").length).toBe(3);
    expect(screen.getByText(/стоковые фотографии для иллюстрации формата/i)).toBeTruthy();
    expect(screen.getByText(/Открытый набор и даты пока не объявлены/i)).toBeTruthy();
    expect(screen.queryByText(/В проектную модель заложены онлайн-встреча/i)).toBeNull();
    expect(screen.getByText(/Планируемая программа для подростков и родителей/i)).toBeTruthy();
    expect(screen.queryByText(/Психолог и инструктор разрабатывают программу совместно/i)).toBeNull();
    expect(document.querySelector("#team-details")).toBeTruthy();
    expect(document.querySelector("#formats")).toBeTruthy();
  });

  it("renders the four direction landing pages and the dedicated corporate page", async () => {
    await renderAt("/gory");
    expect(screen.getByRole("heading", { level: 1, name: /от первой тропы до большого горизонта/i })).toBeTruthy();
    expect(screen.getByText("Ялангас")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: /Многодневные путешествия по Южному Уралу/i })).toBeTruthy();
    expect(screen.getAllByText(/Стоимость и состав услуг согласуются отдельно/i).length).toBeGreaterThan(0);

    await renderAt("/reki");
    expect(screen.getByRole("heading", { level: 1, name: /Увидеть Южный Урал с воды/i })).toBeTruthy();
    expect(screen.getByText(/водную часть проводит команда партнёра/i)).toBeTruthy();

    await renderAt("/lyudi");
    expect(screen.getByRole("heading", { level: 1, name: /Путешествия, в которых важны люди/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Общий маршрут\. Время услышать друг друга\./i })).toBeTruthy();
    expect(document.querySelector("#obshchiy-marshrut")).toBeTruthy();
    expect(document.querySelector("#team-programs")).toBeTruthy();

    await renderAt("/kyrgyzstan");
    expect(screen.getByRole("heading", { level: 1, name: /Киргизия\. Новый масштаб гор/i })).toBeTruthy();
    expect(screen.getByText(/Помощь в организации/i)).toBeTruthy();
    expect(screen.getByText(/Ориентир партнёрского предложения — 8–9 дней/i)).toBeTruthy();
    expect(screen.getByText(/принимающая сторона/i)).toBeTruthy();

    await renderAt("/komandnye-programmy");
    expect(screen.getByRole("heading", { level: 1, name: /Корпоративные тимбилдинги на природе Южного Урала/i })).toBeTruthy();
    expect(screen.getByText(/Помогаем собрать корпоративный выезд в Белорецке и на Южном Урале/i)).toBeTruthy();
    expect(screen.getByText(/Помогаем собрать корпоративный выезд/i)).toBeTruthy();
    expect(screen.queryByText(/Организацией займёмся мы/i)).toBeNull();
    expect(screen.getAllByText(/Когда психологическое сопровождение включено/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Сценарий подбирается не по шаблону/i)).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: /От активного дня до многодневного путешествия/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Активный тимбилдинг" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Корпоративные походы" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Программы выходного дня" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Как может пройти командный день" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Подбираем формат под состав команды" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Что будет в предложении для вашей компании" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Что написать для первого расчёта" })).toBeTruthy();
    expect(document.querySelectorAll("figure[data-stock-photo] img[alt]").length).toBe(3);
    expect(screen.getByText(/стоковые фотографии показывают возможные форматы/i)).toBeTruthy();
  });

  it("provides working breadcrumbs across direction and programme pages", async () => {
    const cases = [
      ["/gory", "Горы"],
      ["/reki", "Реки"],
      ["/lyudi", "Люди"],
      ["/kyrgyzstan", "Киргизия"],
      ["/napravleniya", "Направления"],
      ["/guide", "О нас"],
    ] as const;

    for (const [path, current] of cases) {
      await renderAt(path);
      const breadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
      expect(breadcrumb.textContent).toContain("Главная");
      expect(breadcrumb.textContent).toContain(current);
      expect(breadcrumb.querySelector('a[href="/"]')).toBeTruthy();
      expect(breadcrumb.querySelector('[aria-current="page"]')?.textContent).toBe(current);
    }

    await renderAt("/komandnye-programmy");
    let breadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
    expect(breadcrumb.querySelector('a[href="/lyudi"]')?.textContent).toBe("Люди");
    expect(breadcrumb.querySelector('[aria-current="page"]')?.textContent).toBe("Командные программы");

    await renderAt("/podrostki");
    breadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
    expect(breadcrumb.querySelector('a[href="/lyudi"]')?.textContent).toBe("Люди");
    expect(breadcrumb.querySelector('[aria-current="page"]')?.textContent).toBe("Общий маршрут");
  });

  it("keeps the route catalogue reachable from route details and removes unconfirmed demo prices", async () => {
    await renderAt("/marshrut-yalangas");
    let breadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
    expect(breadcrumb.querySelector('a[href="/marshruty"]')?.textContent).toBe("Все маршруты");
    expect(breadcrumb.querySelector('[aria-current="page"]')?.textContent).toBe("Ялангас");

    await renderAt("/marshruty/medvezhiy-hrebet");
    breadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
    expect(breadcrumb.querySelector('a[href="/marshruty"]')?.textContent).toBe("Все маршруты");
    expect(breadcrumb.querySelector('[aria-current="page"]')?.textContent).toBe("Медвежий хребет: два хребта за два дня");
    expect(screen.queryByText(/демо-ориентир/i)).toBeNull();
    expect(screen.getByText(/стоимость и состав услуг согласуются до подтверждения участия/i)).toBeTruthy();
  });

  it("keeps legacy programme detail URLs under the programme catalogue", async () => {
    const programmeCases = [
      ["/marshruty/pervye-gory", "Все программы"],
      ["/marshruty/shkola-sledopyta", "Все программы"],
      ["/marshruty/taganay-podgotovka", "Все программы"],
      ["/marshruty/sportivnyy-ural", "Все программы"],
      ["/marshruty/vkus-urala", "Дополнительные форматы"],
    ] as const;

    for (const [path, parentLabel] of programmeCases) {
      await renderAt(path);
      const breadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
      expect(breadcrumb.querySelector('a[href="/programmy"]')?.textContent).toBe(parentLabel);
      expect(breadcrumb.querySelector('a[href="/marshruty"]')).toBeNull();
    }

    await renderAt("/marshruty/gorizont-komandy");
    const teamBreadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
    expect(teamBreadcrumb.querySelector('a[href="/komandnye-programmy"]')?.textContent).toBe("Командные программы");
    expect(teamBreadcrumb.querySelector('a[href="/marshruty"]')).toBeNull();

    await renderAt("/marshruty/medvezhiy-hrebet");
    const routeBreadcrumb = screen.getByRole("navigation", { name: "Навигационная цепочка" });
    expect(routeBreadcrumb.querySelector('a[href="/marshruty"]')?.textContent).toBe("Все маршруты");
  });

  it("uses the approved original logo artwork in the header and footer", async () => {
    await renderAt("/");
    const headerLogo = document.querySelector("header img");
    const footerLogo = document.querySelector("footer img");
    expect(headerLogo?.getAttribute("src")).toBe("/assets/logo-header.webp");
    expect(footerLogo?.getAttribute("src")).toBe("/assets/logo-approved.webp");
    expect(headerLogo?.getAttribute("srcset")).toContain("logo-header-640.webp 640w");
    expect(footerLogo?.getAttribute("srcset")).toContain("logo-approved-640.webp 640w");
  });

  it("keeps the contact action in the header CTA, not the primary navigation", async () => {
    await renderAt("/");
    const header = document.querySelector("header");
    const primaryNav = header?.querySelector("nav:not(#mobile-nav)");
    const primaryLinks = Array.from(primaryNav?.querySelectorAll("a") ?? []);
    expect(primaryLinks.some((link) => link.textContent?.includes("Контакты"))).toBe(false);
    expect(primaryLinks.some((link) => link.textContent?.includes("Связаться"))).toBe(false);

    const contactCtas = Array.from(header?.querySelectorAll('a[href*="#contacts"]') ?? []);
    expect(contactCtas.length).toBeGreaterThan(0);
  });

  it("links author routes directly to their catalogue section", async () => {
    await renderAt("/");
    const authorRoutesLink = Array.from(document.querySelectorAll("footer a")).find(
      (link) => link.textContent?.trim() === "Авторские маршруты",
    );
    expect(authorRoutesLink?.getAttribute("href")).toBe("/marshruty#author-mountains");
  });

  it("shows expanded Russian menu labels, not translation keys", async () => {
    const links = await renderAt("/");

    expect(links.some((label) => label.includes("Горы") && label.includes("Пешие маршруты"))).toBe(true);
    expect(links.some((label) => label.includes("Реки") && label.includes("Сплавы и вода"))).toBe(true);
    expect(links.some((label) => label.includes("Люди") && label.includes("Семьи, дети, команды"))).toBe(true);
    expect(links.some((label) => label.includes("О нас") && label.includes("Команда и подход"))).toBe(true);
    const headerLinks = Array.from(document.querySelectorAll("header nav a"));
    expect(headerLinks.some((link) => link.getAttribute("href")?.includes("/kyrgyzstan"))).toBe(false);
    expect(headerLinks.some((link) => link.textContent?.includes("О нас"))).toBe(true);
    expect(headerLinks.some((link) => link.getAttribute("href") === "/gory")).toBe(true);
    expect(headerLinks.some((link) => link.getAttribute("href") === "/reki")).toBe(true);
    expect(headerLinks.some((link) => link.getAttribute("href") === "/lyudi")).toBe(true);
    expect(headerLinks.some((link) => link.getAttribute("href") === "/guide")).toBe(true);
    const desktopCaptions = Array.from(
      document.querySelectorAll("header nav:not(#mobile-nav) a > span:nth-child(3)"),
    );
    expect(desktopCaptions).toHaveLength(4);
    expect(desktopCaptions.every((caption) => caption.classList.contains("text-[14px]"))).toBe(true);
    expect(desktopCaptions.every((caption) => caption.classList.contains("font-display"))).toBe(true);
    const desktopPrimaryLabels = Array.from(
      document.querySelectorAll("header nav:not(#mobile-nav) .site-header__nav-label"),
    );
    expect(desktopPrimaryLabels).toHaveLength(4);
    expect(desktopPrimaryLabels.every((label) => label.classList.contains("font-display"))).toBe(true);
    expect(desktopCaptions.every((caption) => caption.classList.contains("font-medium"))).toBe(true);
    expect(desktopCaptions.every((caption) => caption.classList.contains("italic"))).toBe(true);
    expect(headerLinks.some((link) => link.textContent?.includes("Контакты"))).toBe(false);
    expect(headerLinks.some((link) => link.textContent?.includes("Связаться"))).toBe(false);
    const separateDestination = document.querySelector("#footer-beyond-urals");
    expect(separateDestination?.textContent).toContain("Другие путешествия");
    expect(separateDestination?.textContent).toContain("Киргизия");
    expect(links.some((label) => label.includes("header.nav."))).toBe(false);
    expect(links).not.toContain("footer.ctaRu");
  });

  it("keeps the four Russian directions separate and preserves the English navigation", async () => {
    await renderAt("/gory");
    let nav = document.querySelector('header nav[aria-label="Основная навигация"]');
    expect(nav?.querySelector('a[href="/gory"]')?.getAttribute("aria-current")).toBe("page");
    expect(nav?.querySelector('a[href="/reki"]')).toBeTruthy();
    expect(nav?.querySelector('a[href="/lyudi"]')).toBeTruthy();
    expect(nav?.querySelector('a[href="/guide"]')).toBeTruthy();
    expect(nav?.querySelector('a[href="/marshruty"]')).toBeNull();

    const mobileButton = document.querySelector('header button[aria-controls="mobile-nav"]') as HTMLButtonElement | null;
    expect(mobileButton).toBeTruthy();
    if (mobileButton) fireEvent.click(mobileButton);
    const mobileNav = document.querySelector("#mobile-nav");
    expect(mobileNav?.querySelector('a[href="/gory"]')).toBeTruthy();
    expect(mobileNav?.querySelector('a[href="/reki"]')).toBeTruthy();
    expect(mobileNav?.querySelectorAll("a")).toHaveLength(5);
    expect(mobileNav?.querySelector('a[href="/#contacts"]')).toBeTruthy();
    const mobileCaptions = Array.from(
      mobileNav?.querySelectorAll(".site-header__mobile-detail") ?? [],
    );
    expect(mobileCaptions).toHaveLength(4);
    expect(mobileCaptions.every((caption) => caption.classList.contains("font-display"))).toBe(true);
    expect(mobileCaptions.every((caption) => caption.classList.contains("text-[14px]"))).toBe(true);

    await renderAt("/reki");
    nav = document.querySelector('header nav[aria-label="Основная навигация"]');
    expect(nav?.querySelector('a[href="/reki"]')?.getAttribute("aria-current")).toBe("page");

    await renderAt("/lyudi");
    nav = document.querySelector('header nav[aria-label="Основная навигация"]');
    expect(nav?.querySelector('a[href="/lyudi"]')?.getAttribute("aria-current")).toBe("page");

    await renderAt("/guide");
    nav = document.querySelector('header nav[aria-label="Основная навигация"]');
    expect(nav?.querySelector('a[href="/guide"]')?.getAttribute("aria-current")).toBe("page");

    await renderAt("/en");
    const englishNav = document.querySelector("header nav:not(#mobile-nav)");
    expect(englishNav?.textContent).toContain("Mountains · Rivers");
    expect(englishNav?.textContent).toContain("People");
    expect(englishNav?.textContent).toContain("Team");
    const englishDesktopCaptions = Array.from(
      englishNav?.querySelectorAll("a > span:nth-child(3)") ?? [],
    );
    expect(englishDesktopCaptions.every((caption) => caption.classList.contains("text-[12px]"))).toBe(true);
    expect(englishDesktopCaptions.every((caption) => caption.classList.contains("font-sans"))).toBe(true);
    expect(englishNav?.querySelector('a[href="/gory"]')).toBeNull();
  });

  it("keeps the route catalogue focused on mountain and combined journeys", async () => {
    await renderAt("/marshruty");
    expect(screen.getByRole("heading", { name: "Авторские горные маршруты" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Комбинированные путешествия" })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Спортивный туризм" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "Гастрономические путешествия" })).toBeNull();

    await renderAt("/gory");
    expect(screen.queryByRole("heading", { name: "Спортивный туризм и подготовка" })).toBeNull();
    expect(document.querySelector('a[href="/programmy#special-programs"]')).toBeTruthy();
  });

  it("uses one programme source for child offers on People and Programmes pages", async () => {
    await renderAt("/lyudi");
    expect(document.querySelector('a[href="/programmy#pervye-gory"]')).toBeTruthy();
    expect(document.querySelector('a[href="/programmy#shkola-sledopyta"]')).toBeTruthy();
    expect(document.querySelector('a[href="/marshruty/pervye-gory"]')).toBeNull();
    expect(screen.getByRole("heading", { name: "Для родителей" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Для организаций и партнёров" })).toBeTruthy();

    await renderAt("/programmy");
    expect(screen.getByRole("heading", { name: "Первые горы" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Школа следопыта" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Спортивный Урал" })).toBeTruthy();

    await renderAt("/marshruty/pervye-gory");
    expect(screen.getByRole("heading", { name: /Первые горы/i })).toBeTruthy();
    expect(screen.queryByText(/7–14|8–14/)).toBeNull();

    await renderAt("/marshruty/shkola-sledopyta");
    expect(screen.getByRole("heading", { name: /Школа следопыта/i })).toBeTruthy();
    expect(screen.queryByText(/8–14/)).toBeNull();

    await renderAt("/marshruty/kirgiziya-podgotovka");
    expect(screen.getByRole("heading", { name: "Подготовительные маршруты на Южном Урале" })).toBeTruthy();
    expect(screen.getByText(/не является обязательным условием обращения за поездкой в Киргизию/i)).toBeTruthy();
  });

  it("uses the original header artwork and shows concrete reasons to choose the team in the hero", async () => {
    await renderAt("/");
    const headerLogo = document.querySelector("header img");
    expect(headerLogo?.getAttribute("src")).toBe("/assets/logo-header.webp");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Открывай Южный Урал\. Открывай больше\./i,
      }),
    ).toBeTruthy();
    expect(document.querySelector(".home-hero__title-accent")?.textContent).toBe("Открывай больше.");
    expect(document.querySelector(".home-hero__title-accent")?.classList.contains("italic")).toBe(true);
    expect(screen.getAllByText(/аттестованный инструктор-проводник/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/сведения о действующей аттестации внесены в единый федеральный реестр/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Сплавы по Белой проводит команда нашего партнёра/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/команда партнёра/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/около 30 лет в горах/i).length).toBeGreaterThan(0);
    expect(document.querySelector("#people-programs")?.textContent).toContain("которым стало труднее разговаривать и договариваться");
  });

  it("keeps the homepage focused on mountain routes and river trips", async () => {
    await renderAt("/");
    expect(screen.getByRole("heading", { level: 2, name: /Ялангас, Айгир, Яндык/i })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: /Увидеть Урал с воды/i })).toBeTruthy();
    expect(screen.queryByRole("heading", { level: 2, name: /Программы, которые объединяют/i })).toBeNull();
  });

  it("builds in-page anchors from the router base path", async () => {
    await renderAt("/");

    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    const hrefs = Array.from(
      document.querySelectorAll("header a[href]"),
      (el) => el.getAttribute("href") ?? "",
    );

    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      // На GitHub Pages base = "/hgorizont-test", локально — "".
      // Жёстко прописанный "/#routes" в обход base ломал навигацию.
      expect(href.startsWith(`${base}/`)).toBe(true);
    }
  });

  it("keeps the Russian homepage section hierarchy in the intended order", async () => {
    await renderAt("/");
    const ids = Array.from(document.querySelectorAll("main section[id]"), (section) => section.id);
    expect(ids).toEqual(["trust", "routes", "river", "multiday", "people-programs", "guide", "kyrgyzstan", "gallery", "faq", "contacts"]);
  });

  it("shows the expanded travel catalogue without unconfirmed prices", async () => {
    await renderAt("/marshruty");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /до большой реки/i,
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Выберите свой характер Урала/i,
      }),
    ).toBeTruthy();
    expect(screen.getByText("Медвежий хребет")).toBeTruthy();
    expect(screen.getAllByText("По запросу").length).toBeGreaterThan(0);
    expect(screen.getByText(/Стоимость каждого путешествия согласуется отдельно/i)).toBeTruthy();
    expect(screen.queryByText(/от 17 900 ₽/)).toBeNull();
  });

  it("shows three core directions and keeps Kyrgyzstan as a separate destination", async () => {
    await renderAt("/napravleniya");
    expect(screen.getByRole("heading", { level: 1, name: /Какое путешествие вам ближе\?/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Горы.*Открыть направление/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Реки.*Открыть направление/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Люди.*Открыть направление/i })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Другие путешествия" })).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Киргизия.*с партнёрами/i }).length).toBeGreaterThan(0);
  });

  it("shows complete programme cards without unconfirmed prices", async () => {
    await renderAt("/programmy");

    expect(screen.getByText("Условия согласуются с партнёрами")).toBeTruthy();
    expect(screen.getByText("Индивидуальный запрос")).toBeTruthy();
    expect(screen.getAllByText("По запросу").length).toBeGreaterThanOrEqual(2);
    expect(document.querySelector('a[href="/komandnye-programmy"]')).toBeTruthy();
  });

  it("links the parent-teen program to a complete detail page", async () => {
    const links = await renderAt("/programmy");
    expect(links.some((label) => label.includes("Подробнее о программе"))).toBe(true);
    expect(document.querySelector('a[href="/podrostki"]')?.textContent).toMatch(/Подробнее о программе/i);

    await renderAt("/podrostki");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Общий маршрут\. Время услышать друг друга\./i,
      }),
    ).toBeTruthy();
    expect(screen.getAllByText(/2 дня \/ 1 ночь/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/3 дня \/ 2 ночи/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Участие подростка добровольное/i)).toBeTruthy();
    expect(screen.getByText(/не является диагностикой, психотерапией или лечением/i)).toBeTruthy();
    expect(document.querySelector("#program-schedule")?.textContent).toContain("Знакомство и первые совместные действия");
    expect(document.querySelector("#stages")?.textContent).toContain("После возвращения");
    expect(screen.queryByText(/набор не открыт/i)).toBeNull();
  });

  it("separates corporate and family products and includes the psychologist in team-building", async () => {
    await renderAt("/programmy");

    expect(screen.getByRole("heading", { level: 2, name: "Корпоративные программы" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Семейные путешествия" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Детские, образовательные и социальные программы" })).toBeTruthy();
    expect(document.querySelector("#family-programs")?.textContent).toContain("Общий маршрут");
    expect(document.querySelector("#family-programs")?.textContent).not.toContain("Походы для детей");
    expect(document.querySelector("#children-programs")?.textContent).toContain("Походы для детей");
    expect(screen.getAllByText(/психолог/i).length).toBeGreaterThan(2);
    expect(screen.getAllByText(/психолог — соавтор и ведущий программы/i).length).toBeGreaterThan(0);
  });

  it("keeps the mobile action bar focused on direct phone and message contacts", async () => {
    await renderAt("/programmy");

    const callLink = screen.getByRole("link", { name: "Позвонить" });
    expect(callLink.getAttribute("href")).toBe("tel:+79177936180");

    const messageLink = screen.getByRole("link", { name: "Написать" });
    expect(messageLink.getAttribute("href")).toBe("https://vk.ru/ivaniutaandrei");
    expect(messageLink.getAttribute("target")).toBe("_blank");
  });

  it("keeps booking and offer terms free of demo-price language", async () => {
    await renderAt("/booking");
    expect(screen.queryByText(/демонстрационные ориентиры/i)).toBeNull();
    expect(screen.getByText(/Стоимость указывается по запросу/i)).toBeTruthy();
    expect(screen.queryByText(/Уточнить ближайший выезд/i)).toBeNull();
    expect(screen.getByText(/постоянное онлайн-расписание не публикуется/i)).toBeTruthy();

    await renderAt("/offer");
    expect(screen.queryByText(/демонстрационной версии сайта/i)).toBeNull();
    expect(screen.getByText(/Стоимость конкретной поездки рассчитывается/i)).toBeTruthy();
  });

  it("mentions Lenin Peak on the guide page and in the English version", async () => {
    await renderAt("/guide");
    // Упоминаний два: в биографии и в карточке «Отвечает за безопасность».
    const mentions = await screen.findAllByText(/пик Ленина/i);
    expect(mentions.length).toBeGreaterThanOrEqual(2);
    expect(document.body.textContent).toContain("Высотный опыт — восхождение на пик Ленина (7 134 м, Памир).");
    expect(document.body.textContent).not.toContain("та же техника страховки");
  });
});
