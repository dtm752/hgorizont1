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
          "Четыре направления «Хрустального горизонта»: горные маршруты, сплавы, семейные и командные программы, помощь в организации путешествий в Киргизию.",
      },
      { property: "og:title", content: "Направления путешествий — Хрустальный горизонт" },
      { property: "og:description", content: "Горы. Реки. Люди. Международные путешествия." },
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
    text: "Белая и другие реки Южного Урала. Водную часть организует команда партнёра.",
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
  {
    to: "/kyrgyzstan" as const,
    number: "04",
    title: "Киргизия",
    eyebrow: "Международные путешествия",
    text: "Знакомство с предложениями местных организаторов и помощь в согласовании поездки.",
    image: "malinovaya",
    alt: "Горный ландшафт",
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
              Горы. Реки. <span className="italic text-turquoise">Люди.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Четыре самостоятельных входа в путешествия компании. Выберите направление — на отдельной странице собраны подходящие форматы и способы обсудить поездку.
            </p>
          </div>
        </section>
        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-8 md:grid-cols-2">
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
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
