import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Phone, ShieldCheck, Users } from "lucide-react";
import { CONTACTS, DAY_ROUTES, FAQ_RU, MULTIDAY_TRIPS_RU, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FaqSection } from "@/components/FaqSection";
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
          "Горы. Реки. Люди. Пешие маршруты по Южному Уралу, сплавы по Белой и многодневные путешествия из Белорецка.",
      },
      {
        property: "og:title",
        content: "Хрустальный Горизонт — Горы. Реки. Люди.",
      },
      {
        property: "og:description",
        content:
          "Авторские маршруты по горам и рекам Южного Урала из Белорецка.",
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
    <div lang="ru" className="home-page flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground"
      >
        Перейти к содержанию
      </a>

      <SiteHeader lang="ru" />

      <main id="main" className="flex-1">
        <section className="home-hero relative flex min-h-[620px] items-end overflow-hidden bg-graphite-deep text-graphite-foreground sm:min-h-[720px]">
          <Picture
            name="hero-ridge-light"
            alt="Путешественники на открытом горном хребте Южного Урала"
            className="absolute inset-0 h-full w-full object-cover"
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
          <div className="home-hero__scrim absolute inset-0" />
          <div className="home-hero__facets" aria-hidden="true" />

          <div className="home-hero__content relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
            <p className="home-hero__eyebrow">
              Горы. Реки. Люди.
            </p>
            <h1 className="home-hero__title mt-3 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-tight sm:text-7xl">
              Открывай Южный Урал.{" "}
              <span className="home-hero__title-accent italic text-sand">Открывай больше.</span>
            </h1>
            <p className="home-hero__lead mt-6 max-w-xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Ялангас, скалы Айгира и река Белая. Пешие маршруты и летние сплавы по Южному Уралу — с вниманием к людям, погоде и пути.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#directions"
                className="inline-flex items-center gap-3 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
              >
                <span>Выбрать направление</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contacts"
                className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-6 py-3.5 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10"
              >
                <span>Обсудить поездку</span>
              </a>
            </div>
            <div className="home-hero__facts mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-graphite-foreground/25 pt-4 text-xs text-graphite-foreground/80">
              <p>Белорецк — точка старта</p>
              <p>Пешие маршруты по Южному Уралу</p>
              <p>Летние сплавы по Белой</p>
            </div>
          </div>
        </section>

        <section id="directions" className="border-b border-border bg-stone-surface py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Горы. Реки. Люди.</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Три направления. Один горизонт.</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Выберите, каким будет ваше путешествие: пройти горный маршрут, увидеть Южный Урал с воды или отправиться в путь вместе с семьёй и командой.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <Link to="/gory" className="group mineral-route-card overflow-hidden border border-border bg-card">
                <div className="relative overflow-hidden">
                  <Picture name="hero-ridge-light" alt="Открытый хребет Южного Урала" sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 border border-white/30 bg-graphite/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white">01 · ГОРЫ</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">Открыть горы</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Ялангас, Айгир, Яндык, авторские и многодневные маршруты.</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">Горные маршруты <ArrowUpRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
              <Link to="/reki" className="group mineral-route-card overflow-hidden border border-border bg-card">
                <div className="relative overflow-hidden">
                  <Picture name="rafting" alt="Летний сплав по реке Белой среди уральских скал" sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 border border-white/30 bg-graphite/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white">02 · РЕКИ</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">Открыть реки</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Сплавы по Белой и водные путешествия, организованные вместе с партнёрами.</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">Сплавы и реки <ArrowUpRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
              <Link to="/lyudi" className="group mineral-route-card overflow-hidden border border-border bg-card">
                <div className="relative overflow-hidden">
                  <Picture name="aigir-real" alt="Участники совместного похода на скалах Айгира" sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 border border-white/30 bg-graphite/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white">03 · ЛЮДИ</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">Путешествовать вместе</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Семейные программы, детские походы и авторские сценарии для команд.</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">Программы для людей <ArrowUpRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <TrustSection />

        <section id="routes" className="mineral-routes bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="catalog-section-heading">
                <p className="editorial-eyebrow text-turquoise">Однодневные маршруты</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Ялангас, Айгир, Яндык
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Однодневные выходы из Белорецка. Даты и условия каждого маршрута согласуем с учётом погоды и группы.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {DAY_ROUTES.map((route, index) => (
                <article
                  key={route.slug}
                  className="mineral-route-card flex flex-col border border-border bg-card"
                >
                  <div className="mineral-route-card__media relative h-64 overflow-hidden bg-graphite">
                    <Picture
                      name={route.imageName}
                      alt={route.titleRu}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                    <span className="mineral-route-card__index absolute bottom-4 left-4 border border-white/25 bg-graphite/55 px-3 py-1.5 font-sans text-[10px] font-semibold tracking-[0.22em] text-white" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mineral-route-card__body flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="editorial-eyebrow text-turquoise">
                        {route.elevationRu}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold">{route.titleRu}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {route.summaryRu}
                      </p>
                    </div>
                    <a
                      href="#contacts"
                      className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                    >
                      <span>Узнать о ближайшем выезде</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="river" className="river-feature grid bg-graphite text-graphite-foreground lg:grid-cols-12">
          <div className="river-feature__media relative min-h-[300px] lg:col-span-6">
            <Picture
              name="rafting"
              alt="Летний сплав по реке Белой вдоль уральских скал"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="river-feature__copy flex flex-col justify-center px-4 sm:px-10 lg:col-span-6 lg:px-16">
            <p className="river-feature__kicker editorial-eyebrow text-sand">Река Белая · летний сезон</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
              Увидеть Урал <span className="italic text-turquoise-soft">с воды.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-graphite-foreground/85">
              Сплавы по Белой проводит команда нашего партнёра, специализирующаяся на водном туризме. Вместе обсудим участок, даты, состав группы и формат поездки.
            </p>
            <Link to="/reki" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-turquoise-soft uppercase hover:text-sand">
              Открыть направление «Реки» <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        <section id="multiday" className="mineral-expeditions border-b border-border bg-stone-warm py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Многодневные путешествия</p>
            <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
              Когда одного дня мало
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {MULTIDAY_TRIPS_RU.map((trip) => (
                <article
                  key={trip.title}
                  className="mineral-expedition-card flex flex-col justify-between border border-border bg-card p-6"
                >
                  <div>
                    <span className="inline-block border border-sand bg-sand-soft px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase">
                      {trip.duration}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold">{trip.title}</h3>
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

        <section id="people-programs" className="border-b border-border bg-card py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Особые программы</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Путешествия, которые создают общий опыт</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Два самостоятельных продукта для тех, кому важен не только маршрут, но и то, что происходит между людьми в пути.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <article className="grid overflow-hidden border border-border bg-stone-warm sm:grid-cols-5">
                <Picture name="gallery-1" alt="Долина реки Белой в Южном Урале" sizes="(min-width: 640px) 40vw, 100vw" className="h-full min-h-[220px] w-full object-cover sm:col-span-2" />
                <div className="p-6 sm:col-span-3 sm:p-7">
                  <p className="editorial-eyebrow text-turquoise">Семьи · родители и подростки</p>
                  <h3 className="mt-2 text-2xl font-semibold">Общий маршрут</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">2 дня / 1 ночь или 3 дня / 2 ночи. Совместное путешествие с психологом и инструктором-проводником, добровольным участием и предварительной подготовкой семьи.</p>
                  <Link to="/podrostki" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Открыть семейную программу <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
              <article className="grid overflow-hidden border border-border bg-stone-warm sm:grid-cols-5">
                <Picture name="guide-andrey" alt="Организатор путешествий на Южном Урале" sizes="(min-width: 640px) 40vw, 100vw" className="h-full min-h-[220px] w-full object-cover object-top sm:col-span-2" />
                <div className="p-6 sm:col-span-3 sm:p-7">
                  <p className="editorial-eyebrow text-turquoise">Для организаций и коллективов</p>
                  <h3 className="mt-2 text-2xl font-semibold">Командные программы</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Авторские сценарии совместной деятельности на природе: маршрут, распределение ролей, задачи на взаимодействие и работа ведущих под запрос команды.</p>
                  <Link to="/komandnye-programmy" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Открыть программы для команд <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="guide" className="border-b border-border bg-card py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Picture
                name="guide-andrey"
                alt="Андрей Иванюта на Южном Урале"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full border border-border object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <p className="editorial-eyebrow text-turquoise">Ваш проводник</p>
              <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                Андрей Иванюта — инструктор-проводник
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Андрей лично ведёт пешие маршруты и координирует выезды. Сплавы по Белой проводит команда партнёра. Транспорт, размещение и расписание согласуем заранее — вы общаетесь напрямую с организатором.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Аттестованный инструктор-проводник. Сведения о действующей аттестации внесены в единый федеральный реестр. Около 30 лет в горах; Андрей знает район на практике и подбирает маршрут и темп с учётом реальных условий.
              </p>
              <div id="approach" className="mt-8 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
                <div>
                  <Compass className="h-4 w-4 text-turquoise" />
                  <h3 className="mt-2 text-xl font-semibold">Проверка маршрутов</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Перед каждым выездом оцениваем состояние маршрута и прогноз погоды.
                  </p>
                </div>
                <div>
                  <Users className="h-4 w-4 text-turquoise" />
                  <h3 className="mt-2 text-xl font-semibold">Темп группы</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Подбираем темп так, чтобы никто не оставался без внимания.
                  </p>
                </div>
                <div>
                  <ShieldCheck className="h-4 w-4 text-turquoise" />
                  <h3 className="mt-2 text-xl font-semibold">Понятные условия</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Заранее обсуждаем список снаряжения, нагрузку и условия участия.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="kyrgyzstan" className="border-b border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="editorial-eyebrow text-turquoise">За пределами Южного Урала</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Киргизия — путешествие с партнёрами на месте</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">Помогаем познакомиться с возможностями поездки в горы Киргизии и обсудить организацию с местными партнёрами. Ориентир по продолжительности — 8–9 дней; маршрут и условия подтверждаются отдельно.</p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link to="/kyrgyzstan" className="inline-flex items-center gap-2 border border-primary px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">Узнать о направлении <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Фотографии Южного Урала</p>
            <h2 className="mt-2 mb-10 text-4xl font-semibold sm:text-5xl">
              Места и моменты
            </h2>
            <PhotoGallery lang="ru" />
          </div>
        </section>

        <FaqSection
          eyebrow="Вопросы и ответы"
          heading="Перед путешествием"
          note="Практическая информация о выездах, сезонах и погоде. Детали маршрута можно обсудить напрямую с организатором."
          items={FAQ_RU}
        />

        <section id="contacts" className="bg-graphite py-16 text-graphite-foreground sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-sand">Начнём с разговора</p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
                Спланируем путешествие по Южному Уралу
              </h2>
              <p className="mt-4 max-w-xl text-base text-graphite-foreground/80">
                Обсудим даты, маршрут, состав группы и трансфер — подберём подходящий формат поездки.
              </p>
            </div>
            <div className="space-y-3 lg:col-span-5">
              <a
                href={CONTACTS.phonePrimaryHref}
                className="flex items-center justify-between border border-graphite-foreground/25 px-4 py-3 text-sm font-medium hover:border-turquoise-soft"
              >
                <span>{CONTACTS.phonePrimary}</span>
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
          </div>
        </section>
      </main>

      <StructuredData />
      <SiteFooter lang="ru" />
    </div>
  );
}