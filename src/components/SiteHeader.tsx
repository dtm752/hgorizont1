import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LOGO } from "@/data/site-data";
import { syncLanguage } from "@/i18n";

interface SiteHeaderProps {
  lang?: "ru" | "en";
}

export function SiteHeader({ lang = "ru" }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const location = useRouterState({ select: (state) => state.location });
  const isEn = lang === "en";
  const homePath = isEn ? "/en" : "/";
  const { t } = useTranslation();

  useEffect(() => {
    syncLanguage(lang);
  }, [lang]);

  type NavItem =
    | {
        label: string;
        detail: string;
        to: "/marshruty" | "/programmy" | "/gory" | "/reki" | "/lyudi" | "/kyrgyzstan" | "/guide";
        hash?: undefined;
      }
    | {
        label: string;
        detail: string;
        hash: string;
        to?: undefined;
      };

  const englishNavLinks: NavItem[] = [
    {
      to: "/marshruty",
      label: "Mountains · Rivers",
      detail: "Routes & rafting",
    },
    {
      to: "/programmy",
      label: "People",
      detail: "Family & corporate programs",
    },
    {
      hash: "guide",
      label: "Team",
      detail: "Guides & partners",
    },
  ];

  const russianNavLinks: NavItem[] = [
    { to: "/gory", label: "Горы", detail: "Пешие маршруты" },
    { to: "/reki", label: "Реки", detail: "Сплавы и вода" },
    { to: "/lyudi", label: "Люди", detail: "Семьи, дети, команды" },
    { to: "/guide", label: "О нас", detail: "Команда и подход" },
  ];

  const navLinks = isEn ? englishNavLinks : russianNavLinks;

  const isNavActive = (item: NavItem) => {
    if (item.to) {
      return (
        location.pathname === item.to ||
        location.pathname.startsWith(`${item.to}/`)
      );
    }

    return (
      location.pathname === homePath &&
      (location.hash === item.hash || location.hash === `#${item.hash}`)
    );
  };

  const desktopNavClass =
    "site-header__nav-item group relative flex min-w-0 flex-1 flex-col items-center justify-center border-x border-transparent px-2 py-2.5 text-center transition-colors duration-200 after:absolute after:bottom-0 after:left-1/2 after:h-[3px] after:w-0 after:-translate-x-1/2 after:bg-turquoise after:transition-[width] after:duration-300";
  const mobileNavClass =
    "site-header__mobile-item group flex items-center gap-4 border-l-2 border-transparent py-4 pl-3 pr-2 text-foreground transition-colors hover:border-turquoise hover:bg-card/50 hover:text-primary";
  const desktopNavDetailClass = isEn
    ? "site-header__nav-detail mt-1.5 min-h-[2.5em] max-w-[160px] font-sans text-[12px] font-medium italic leading-[1.25] tracking-[0.01em] text-foreground/75"
    : "site-header__nav-detail mt-1.5 min-h-[2.5em] max-w-[160px] font-display text-[14px] font-medium italic leading-[1.25] tracking-[0.01em] text-foreground/75";
  const mobileNavDetailClass = isEn
    ? "site-header__mobile-detail text-[13px] font-medium italic leading-snug text-foreground/75"
    : "site-header__mobile-detail font-display text-[14px] font-medium italic leading-snug text-foreground/75";

  return (
    <header className="site-header sticky top-0 z-30 border-b border-border bg-stone-surface/95 backdrop-blur-md">
      <div data-header-main className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-1.5 sm:px-8 sm:py-2 xl:flex xl:justify-between xl:gap-5">
        <Link
          to={homePath}
          className="flex min-w-0 shrink-0 items-center"
          aria-label={
            isEn
              ? "Crystal Horizon — home"
              : "Хрустальный Горизонт — на главную"
          }
        >
          <img
            src={LOGO.header}
            srcSet={LOGO.headerSrcSet}
            sizes="(min-width: 640px) 230px, 170px"
            alt={t("common.logoAlt", "Хрустальный Горизонт. Горы. Реки. Люди.")}
            className="h-[48px] w-auto max-w-[170px] object-contain object-left sm:h-[70px] sm:max-w-[230px]"
            width={LOGO.headerWidth}
            height={LOGO.headerHeight}
            decoding="async"
          />
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-stretch justify-center gap-1 xl:flex"
          aria-label={t("header.primaryNavigation")}
        >
          {navLinks.map((item, index) => {
            const active = isNavActive(item);
            const content = (
              <>
                <span className="mb-1 font-sans text-[9px] font-semibold leading-none tracking-[0.24em] text-sand">
                  0{index + 1}
                </span>
                <span className="site-header__nav-label font-display text-[18px] font-semibold leading-[1.02] tracking-tight text-foreground 2xl:text-[19px]">
                  {item.label}
                </span>
                <span className={desktopNavDetailClass}>
                  {item.detail}
                </span>
              </>
            );
            
            const activeClass = active
              ? "border-border/70 bg-card/60 after:w-2/3"
              : "";

            return item.to ? (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`${desktopNavClass} ${activeClass}`}
              >
                {content}
              </Link>
            ) : (
              <Link
                key={item.hash}
                to={homePath}
                hash={item.hash}
                activeOptions={{ exact: true, includeHash: true }}
                  aria-current={active ? "location" : undefined}
                className={`${desktopNavClass} ${activeClass}`}
              >
                {content}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3.5 xl:flex">
          <div
            className="flex items-center border border-border bg-card/60 text-xs font-medium"
            role="group"
            aria-label={t("header.language")}
          >
            <Link
              to="/"
              className={`px-2.5 py-1.5 transition-colors ${
                !isEn
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("common.ru")}
            </Link>
            <Link
              to="/en"
              className={`px-2.5 py-1.5 transition-colors ${
                isEn
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("common.en")}
            </Link>
          </div>
          <Link
            to={homePath}
            hash="contacts"
            className="inline-flex min-h-11 items-center justify-center border border-primary bg-primary px-5 text-[13px] font-medium tracking-wide text-primary-foreground transition-colors hover:border-turquoise hover:bg-turquoise"
          >
            {isEn ? t("footer.ctaEn") : t("footer.ctaRu")}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <Link
            to={isEn ? "/" : "/en"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border bg-card/60 px-2.5 text-xs font-medium text-foreground"
          >
            {isEn ? t("common.en") : t("common.ru")}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("header.closeMenu") : t("header.openMenu")}
            className="inline-flex min-h-11 items-center gap-2 border border-border bg-card/60 px-3 text-xs font-medium text-foreground"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{isEn ? t("header.menu") : t("header.mobileMenu")}</span>
          </button>
        </div>
      </div>

      <div
        data-header-quote-strip
        className="border-t border-graphite/15 bg-graphite-deep px-4 py-1.5 text-graphite-foreground sm:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <p
            data-header-quote
            lang={isEn ? "en" : "ru"}
            className="font-display text-[15px] leading-snug tracking-normal text-graphite-foreground text-balance sm:text-base"
          >
            {t("common.headerQuote")}
          </p>
          <span
            data-header-location
            lang={isEn ? "en" : "ru"}
            className="hidden shrink-0 text-[10px] font-medium tracking-[0.2em] text-sand uppercase lg:inline"
          >
            {isEn ? t("common.locationEn") : t("common.locationRu")}
          </span>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={t("header.mobileNavigation")}
          className="border-t border-border bg-stone-surface px-4 py-3 xl:hidden"
        >
          <div className="flex flex-col divide-y divide-border">
            {navLinks.map((item, index) => {
              const active = isNavActive(item);
              const content = (
                <>
                  <span className="w-8 shrink-0 font-display text-2xl leading-none text-sand transition-colors group-hover:text-turquoise">
                    0{index + 1}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-display text-xl font-semibold leading-none text-foreground transition-colors group-hover:text-primary">
                      {item.label}
                    </span>
                    <span className={mobileNavDetailClass}>
                      {item.detail}
                    </span>
                  </span>
                </>
              );

              const activeClass = active
                ? "border-turquoise bg-card/70"
                : "";

              return item.to ? (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${mobileNavClass} ${activeClass}`}
                >
                  {content}
                </Link>
              ) : (
                <Link
                  key={item.hash}
                  to={homePath}
                  hash={item.hash}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: true, includeHash: true }}
                  aria-current={active ? "location" : undefined}
                  className={`${mobileNavClass} ${activeClass}`}
                >
                  {content}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                to={homePath}
                hash="contacts"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                {isEn ? t("footer.ctaEn") : t("footer.ctaRu")}
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
