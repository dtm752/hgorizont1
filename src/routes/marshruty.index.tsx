import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  AUTHOR_ROUTES,
  DAY_ROUTES,
  OG_IMAGE,
  SITE_URL,
} from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/marshruty/")({
  head: () => ({
    meta: [
      { title: "Маршруты Южного Урала — горы и реки | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Горные маршруты, сплавы, комбинированные путешествия и спортивный туризм на Южном Урале. Подбор маршрута и программы для групп.",
      },
      { property: "og:title", content: "Маршруты Южного Урала — горы и реки | Хрустальный горизонт" },
      {
        property: "og:description",
        content: "От похода на один день до многодневной экспедиции по Южному Уралу.",
      },
      { property: "og:url", content: `${SITE_URL}/marshruty` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/marshruty` }],
  }),
  component: TravelCatalogPage,
});

const DEMO_PRICES: Record<string, string> = {
  "medvezhiy-hrebet": "от 17 900 ₽",
  "kamennyy-labirint": "от 4 200 ₽",
  "siniye-skaly": "от 4 500 ₽",
  "dva-lica-urala": "от 18 900 ₽",
  "gory-i-reka": "от 26 900 ₽",
  "vkus-urala": "от 4 900 ₽",
  "sportivnyy-ural": "от 3 900 ₽",
  "gorizont-komandy": "от 9 900 ₽",
  "pervye-gory": "от 2 900 ₽",
  "shkola-sledopyta": "от 2 500 ₽",
  "taganay-podgotovka": "от 19 900 ₽",
  "kirgiziya-podgotovka": "от 29 900 ₽",
};

const TRAVEL_ROUTE_GROUPS = [
  {
    id: "author-mountains",
    title: "Авторские горные маршруты",
    category: "Горные маршруты",
    description: "Хребты, скальные участки, каменные реки и маршруты с ночёвкой.",
  },
  {
    id: "combined-trips",
    title: "Комбинированные путешествия",
    category: "Комбинированные путешествия",
    description: "Один тур — несколько стихий: пеший этап в горах и сплав по реке в рамках одной программы.",
  },
  {
    id: "sport-tourism",
    title: "Спортивный туризм",
    category: "Спортивный туризм",
    description: "Спортивные походы, обучение, подготовка к сложным маршрутам и экспедициям.",
  },
  {
    id: "gastronomy-trips",
    title: "Гастрономические путешествия",
    category: "Гастрономические путешествия",
    description: "Маршруты, в которых знакомство с Южным Уралом дополняют местная кухня и традиции.",
  },
] as const;



function TravelCatalogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="catalog-hero border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Маршруты · Горы. Реки.</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              От горной тропы
              <span className="italic text-turquoise"> до большой реки</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Пешие и многодневные маршруты в горах, сплавы по рекам и путешествия, которые
              соединяют несколько форматов. Выберите свой путь по Южному Уралу.
            </p>
            <nav aria-label="Категории маршрутов" className="mt-8 flex flex-wrap gap-2">
              {[
                ["#gornye-marshruty", "Горы"],
                ["#splavy", "Реки"],
                ["#combined-trips", "Комбинированные туры"],
                ["#sport-tourism", "Спортивный туризм"],
                ["#gastronomy-trips", "Гастрономические маршруты"],
              ].map(([href, label]) => (
                <a key={href} href={href} className="catalog-pill border border-border bg-card/70 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-turquoise">
                  {label}
                </a>
              ))}
            </nav>
            <p className="mt-4 text-xs text-muted-foreground">
              Цены на сайте — демонстрационные ориентиры за участника.
            </p>
          </div>
        </section>

        <section id="gornye-marshruty" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Горы</p>
                <h2 className="catalog-section-heading mt-2 text-3xl font-semibold sm:text-4xl">Горные маршруты выходного дня</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Выезд из Белорецка, сопровождение гида и возвращение в тот же день.
                Вместимость и состав сопровождения зависят от выбранного маршрута и конфигурации выезда.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DAY_ROUTES.map((route) => (
                <article key={route.slug} className="catalog-route-card flex flex-col border border-border bg-card">
                  <Link to={route.slug} className="block overflow-hidden">
                    <Picture
                      name={route.imageName}
                      alt={route.imageAltRu}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="editorial-eyebrow text-turquoise">{route.tagRu} · {route.elevationRu}</p>
                    <h3 className="mt-3 text-2xl font-semibold">
                      <Link to={route.slug} className="hover:text-turquoise">{route.titleRu}</Link>
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{route.summaryRu}</p>
                    <div className="mt-6 flex items-end justify-between gap-3 border-t border-border pt-4">
                      <div>
                        <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">Демо-ориентир за участника</p>
                        <p className="mt-1 text-xl font-semibold text-foreground">
                          {route.titleRu === "Ялангас" ? "от 4 500 ₽" : route.titleRu === "Айгир" ? "от 3 900 ₽" : "от 3 500 ₽"}
                        </p>
                      </div>
                      <Link to={route.slug} className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">
                        Подробнее <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="editorial-eyebrow text-turquoise">Зимний сезон</p>
                <h3 className="mt-2 text-xl font-semibold">Южный Урал зимой — другой характер гор</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Снег, короткий световой день и особые требования к экипировке.
                  Зимний маршрут и темп подбираем под погоду и состав группы.
                </p>
              </div>
              <Link to="/zima" className="inline-flex shrink-0 items-center gap-2 border border-primary px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                Зимние маршруты <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="catalog-format-section border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-10">
              <p className="editorial-eyebrow text-turquoise">Форматы путешествий</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Выберите свой характер Урала</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                От сложных горных троп до путешествий, в которых пеший маршрут соединяется со сплавом.
                Каждый тур — самостоятельная программа с понятным составом и уровнем нагрузки.
              </p>
            </div>

            <div className="space-y-12">
              {TRAVEL_ROUTE_GROUPS.map((group) => {
                const routes = AUTHOR_ROUTES.filter((route) => route.category === group.category);
                if (routes.length === 0) return null;

                return (
                  <section key={group.id} id={group.id} className="scroll-mt-24">
                    <div className="mb-6">
                      <p className="editorial-eyebrow text-turquoise">{group.category}</p>
                      <h3 className="catalog-section-heading mt-2 text-2xl font-semibold sm:text-3xl">{group.title}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {routes.map((route) => (
                        <article key={route.slug} id={route.slug} className="catalog-route-card flex scroll-mt-24 flex-col border border-border bg-card p-6">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[10px] font-semibold tracking-[0.14em] text-turquoise uppercase">{route.level}</span>
                            <span className="shrink-0 text-xs text-muted-foreground">{route.duration}</span>
                          </div>
                          <h4 className="mt-3 text-2xl font-semibold">{route.title}</h4>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{route.pitch}</p>
                          <p className="mt-4 text-xs text-muted-foreground">Подойдёт: {route.forWhom}</p>
                          <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
                            <div>
                              <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">Демо-ориентир на участника</p>
                              <p className="mt-1 text-xl font-semibold">{DEMO_PRICES[route.slug] ?? "по запросу"}</p>
                            </div>
                            <Link
                              to="/marshruty/$slug"
                              params={{ slug: route.slug }}
                              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                            >
                              Программа <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        <section id="splavy" className="catalog-river-feature scroll-mt-24 grid bg-graphite text-graphite-foreground lg:grid-cols-12">
          <div className="relative min-h-[300px] lg:col-span-5 lg:min-h-[480px]">
            <Picture name="rafting" alt="Сплав по реке Белой среди скал Южного Урала" sizes="(min-width: 1024px) 42vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-4 py-12 sm:px-10 lg:col-span-7 lg:px-16">
            <p className="editorial-eyebrow text-sand">Реки · май — август</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Сплавы по рекам Южного Урала</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-graphite-foreground/85">
              Сплавы по Белой и другим рекам Южного Урала — от спокойных семейных участков до многодневных водных маршрутов. Водный этап можно соединить с наземной программой, трансфером и размещением.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <p><span className="block text-[10px] tracking-wider text-sand uppercase">Демо-ориентир</span><strong className="mt-1 block text-2xl">от 8 900 ₽</strong><span className="text-xs text-graphite-foreground/70">за участника · 1–2 дня</span></p>
              <Link to="/programmy" className="inline-flex items-center gap-2 border border-sand/60 px-5 py-3 text-sm font-medium hover:bg-sand/10">
                Программы для команд и семей <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Горы · несколько дней</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Многодневные горные путешествия</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Готовые маршруты для тех, кто приезжает на Южный Урал не на один выходной.
                Трансфер, размещение и питание можно собрать в единый пакет.
              </p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Первые горы Урала", duration: "2 дня", price: "от 12 900 ₽", description: "Белорецк как база, лесные тропы, кварцитовые останцы и Каменная река. Подойдёт для первого путешествия с ночёвкой." },
                { title: "Большой Урал", duration: "3 дня", price: "от 27 900 ₽", description: "Ялангас, Инзерские Зубчатки и Айгир — три разных характера Южного Урала." },
                { title: "Горная неделя", duration: "7 дней", price: "от 54 900 ₽", description: "Неделя радиальных выходов из Белорецка: Малиновая, Каменная река, Ялангас, Инзерские Зубчатки и Айгир." },
              ].map((trip) => (
                <article key={trip.title} className="mineral-expedition-card flex flex-col border border-border bg-card p-6">
                  <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">{trip.duration}</p>
                  <h3 className="mt-3 text-xl font-semibold">{trip.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{trip.description}</p>
                  <p className="mt-5 border-t border-border pt-4 text-xl font-semibold">{trip.price}<span className="block text-[10px] font-normal text-muted-foreground">демонстрационная стоимость</span></p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-stone-surface py-12 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-turquoise">Дальние программы</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Подготовка и экспедиции</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Подготовительные выезды и путешествия в горы за пределами привычных маршрутов.
                Отдельные сценарии подбираем для тех, кто готовится к более сложным экспедициям.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/programmy" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-turquoise">
                Программы и подготовка <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
    </div>
  );
}
