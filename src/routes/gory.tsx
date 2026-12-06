import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mountain, ShieldCheck } from "lucide-react";
import { AUTHOR_ROUTES, DAY_ROUTES, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/gory")({
  head: () => ({
    meta: [
      { title: "Горные маршруты Южного Урала — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Походы выходного дня, авторские и многодневные маршруты по Южному Уралу из Белорецка: Ялангас, Айгир, Яндык, Инзерские Зубчатки и другие хребты.",
      },
      { property: "og:title", content: "Горы Южного Урала — Хрустальный горизонт" },
      { property: "og:description", content: "Однодневные походы, авторские маршруты и многодневные путешествия с инструктором-проводником." },
      { property: "og:url", content: `${SITE_URL}/gory` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/gory` }],
  }),
  component: MountainsPage,
});

const ROUTE_GROUPS = [
  {
    id: "author-mountains",
    title: "Авторские горные маршруты",
    description: "Скальные участки, каменные реки, открытые гребни и маршруты с ночёвкой.",
    category: "Горные маршруты",
  },
  {
    id: "combined-trips",
    title: "Комбинированные путешествия",
    description: "Пеший этап в горах и водный маршрут в одной поездке — несколько способов увидеть Южный Урал.",
    category: "Комбинированные путешествия",
  },
  {
    id: "sport-tourism",
    title: "Спортивный туризм и подготовка",
    description: "Развитие туристских навыков и подготовительные программы для более сложных маршрутов.",
    category: "Спортивный туризм",
  },
] as const;

function MountainsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Горы" }]} />
        <section className="catalog-hero relative overflow-hidden border-b border-border bg-graphite text-graphite-foreground">
          <div className="absolute inset-0">
            <Picture name="hero-ridge-light" alt="Открытый хребет Южного Урала в мягком вечернем свете" sizes="100vw" className="h-full w-full object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/75 to-graphite-deep/25" />
          </div>
          <div className="catalog-hero__inner relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
            <p className="editorial-eyebrow text-sand">Горы · Южный Урал</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.04] font-semibold sm:text-6xl">
              От первой тропы до <span className="italic text-turquoise-soft">большого горизонта</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Однодневные походы из Белорецка, авторские маршруты по хребтам и многодневные путешествия. Андрей лично ведёт пешие маршруты и подбирает путь под сезон, условия и возможности группы.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/gory" hash="multi-day" className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">
                Многодневные маршруты <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/booking" className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10">
                Подобрать путешествие
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-graphite-foreground/25 pt-4 text-xs text-graphite-foreground/75">
              <span>Из Белорецка</span><span>Однодневные и многодневные маршруты</span><span>Круглый год с учётом условий</span>
            </div>
          </div>
        </section>

        <section id="multi-day" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Многодневные путешествия</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Многодневное путешествие собирается под вашу группу</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Можно выбрать знакомство с горами с базой в Белорецке или более насыщенную программу с несколькими хребтами. Детали, логистика и размещение согласуются под состав группы.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                ["По согласованию", "Первые горы Урала", "Знакомство с регионом: лесные тропы, кварцитовые останцы и Каменная река. Продолжительность, размещение и нагрузка согласуются под группу."],
                ["По согласованию", "Большой Урал", "Возможное сочетание маршрутов Ялангас, Инзерские Зубчатки и Айгир. Состав путешествия и логистика согласуются под группу."],
                ["По согласованию", "Горная неделя", "Несколько радиальных выходов из Белорецка. Конкретные маршруты, продолжительность, размещение и нагрузка согласуются под группу."],
              ].map(([duration, title, description]) => (
                <article key={title} className="mineral-expedition-card flex flex-col border border-border bg-card p-6">
                  <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">{duration}</p>
                  <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  <Link to="/booking" className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">
                    Обсудить программу <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <p className="mt-3 text-xs text-muted-foreground">Стоимость и состав услуг согласуются отдельно.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Маршруты выходного дня</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Три знакомых имени — три разных характера гор</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Можно выбрать мягкий рельеф для первого знакомства или открытые скальные участки. Нагрузку, трансфер и формат заброски обсуждаем до выезда.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {DAY_ROUTES.map((route) => (
                <article key={route.slug} className="catalog-route-card flex flex-col border border-border bg-card">
                  <Link to={route.slug} className="block overflow-hidden">
                    <Picture name={route.imageName} alt={route.imageAltRu} sizes="(min-width: 1024px) 33vw, 100vw" className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105" />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="editorial-eyebrow text-turquoise">{route.tagRu} · {route.elevationRu}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{route.titleRu}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{route.summaryRu}</p>
                    <Link to={route.slug} className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">
                      Подробнее о маршруте <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Форматы путешествий</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Когда хочется пройти дальше</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Авторские маршруты, сочетание гор и рек, спортивная подготовка — каждый формат требует своего темпа и уровня готовности.</p>
            </div>
            <div className="space-y-12">
              {ROUTE_GROUPS.map((group) => {
                const routes = AUTHOR_ROUTES.filter((route) => route.category === group.category);
                return (
                  <section key={group.id} id={group.id} className="scroll-mt-24">
                    <div className="mb-5">
                      <h3 className="text-2xl font-semibold sm:text-3xl">{group.title}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {routes.map((route) => (
                        <article key={route.slug} className="catalog-route-card flex flex-col border border-border bg-card p-6">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[10px] font-semibold tracking-[0.14em] text-turquoise uppercase">{route.level}</span>
                            <span className="text-xs text-muted-foreground">{route.duration}</span>
                          </div>
                          <h4 className="mt-3 text-xl font-semibold">{route.title}</h4>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{route.pitch}</p>
                          <p className="mt-4 text-xs text-muted-foreground">Подойдёт: {route.forWhom}</p>
                          <Link to="/marshruty/$slug" params={{ slug: route.slug }} className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">
                            Программа маршрута <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Mountain className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Зимний сезон</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Урал не заканчивается вместе с летом</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Зимой маршрут становится короче, выход начинается раньше, а требования к одежде и погодному запасу строже. Решение о выходе принимается по фактическим условиям.</p>
              <Link to="/zima" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Зимние маршруты <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
            <div className="border border-border bg-card p-6 lg:col-span-5">
              <ShieldCheck className="h-6 w-6 text-turquoise" />
              <h3 className="mt-3 text-xl font-semibold">Детские маршруты</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Походы для детей и подростков рассматриваем отдельно: возраст, опыт, участие взрослых, состав сопровождения и маршрут согласуются под конкретную группу.</p>
              <Link to="/lyudi" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Программы для людей и семей <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-graphite py-14 text-graphite-foreground sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-sand">Следующий шаг</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Выберем маршрут под вашу группу</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite-foreground/80">Обсудим подготовку, сезон, нагрузку, трансфер и продолжительность. Никаких обязательств до согласования условий конкретного выезда.</p>
            </div>
            <Link to="/booking" className="inline-flex shrink-0 items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Обсудить маршрут <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
