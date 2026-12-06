import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/napravleniya")({
  head: () => ({
    meta: [
      { title: "Направления путешествий — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Выберите основное направление путешествия: горные маршруты, сплавы или программы для семей, детей и команд. Отдельно — помощь в организации поездок в Киргизию с партнёрами на месте.",
      },
      { property: "og:title", content: "Направления путешествий — Хрустальный горизонт" },
      { property: "og:description", content: "Три направления проекта: горы, реки и люди. Международные поездки — отдельно, с партнёрами." },
      { property: "og:url", content: `${SITE_URL}/napravleniya` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/napravleniya` }],
  }),
  component: DirectionsIndexPage,
});

const DIRECTIONS = [
  {
    to: "/gory" as const,
    number: "01",
    title: "Горы",
    eyebrow: "Пешие маршруты и походы",
    text: "Ялангас, Айгир, Яндык, авторские горные и многодневные путешествия.",
    image: "hero-ridge-light",
    alt: "Горный хребет Южного Урала",
  },
  {
    to: "/reki" as const,
    number: "02",
    title: "Реки",
    eyebrow: "Сплавы и водные путешествия",
    text: "Белая и другие реки Южного Урала. Водную часть проводит команда партнёра.",
    image: "rafting",
    alt: "Сплав по реке Белой",
  },
  {
    to: "/lyudi" as const,
    number: "03",
    title: "Люди",
    eyebrow: "Семьи, дети и команды",
    text: "Совместные путешествия, семейные программы, детские походы и командное взаимодействие.",
    image: "aigir-real",
    alt: "Участники похода на Южном Урале",
  },
];

function DirectionsIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Направления" }]} />
        <section className="catalog-hero border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="catalog-hero__inner mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Хрустальный горизонт · направления</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Какое путешествие <span className="italic text-turquoise">вам ближе?</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Три самостоятельных направления, объединённых опытом инструктора и вниманием к участникам. Выберите формат — на странице направления собраны подходящие маршруты и программы.
            </p>
          </div>
        </section>
        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-8 md:grid-cols-2 xl:grid-cols-3">
            {DIRECTIONS.map((direction) => (
              <Link key={direction.to} to={direction.to} className="group grid overflow-hidden border border-border bg-card sm:grid-cols-5">
                <div className="overflow-hidden sm:col-span-2">
                  <Picture name={direction.image} alt={direction.alt} sizes="(min-width: 640px) 35vw, 100vw" className="h-full min-h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-3 sm:p-8">
                  <p className="editorial-eyebrow text-turquoise">{direction.number} · {direction.eyebrow}</p>
                  <h2 className="mt-2 text-3xl font-semibold">{direction.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{direction.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">Открыть направление <ArrowUpRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="border-t border-border bg-stone-warm py-10 sm:py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-turquoise">За пределами Южного Урала</p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Другие путешествия</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Помогаем познакомиться с предложениями путешествий в Киргизию и обсудить организацию с партнёрами на месте. Это дополнительное международное направление, а не четвёртый основной раздел проекта.
              </p>
            </div>
            <Link to="/kyrgyzstan" className="inline-flex shrink-0 items-center gap-2 border border-primary px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              Киргизия · с партнёрами <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
