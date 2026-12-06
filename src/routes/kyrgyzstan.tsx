import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Globe2, Mountain, Handshake } from "lucide-react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const Route = createFileRoute("/kyrgyzstan")({
  head: () => ({
    meta: [
      { title: "Путешествия в Киргизию — помощь в организации | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Помогаем в организации путешествий в Киргизию с партнёрами на месте. Ориентир партнёрского предложения — 8–9 дней; маршрут, даты и условия подтверждаются принимающей стороной.",
      },
      { property: "og:title", content: "Киргизия — путешествие с партнёрами" },
      { property: "og:description", content: "Знакомство с возможностями горных путешествий в Киргизии и помощь в организации поездки." },
      { property: "og:url", content: `${SITE_URL}/kyrgyzstan` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/kyrgyzstan` }],
  }),
  component: KyrgyzstanPage,
});

function KyrgyzstanPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Киргизия" }]} />
        <section className="relative overflow-hidden border-b border-border bg-graphite text-graphite-foreground">
          <div className="absolute inset-0">
            <div className="home-hero__facets absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/80 to-graphite-deep/45" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
            <p className="editorial-eyebrow text-sand">Международные путешествия · Центральная Азия</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.04] font-semibold sm:text-6xl">
              Киргизия. <span className="italic text-turquoise-soft">Новый масштаб гор</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Помогаем в организации путешествий в Киргизию с партнёрами на месте. Ориентир партнёрского предложения — 8–9 дней. Сам маршрут, даты, местное сопровождение и условия подтверждает принимающая сторона.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/booking" className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Обсудить поездку <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/gory" className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10">Горные маршруты Южного Урала</Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Globe2 className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Помощь в организации</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Не обещаем готовую экспедицию — помогаем собрать подходящую поездку</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Мы знакомим с предложениями партнёров, помогаем обсудить интересующий формат и координируем подготовку к поездке. Конкретный маршрут и состав услуг зависят от предложения принимающей стороны и фиксируются до принятия решения.</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Это отдельное международное направление: оно не смешивается с регулярными пешими маршрутами и сплавами по Южному Уралу.</p>
            </div>
            <aside className="border border-border bg-stone-warm p-6 sm:p-8 lg:col-span-5">
              <Handshake className="h-6 w-6 text-turquoise" />
              <h3 className="mt-3 text-xl font-semibold">Как распределяются роли</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">«Хрустальный горизонт» помогает сориентироваться в предложениях и связаться с организаторами. Маршрут на месте, локальное сопровождение и условия экспедиции подтверждаются непосредственно с партнёрами.</p>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <Mountain className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Что обсуждаем заранее</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Сначала — ожидания и условия, затем решение о поездке</h2>
            </div>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Маршрут и нагрузка", "Какие горные районы и формат переходов соответствуют подготовке участников."],
                ["Даты и сезон", "Возможные периоды поездки и доступность выбранной программы у партнёров."],
                ["Логистика", "Перелёт, местные переезды, размещение и другие организационные условия — по предложению партнёра."],
                ["Состав предложения", "Что включено, что оплачивается отдельно, какие требования предъявляются к участникам."],
              ].map(([title, description]) => (
                <article key={title} className="bg-card p-5 sm:p-6">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">На сайте не публикуются неподтверждённые даты, цены, перечни услуг, гарантии и фиксированный маршрут. Всё это зависит от конкретного предложения партнёров.</p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-8 border border-border bg-card p-6 sm:p-9 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <p className="editorial-eyebrow text-turquoise">Подготовка дома</p>
                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Можно начать с маршрутов Южного Урала</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Если вам хочется заранее познакомиться с горным рельефом и снаряжением, можно отдельно обсудить подготовительный выход на Южном Урале. Это добровольный формат, он не является обязательным условием поездки в Киргизию; содержание и продолжительность подбираются отдельно.</p>
                <Link to="/marshruty/$slug" params={{ slug: "kirgiziya-podgotovka" }} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Посмотреть подготовительный маршрут <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              </div>
              <div className="md:col-span-4">
                <Link to="/booking" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-turquoise">Обсудить возможности <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
