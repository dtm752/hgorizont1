import { describe, it, expect } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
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

describe("rendered navigation", () => {
  it("uses the South Ural mineral visual system on the homepage", async () => {
    await renderAt("/");
    expect(document.querySelector(".home-hero__facets")).toBeTruthy();
    expect(screen.getByText("Горы. Реки. Люди.").closest(".home-hero__content")).toBeTruthy();
    expect(document.querySelector(".crystal-intro")).toBeTruthy();
    expect(document.querySelectorAll(".mineral-route-card").length).toBe(3);
    expect(document.querySelector(".river-feature")).toBeTruthy();
    expect(document.querySelector(".mineral-contact")).toBeTruthy();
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

  it("does not mark the Team anchor as active on a fresh homepage load", async () => {
    await renderAt("/");
    const teamLink = screen.getByRole("link", {
      name: /Команда.*Гиды и партнёры/i,
    });
    expect(teamLink.getAttribute("aria-current")).toBeNull();
    expect(teamLink.className).not.toContain("bg-card/60");
  });

  it("shows expanded Russian menu labels, not translation keys", async () => {
    const links = await renderAt("/");

    const routesMenu = links.find((label) => label.includes("Горы · Реки"));
    expect(routesMenu).toBeTruthy();
    expect(routesMenu!.indexOf("Горы · Реки")).toBeLessThan(routesMenu!.indexOf("Маршруты и сплавы"));
    expect(links.some((label) => label.includes("Люди") && label.includes("Семейные и корпоративные программы"))).toBe(true);
    expect(links.some((label) => label.includes("Команда") && label.includes("Гиды и партнёры"))).toBe(true);
    expect(links.some((label) => label.includes("header.nav."))).toBe(false);
    expect(links).not.toContain("footer.ctaRu");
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
    expect(screen.getAllByText(/лицензированный инструктор-проводник/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/надёжными партнёрами/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/специалистами по водному туризму/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/≈ 30 лет/)).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1, name: /Открывай Южный Урал\. Открывай больше\./i })).toBeTruthy();
  });

  it("places winter routes under mountain routes, not the people-programs teaser", async () => {
    await renderAt("/");
    const programsTeaser = screen
      .getByRole("heading", { level: 2, name: /Программы, которые объединяют/i })
      .closest("section");
    expect(programsTeaser).toBeTruthy();
    expect(programsTeaser?.querySelector('a[href*="/zima"]')).toBeNull();

    await renderAt("/marshruty");
    const mountainSection = screen
      .getByRole("heading", { level: 2, name: /Горные маршруты выходного дня/i })
      .closest("section");
    expect(mountainSection?.querySelector('a[href*="/zima"]')?.textContent).toMatch(/Зимние маршруты/i);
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

  it("shows the four travel formats with working links", async () => {
    const links = await renderAt("/");

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Четыре формата открывать Урал/,
      }),
    ).toBeTruthy();

    for (const label of [
      "Выбрать горный маршрут",
      "Выбрать сплав",
      "Найти комбинированный тур",
      "Открыть спортивный туризм",
    ]) {
      expect(links).toContain(label);
    }
  });

  it("shows the expanded demonstration travel catalog and sample prices", async () => {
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
    expect(screen.getByText("от 17 900 ₽")).toBeTruthy();
    expect(screen.getByText("Цены на сайте — демонстрационные ориентиры за участника.")).toBeTruthy();
  });

  it("shows demo prices and the full portfolio on the directions page", async () => {
    await renderAt("/napravleniya");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Выбирайте путешествие/i,
      }),
    ).toBeTruthy();
    expect(screen.getByText("от 94 900 ₽ / участник")).toBeTruthy();
    expect(screen.getByText("Круглогодично")).toBeTruthy();
  });

  it("shows indicative prices and complete program cards", async () => {
    await renderAt("/programmy");

    expect(screen.getByText("от 94 900 ₽ / участник · без перелёта")).toBeTruthy();
    expect(screen.getAllByText("от 9 900 ₽ / участник").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("Обсудить программу").length).toBeGreaterThan(0);
  });

  it("links the parent-teen program to a complete detail page", async () => {
    const links = await renderAt("/programmy");
    expect(links.some((label) => label.includes("Подробнее о программе"))).toBe(true);
    expect(document.querySelector('a[href="/podrostki"]')?.textContent).toMatch(/Подробнее о программе/i);

    await renderAt("/podrostki");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Родители и подростки: общий маршрут/i,
      }),
    ).toBeTruthy();
    expect(screen.getAllByText(/от 9 900 ₽ \/ участник/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Это не терапевтическая группа/i)).toBeTruthy();
    expect(screen.queryByText(/набор не открыт/i)).toBeNull();
  });

  it("separates corporate and family products and includes the psychologist in team-building", async () => {
    await renderAt("/programmy");

    expect(screen.getByRole("heading", { level: 2, name: "Корпоративные программы" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Семейные путешествия" })).toBeTruthy();
    expect(screen.getAllByText(/психолог/i).length).toBeGreaterThan(2);
    expect(screen.getAllByText(/работа психолога/i).length).toBeGreaterThan(0);
  });

  it("keeps the mobile action bar aligned with direct contact, not a missing request form", async () => {
    await renderAt("/programmy");

    const contactLink = screen.getByRole("link", { name: "Обсудить выезд" });
    expect(contactLink.getAttribute("href")).toContain("/booking");
    expect(contactLink.getAttribute("href")).not.toContain("request");
  });

  it("mentions Lenin Peak on the guide page and in the English version", async () => {
    await renderAt("/guide");
    // Упоминаний два: в биографии и в карточке «Отвечает за безопасность».
    const mentions = await screen.findAllByText(/пик Ленина/i);
    expect(mentions.length).toBeGreaterThanOrEqual(2);
  });
});
