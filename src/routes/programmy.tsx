import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";

import { PROGRAMS } from "@/data/programs";

export const Route = createFileRoute("/programmy")({
  head: () => ({
    meta: [
      { title: "Программы — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Флагманская программа «Общий маршрут» для родителей и подростков, детские и социальные выезды, корпоративные тимбилдинги, обучение туристским навыкам и международные поездки.",
      },
      { property: "og:title", content: "Программы — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "«Общий маршрут» для подростков и родителей, корпоративные тимбилдинги, детские путешествия, спортивная подготовка и международные поездки с партнёрами.",
      },
      { property: "og:url", content: `${SITE_URL}/programmy` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/programmy` }],
  }),
  component: ProgramsPage,
});

function ProgramsStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Программы «Хрустального горизонта»",
    numberOfItems: PROGRAMS.length,
    itemListElement: PROGRAMS.map((program, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: program.title,
        description: program.lead,
        serviceType: program.eyebrow,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Place", name: "Южный Урал, Республика Башкортостан" },
        url: program.detailPath
          ? `${SITE_URL}${program.detailPath}`
          : `${SITE_URL}/programmy#${program.slug}`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function ProgramsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Люди", to: "/lyudi" }, { label: "Программы" }]} />
        <section className="catalog-hero border-b border-border bg-stone-warm py-16 sm:py-20">
          <div className="catalog-hero__inner mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Программы · команды · семьи</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Программы, которые{" "}
              <span className="italic text-turquoise">объединяют</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Семейные путешествия, командные программы с разными сценариями участия психолога,
              программы для детей и подростков. А ещё — обучение туристским навыкам
              и экспедиции для тех, кто хочет двигаться дальше.
            </p>
          </div>
        </section>

        {[
          {
            id: "corporate-programs",
            eyebrow: "Для команд",
            title: "Корпоративные программы",
            description: "Командные выезды с совместными задачами на маршруте. Для более глубокой работы можно согласовать отдельный сценарий с участием психолога.",
            items: PROGRAMS.filter((program) => program.group === "corporate"),
          },
          {
            id: "family-programs",
            eyebrow: "Для семей",
            title: "Семейные путешествия",
            description: "Совместные поездки и новые впечатления для родителей и детей. Для семейной программы «Общий маршрут» предусмотрены отдельные форматы и предварительная подготовка.",
            items: PROGRAMS.filter((program) => program.group === "family"),
          },
          {
            id: "children-programs",
            eyebrow: "Для детей и подростков",
            title: "Детские, образовательные и социальные программы",
            description: "Походы для детей и школьных групп, знакомство с природой и туристскими навыками. Социальные выезды организуются совместно со школами, фондами и другими партнёрами.",
            items: PROGRAMS.filter((program) => program.group === "children"),
          },
          {
            id: "special-programs",
            eyebrow: "Навыки и экспедиции",
            title: "Учиться, исследовать, идти дальше",
            description: "Учебные форматы на Таганае, подготовка к сложным маршрутам и помощь в организации международных путешествий. Содержание, доступность и условия согласуются отдельно.",
            items: PROGRAMS.filter((program) => program.group === "special"),
          },
        ].map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 py-14 sm:py-20">
            <div className="mx-auto max-w-5xl px-4 sm:px-8">
              <div className="mb-8">
                <p className="editorial-eyebrow text-turquoise">{section.eyebrow}</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{section.title}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{section.description}</p>
              </div>
              <div className="space-y-10">
                {section.items.map((program) => (
                  <article
                    key={program.slug}
                    id={program.slug}
                    className="catalog-route-card scroll-mt-24 border border-border bg-card p-6 sm:p-9"
                  >
                    <p className="editorial-eyebrow text-turquoise">{program.eyebrow}</p>
                    <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">
                      {program.title}
                    </h3>
                    <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/85">
                      {program.lead}
                    </p>

                    <dl className="mt-6 grid gap-4 border-y border-border py-5 sm:grid-cols-3">
                      <div>
                        <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                          Кому подходит
                        </dt>
                        <dd className="mt-1 text-sm text-foreground/90">{program.forWhom}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                          Формат
                        </dt>
                        <dd className="mt-1 text-sm text-foreground/90">{program.format}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                          Стоимость
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-foreground">{program.price}</dd>
                      </div>
                    </dl>

                    <ul className="mt-5 space-y-2.5">
                      {program.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm leading-relaxed">
                      <p className="text-foreground/85">
                        <span className="font-semibold">Что входит: </span>
                        {program.included}
                      </p>
                      <p className="text-muted-foreground">{program.note}</p>
                    </div>

                    <Link
                      to={program.detailPath ?? "/booking"}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                    >
                      <span>{program.detailPath ? "Подробнее о программе" : "Обсудить программу"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="border-t border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Индивидуальные путешествия</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Соберём маршрут под вашу задачу
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Хотите соединить несколько направлений, выбрать другую продолжительность
              или отправиться в экспедицию за пределы Южного Урала? Обсудим подготовку,
              сезон, логистику и состав программы — от первого замысла до возвращения.
            </p>
            <Link
              to="/booking"
              className="mt-6 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
            >
              <span>Подобрать путешествие</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <ProgramsStructuredData />
    </div>
  );
}
