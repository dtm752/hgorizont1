import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Train, Car, BedDouble, CloudSun } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/inogorodnim")({
  head: () => ({
    meta: [
      { title: "Иногородним — как добраться и что учесть | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Планируете поездку на Южный Урал из другого города? Обсудим маршрут, сезон и организацию приезда; транспорт и размещение подтверждаются отдельно.",
      },
      { property: "og:title", content: "Иногородним — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Информация для приезжих групп: маршрут, сезон, транспорт и размещение согласуются до подтверждения поездки.",
      },
      { property: "og:url", content: `${SITE_URL}/inogorodnim` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/inogorodnim` }],
  }),
  component: VisitorsPage,
});

const STEPS = [
  {
    icon: Train,
    title: "Добраться до Белорецка",
    text: "Точка встречи и логистика согласуются после выбора маршрута и даты. Расписание поездов и автобусов, наличие билетов и время в пути проверяйте у перевозчиков: мы не публикуем неподтверждённые расписания и не обещаем трансфер от вокзала.",
  },
  {
    icon: BedDouble,
    title: "Где остановиться",
    text: "Если для маршрута нужна ночёвка, обсудим, где удобнее искать размещение. Наличие мест, цены, бронирование и оплату уточняйте напрямую у выбранного объекта; проживание не считается включённым в поездку без отдельного подтверждения.",
  },
  {
    icon: CloudSun,
    title: "Что учесть по сезону",
    text: "Однодневные пешие маршруты возможны круглый год при подходящих условиях. Основной сезон сплавов — май–август; водную часть проводит команда партнёра. Возможность выхода и список экипировки уточняются под дату, маршрут и прогноз.",
  },
  {
    icon: Car,
    title: "Если вы своей группой",
    text: "Для приезжей группы можно обсудить несколько маршрутов или сочетание горного и водного этапов. Продолжительность, транспорт, размещение и доступность водного партнёра подтверждаются отдельно; поездка на своей машине также учитывается при согласовании.",
  },
];

function VisitorsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Иногородним</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Вы не из Белорецка?{" "}
              <span className="italic text-turquoise">Это решаемо</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              К нам приезжают из Уфы, Магнитогорска, Челябинска и Екатеринбурга.
              Дорога не должна быть длиннее похода — поэтому логистику
              продумываем заранее, а не «на месте разберёмся».
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
              >
                <span>Обсудить поездку</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary"
              >
                <span>Спросить в VK</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
              {STEPS.map((step) => (
                <article key={step.title} className="bg-card p-6 sm:p-8">
                  <step.icon className="h-5 w-5 text-turquoise" />
                  <h2 className="mt-4 text-2xl font-semibold">{step.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="editorial-eyebrow text-turquoise">Как это выглядит</p>
                <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                  Как можно построить поездку
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Ниже — примеры логики путешествия, а не готовые пакеты с фиксированными датами и составом. Маршрут, продолжительность и логистика подбираются под запрос и подтверждаются до поездки.
                </p>
              </div>
              <div className="lg:col-span-7">
                <ol className="divide-y divide-border border-y border-border">
                  <li className="py-4">
                    <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                      Ориентир · 2 дня
                    </p>
                    <p className="mt-1 text-sm text-foreground/90">
                      Один пеший маршрут и дополнительное время на отдых или ещё один выход — если это подходит группе и подтверждена логистика.
                    </p>
                  </li>
                  <li className="py-4">
                    <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                      Ориентир · 3 дня
                    </p>
                    <p className="mt-1 text-sm text-foreground/90">
                      Горный и водный этапы в одной поездке. Сплав возможен после согласования даты и условий с водной командой-партнёром.
                    </p>
                  </li>
                  <li className="py-4">
                    <p className="text-xs font-semibold tracking-wider text-turquoise uppercase">
                      Ориентир · 7 дней
                    </p>
                    <p className="mt-1 text-sm text-foreground/90">
                      Несколько радиальных выходов из Белорецка или более продолжительный водный маршрут. Состав, размещение и трансферы подтверждаются отдельно.
                    </p>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-graphite py-16 text-graphite-foreground sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="editorial-eyebrow text-sand">Первый шаг</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
                Напишите, откуда вы едете
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-graphite-foreground/80">
                Укажите город отправления, состав группы и желаемую продолжительность.
                Проверим, какие маршруты и партнёрские услуги доступны, и отдельно
                согласуем транспорт, размещение и условия до подтверждения поездки.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Обсудить поездку</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
    </div>
  );
}
