import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Phone, ShieldCheck, Users } from "lucide-react";
import { CONTACTS, DAY_ROUTES, FAQ_RU, MULTIDAY_TRIPS_RU, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FaqSection } from "@/components/FaqSection";
import { FormatComparison } from "@/components/FormatComparison";
import { Picture } from "@/components/Picture";
import { StructuredData } from "@/components/StructuredData";
import { TrustSection } from "@/components/TrustSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Хрустальный Горизонт — путешествия по Южному Уралу" },
      {
        name: "description",
        content:
          "Авторские маршруты по горам и рекам Южного Урала из Белорецка. Пешие походы с лицензированным инструктором-проводником, сплавы с надёжными партнёрами — профессионалами водного туризма и вниманием к каждому участнику группы.",
      },
      { property: "og:title", content: "Хрустальный Горизонт — Горы. Реки. Люди." },
      {
        property: "og:description",
        content:
          "Пешие маршруты ведёт лично Андрей Иванюта — лицензированный инструктор-проводник с опытом около 30 лет. Сплавы организуем вместе с надёжными партнёрами — опытными специалистами по водному туризму; маршрут и темп подбираем под людей и реальные условия.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:site_name", content: "Хрустальный Горизонт" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground"
      >
        Перейти к содержанию
      </a>

      <SiteHeader lang="ru" />

      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="home-hero relative flex min-h-[640px] items-end overflow-hidden bg-graphite-deep text-graphite-foreground sm:min-h-[760px]">
          <Picture
            name="hero-ridge-light"
            alt="Путешественники на открытом горном хребте Южного Урала"
            className="absolute inset-0 h-full w-full object-cover object-center"
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
          <div className="hero-scrim home-hero__scrim absolute inset-0" />
          <div className="home-hero__facets" aria-hidden="true" />

          <div className="home-hero__content relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
            <p className="home-hero__tagline mb-3 font-display text-xl font-medium tracking-wide text-sand sm:text-2xl">
              Горы. Реки. Люди.
            </p>
            <p className="home-hero__eyebrow editorial-eyebrow text-turquoise-soft">
              Белорецк · Южный Урал
            </p>
            <h1 className="home-hero__title mt-3 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-tight sm:text-7xl lg:text-[5.25rem]">
              Открывай Южный Урал.{" "}
              <span className="italic text-sand">Открывай больше.</span>
            </h1>
            <p className="home-hero__lead mt-5 max-w-2xl text-base leading-relaxed text-graphite-foreground/92 sm:text-lg">
              Ялангас на рассвете, скалы Айгира, тихие плёсы Белой. Открываем Южный Урал
              пешком и с воды — с уважением к горам и вниманием к каждому участнику.
              Пешие маршруты ведёт лично Андрей Иванюта, лицензированный инструктор-проводник;
              сплавы организуем вместе с надёжными партнёрами — опытными специалистами по водному туризму.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#routes"
                className="inline-flex items-center gap-3 bg-turquoise px-6 py-3.5 text-sm font-medium tracking-wide text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Выбрать маршрут</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/guide"
                className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-6 py-3.5 text-sm font-medium tracking-wide text-graphite-foreground transition-colors hover:bg-graphite-foreground/10"
              >
                <span>Познакомиться с командой</span>
              </a>
            </div>

            <div className="home-hero__facts mt-8 flex flex-col gap-2 border-t border-graphite-foreground/25 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2">
              <p className="text-xs leading-snug text-graphite-foreground/85">
                <span className="font-semibold text-sand">≈ 30 лет</span> в горах
              </p>
              <p className="text-xs leading-snug text-graphite-foreground/85">
                <span className="font-semibold text-sand">Лицензия</span> инструктора-проводника
              </p>
              <p className="text-xs leading-snug text-graphite-foreground/85">
                <span className="font-semibold text-sand">Сплавы</span> с надёжными партнёрами
              </p>
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-turquoise via-sand to-transparent opacity-80"
            aria-hidden="true"
          />
        </section>

        {/* Editorial Intro */}
        <section className="crystal-intro border-b border-border bg-card">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
            <div className="crystal-intro__label lg:col-span-4">
              <p className="editorial-eyebrow text-turquoise">Хрустальный горизонт</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl leading-tight font-semibold sm:text-5xl">
                Не просто добраться до вершины.{" "}
                <span className="italic text-turquoise">Почувствовать место.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Мы открываем Южный Урал через горные тропы, открытые хребты и спокойную
                воду уральских рек. Здесь важны не только виды, но и сам путь, команда и
                внимание к каждому участнику — будь то семейная прогулка, поход выходного
                дня или многодневный выезд.
              </p>
            </div>
          </div>
        </section>

        {/* Trust */}
        <TrustSection />

        {/* Day Routes */}
        <section id="routes" className="mineral-routes bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Однодневные маршруты</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Ялангас, Айгир, Яндык
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Выходы из Белорецка круглый год. Даты, стоимость и условия участия
                уточняются перед каждым выездом с учётом погоды и состава группы.
              </p>
              <Link
                to="/marshruty"
                className="inline-flex shrink-0 items-center gap-2 border border-border px-5 py-3 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:border-primary"
              >
                <span>Авторские маршруты</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              {DAY_ROUTES.map((route, idx) => (
                <article
                  key={route.slug}
                  className={`mineral-route-card group flex flex-col border border-border bg-card ${
                    idx === 0
                      ? "lg:col-span-5"
                      : idx === 1
                        ? "lg:col-span-7 lg:grid lg:grid-cols-12"
                        : "lg:col-span-12 lg:grid lg:grid-cols-12"
                  }`}
                >
                  <Link
                    to={route.slug}
                    className={`mineral-route-card__media relative block overflow-hidden bg-graphite ${
                      idx === 0
                        ? "h-72 sm:h-80"
                        : idx === 1
                          ? "h-64 lg:col-span-6 lg:h-full"
                          : "h-64 lg:col-span-5 lg:h-72"
                    }`}
                  >
                    <Picture
                      name={route.imageName}
                      alt={route.imageAltRu}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="mineral-route-card__index absolute bottom-3 left-4 bg-graphite-deep/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-graphite-foreground uppercase">
                      {route.indexLabel}
                    </span>
                  </Link>

                  <div
                    className={`mineral-route-card__body flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                      idx === 1 ? "lg:col-span-6" : idx === 2 ? "lg:col-span-7" : ""
                    }`}
                  >
                    <div>
                      <p className="editorial-eyebrow text-turquoise">
                        {route.tagRu} · {route.elevationRu}
                      </p>
                      <h3 className="mt-2 text-3xl font-semibold text-foreground">
                        {route.titleRu}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {route.summaryRu}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <Link
                        to={route.slug}
                        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                      >
                        <span>О маршруте</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href="#contacts"
                        className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
                      >
                        Узнать о выезде
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Belaya River Rafting */}
        <section
          id="river"
          className="river-feature grid bg-graphite text-graphite-foreground lg:grid-cols-12"
        >
          <div className="river-feature__media relative min-h-[320px] lg:col-span-6 lg:min-h-[540px]">
            <Picture
              name="rafting"
              alt="Летний сплав по реке Белой вдоль уральских скал"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="river-feature__copy flex flex-col justify-center px-4 py-14 sm:px-10 lg:col-span-6 lg:px-16">
            <p className="river-feature__kicker editorial-eyebrow text-sand">
              Река Белая · летний сезон (май — август)
            </p>
            <h2 className="mt-3 text-4xl leading-[1.04] font-semibold sm:text-6xl">
              Увидеть Урал <span className="italic text-turquoise-soft">с воды.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-graphite-foreground/85">
              Сплавы организуем вместе с надёжными партнёрами — опытными специалистами по
              водному туризму. Можно обсудить маршрут по Белой — например, участок от
              Арского камня до Азапкиной поляны — или другой вариант по рекам региона.
              Возможность выезда, программу, условия и стоимость согласуем до подтверждения участия.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contacts"
                className="inline-flex items-center gap-3 border border-sand/60 px-6 py-3.5 text-sm font-medium text-graphite-foreground transition-colors hover:bg-sand/15"
              >
                <span>Обсудить сплав</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Multi-day Trips */}
        <section id="multiday" className="mineral-expeditions border-b border-border bg-stone-warm py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Многодневные путешествия</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Когда одного дня мало
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Многодневные маршруты доступны по предварительному согласованию.
                Состав программы, логистику, размещение, сопровождение и стоимость
                подтверждаем отдельно для каждой группы.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {MULTIDAY_TRIPS_RU.map((trip) => (
                <article
                  key={trip.title}
                  className="mineral-expedition-card flex flex-col justify-between border border-border bg-card p-6"
                >
                  <div>
                    <span className="inline-block border border-sand bg-sand-soft px-2.5 py-1 text-[11px] font-semibold tracking-wider text-foreground uppercase">
                      {trip.duration}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold text-foreground">
                      {trip.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {trip.description}
                    </p>
                  </div>
                  <a
                    href="#contacts"
                    className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                  >
                    <span>Запросить программу</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Travel formats */}
        <FormatComparison />

        {/* All directions teaser */}
        <section className="border-b border-border bg-card py-12 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-turquoise">Программы · команды · семьи</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                Программы, которые объединяют
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Для команд, семей и детей: совместные маршруты, корпоративный тимбилдинг с психологом
                и программы, в которых участники учатся действовать вместе, договариваться
                и создавать общий опыт.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3">
              <Link
                to="/programmy"
                className="inline-flex items-center justify-center gap-2 border border-primary bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:border-turquoise hover:bg-turquoise"
              >
                <span>Все программы</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Guide & Team */}
        <section id="guide" className="border-b border-border bg-card py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-border bg-stone-surface">
                <Picture
                  name="guide-andrey"
                  alt="Андрей Иванюта на горном маршруте Южного Урала"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <p className="editorial-eyebrow text-turquoise">Гид и организатор</p>
              <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                Андрей Иванюта — гид и организатор
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Пешие маршруты ведёт Андрей Иванюта лично: лицензия инструктора-проводника есть,
                около 30 лет в горах. С вами переписывается он же — от первого
                сообщения и подбора маршрута до возвращения в Белорецк, без
                колл-центра и подрядчиков.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Мы заранее решаем организационные детали: трансфер, размещение и
                наполнение программы. По запросу дополняем маршрут гастрономическими
                акцентами, вечером у костра или башкирской баней с травами.
              </p>
              <Link
                to="/guide"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
              >
                <span>Подробнее об Андрее</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={CONTACTS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
                >
                  <span>Написать Андрею в VK</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={CONTACTS.phonePrimaryHref}
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground hover:border-primary"
                >
                  <Phone className="h-4 w-4 text-turquoise" />
                  <span>{CONTACTS.phonePrimary}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Responsible Organization & Safety */}
        <section id="approach" className="bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">
                  Ответственная организация
                </p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Важен каждый шаг
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Хорошее путешествие начинается задолго до выхода на тропу — с подготовки,
                ясных договорённостей и внимания к людям.
              </p>
            </div>

            <div className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-3">
              <article>
                <Compass className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Подготовка маршрута</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Оцениваем состояние тропы, уровень воды и прогноз погоды перед выездом.
                  Каждый маршрут имеет понятный почасовой ритм и запасной план при
                  ухудшении условий.
                </p>
              </article>
              <article>
                <Users className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Внимание к группе</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Следим за темпом движения и самочувствием участников, чтобы никто не
                  оставался один на тропе или на воде. Подбираем маршруты для семей,
                  новичков и опытных туристов.
                </p>
              </article>
              <article>
                <ShieldCheck className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-2xl font-semibold">Понятные условия заранее</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  До подтверждения участия открыто обсуждаем нагрузку, список экипировки,
                  трансфер, стоимость и порядок переноса при непогоде.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Real Photo Gallery */}
        <section id="gallery" className="mineral-gallery border-t border-border bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Южный Урал в кадрах</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Места и моменты</h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Хребты, скалы и реки Башкортостана. Нажмите на фотографию, чтобы открыть её
                в полном размере.
              </p>
            </div>

            <PhotoGallery lang="ru" />
            <p className="mt-5 text-xs text-muted-foreground">
              В галерее использованы локальные фотографии природных мест Южного Урала из
              архива проекта. Сторонние отзывы и вымышленные фотоотчёты не публикуются.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection
          eyebrow="Частые вопросы"
          heading="Перед выходом на маршрут"
          note="Ответы на основные организационные вопросы. Если нужно обсудить детали — напишите или позвоните напрямую."
          items={FAQ_RU}
        />

        {/* Contacts & Booking CTA */}
        <section id="contacts" className="mineral-contact bg-graphite text-graphite-foreground py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-sand">Начнём с разговора</p>
              <h2 className="mt-3 text-4xl leading-tight font-semibold sm:text-6xl">
                Куда отправимся в следующий раз?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-graphite-foreground/80">
                Напишите или позвоните организатору, чтобы узнать ближайшие даты выездов,
                свободные места, стоимость и условия участия под ваш формат.
              </p>
            </div>

            <div className="border-t border-graphite-foreground/20 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="editorial-eyebrow text-turquoise-soft">
                Связаться с организатором
              </p>
              <div className="mt-5 space-y-3">
                <a
                  href={CONTACTS.phonePrimaryHref}
                  className="flex items-center justify-between border border-graphite-foreground/25 px-4 py-3 text-sm font-medium hover:border-turquoise-soft hover:text-turquoise-soft"
                >
                  <span>{CONTACTS.phonePrimary}</span>
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={CONTACTS.phoneSecondaryHref}
                  className="flex items-center justify-between border border-graphite-foreground/25 px-4 py-3 text-sm font-medium hover:border-turquoise-soft hover:text-turquoise-soft"
                >
                  <span>{CONTACTS.phoneSecondary}</span>
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={CONTACTS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-turquoise px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
                >
                  <span>ВКонтакте · Андрей Иванюта</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <Link
                to="/booking"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-sand/70 bg-sand px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-sand/85"
              >
                <span>Обсудить путешествие</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/booking"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-sand uppercase hover:text-graphite-foreground"
              >
                <span>Как проходит запись</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <StructuredData />
      <SiteFooter lang="ru" />
    </div>
  );
}
