import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Waves, ShieldCheck } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/reki")({
  head: () => ({
    meta: [
      { title: "Сплавы по рекам Южного Урала — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Сплавы по Белой и другим рекам Южного Урала. Водную часть организует команда партнёра, специализирующаяся на водном туризме. Подбор участка и формата поездки.",
      },
      { property: "og:title", content: "Реки Южного Урала — сплавы и водные путешествия" },
      { property: "og:description", content: "Белая, Инзер, Зилим и другие реки. Обсудим участок, сезон, продолжительность и формат путешествия." },
      { property: "og:url", content: `${SITE_URL}/reki` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/reki` }],
  }),
  component: RiversPage,
});

function RiversPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Реки" }]} />
        <section className="relative overflow-hidden border-b border-border bg-graphite text-graphite-foreground">
          <div className="absolute inset-0">
            <Picture name="rafting" alt="Сплав по реке Белой среди скал Южного Урала" sizes="100vw" className="h-full w-full object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/70 to-graphite-deep/25" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
            <p className="editorial-eyebrow text-sand">Реки · водные путешествия</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.04] font-semibold sm:text-6xl">
              Увидеть Южный Урал <span className="italic text-turquoise-soft">с воды</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Сплавы выходного дня и многодневные водные маршруты. Помогаем выбрать подходящий участок и собрать поездку, а водную часть проводит команда партнёра, специализирующаяся на водном туризме.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/booking" className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Обсудить сплав <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/marshruty" className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10">Горы и комбинированные маршруты</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-graphite-foreground/25 pt-4 text-xs text-graphite-foreground/75">
              <span>Основной сезон — май–август</span><span>От одного дня до нескольких</span><span>Белорецк — точка организации поездки</span>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-turquoise">Белая · Башкортостан</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Главная водная история — река Белая</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Один из известных участков летней программы проходит от Арского камня до Азапкиной поляны. Продолжительность, уровень воды, состав группы и логистику уточняем перед поездкой вместе с водной командой.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                В зависимости от запроса можно обсудить однодневный формат, сплав выходного дня или более продолжительное путешествие. Конкретное предложение появляется после согласования с партнёром.
              </p>
            </div>
            <aside className="border border-border bg-stone-warm p-6 sm:p-8 lg:col-span-5">
              <Waves className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Как распределены роли</p>
              <h3 className="mt-2 text-xl font-semibold">Организация поездки и водная часть</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                Мы помогаем согласовать формат путешествия, даты, состав группы, трансфер и размещение. Сплав и работу на воде обеспечивает команда партнёра — специалистов по водному туризму.
              </p>
              <p className="mt-3 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                Не заявляем собственный флот или водную инфраструктуру: доступность маршрута и условия подтверждаются для каждой поездки отдельно.
              </p>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Другие реки и форматы</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Водное путешествие можно собрать под вашу группу</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Инзер, Зилим, Ай и Агидель можно рассмотреть как варианты для обсуждения с партнёрами. Маршрут, сезон, продолжительность, условия и стоимость не считаются подтверждёнными до согласования конкретной программы.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                { title: "Сплав выходного дня", text: "Короткое летнее путешествие по согласованному участку реки. Подходит тем, кто хочет познакомиться с водным туризмом." },
                { title: "Многодневный маршрут", text: "Более продолжительный формат с ночёвкой и логистикой, которые подбираются под реку и состав группы." },
                { title: "Маршрут № 59", text: "Исторический водный маршрут по Белой — возможность обсудить путешествие по его следам с партнёрами." },
              ].map((item) => (
                <article key={item.title} className="border border-border bg-card p-6">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Горы + реки</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Два способа увидеть один край</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Комбинированные путешествия соединяют пеший маршрут и водный этап. Их программа согласуется отдельно с учётом погоды, партнёрской команды и подготовки участников.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <article className="border border-border bg-card p-6">
                <p className="editorial-eyebrow text-turquoise">2 дня</p>
                <h3 className="mt-2 text-2xl font-semibold">Два лица Урала</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Горный день и водный этап — сочетание двух форматов в одном путешествии.</p>
                <Link to="/marshruty/$slug" params={{ slug: "dva-lica-urala" }} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Посмотреть программу <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              </article>
              <article className="border border-border bg-card p-6">
                <p className="editorial-eyebrow text-turquoise">3 дня</p>
                <h3 className="mt-2 text-2xl font-semibold">Горы + река</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ялангас и сплав по Инзеру — комбинированная программа, условия которой уточняются с организаторами водной части.</p>
                <Link to="/marshruty/$slug" params={{ slug: "gory-i-reka" }} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Посмотреть программу <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-graphite py-14 text-graphite-foreground sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <ShieldCheck className="h-6 w-6 text-turquoise-soft" />
              <p className="editorial-eyebrow mt-4 text-sand">Следующий шаг</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Подберём формат и уточним условия</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite-foreground/80">Расскажите о составе группы и желаемых датах. Сначала проверим возможность программы у партнёра, затем согласуем детали поездки.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href={CONTACTS.phonePrimaryHref} className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium hover:bg-graphite-foreground/10">{CONTACTS.phonePrimary}</a>
              <Link to="/booking" className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Как согласовать поездку <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
