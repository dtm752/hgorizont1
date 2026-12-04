import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/podrostki")({
  head: () => ({
    meta: [
      { title: "Родители и подростки — семейная программа на Южном Урале" },
      {
        name: "description",
        content:
          "Однодневная семейная программа на природе с инструктором-проводником и психологом: прогулка, упражнения на диалог и время вместе без спешки.",
      },
      {
        property: "og:title",
        content: "Общий маршрут: родители и подростки — Хрустальный горизонт",
      },
      {
        property: "og:description",
        content:
          "Семейный день на Южном Урале: маршрут с гидом, упражнения на диалог с психологом, чай и общий привал. Участие подростка добровольное.",
      },
      { property: "og:url", content: `${SITE_URL}/podrostki` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/podrostki` }],
  }),
  component: TeensPage,
});

const STEPS = [
  {
    label: "Перед выходом",
    text: "Знакомимся с семьёй, обсуждаем ожидания, физическую нагрузку и правила участия. Важно, чтобы подросток сам согласился поехать; упражнения можно пропустить.",
  },
  {
    label: "На тропе",
    text: "Идём в комфортном темпе с остановками. Психолог предлагает простые задания на диалог и внимательное слушание, а гид следит за маршрутом и состоянием группы.",
  },
  {
    label: "Общий привал",
    text: "Чай, перекус и свободное время. Здесь не нужно «решать отношения» — можно просто побыть вместе вне привычной обстановки.",
  },
  {
    label: "Завершение",
    text: "По желанию каждый делится тем, что запомнилось, и выбирает одну небольшую договорённость, которую хочется взять с собой домой.",
  },
];

function TeensPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <section className="program-detail-hero border-b border-border bg-graphite py-16 text-graphite-foreground sm:py-24">
          <div className="program-detail-hero__inner mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-sand">Семейная программа · один день</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.03] font-semibold sm:text-6xl">
              Родители и подростки:{" "}
              <span className="italic text-turquoise-soft">общий маршрут</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Иногда легче услышать друг друга, когда идёшь рядом, а не сидишь напротив.
              Это день на природе с инструктором-проводником и психологом: прогулка,
              остановки, упражнения на диалог и время без привычной спешки.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-turquoise/90"
              >
                <span>Обсудить семейную программу</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={CONTACTS.phonePrimaryHref}
                className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-6 py-3.5 text-sm font-medium text-graphite-foreground transition-colors hover:bg-graphite-foreground/10"
              >
                <span>Позвонить организатору</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 max-w-2xl text-xs leading-relaxed text-graphite-foreground/70">
              Демо-ориентир — от 9 900 ₽ / участник. Точная стоимость зависит от маршрута,
              трансфера и состава группы; её согласуют до подтверждения участия.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-turquoise">Как проходит день</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Четыре этапа одного путешествия</h2>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {STEPS.map((step, index) => (
                  <div key={step.label} className="grid gap-2 py-5 sm:grid-cols-12">
                    <p className="text-xs font-semibold tracking-widest text-turquoise uppercase sm:col-span-3">
                      0{index + 1} · {step.label}
                    </p>
                    <p className="text-sm leading-relaxed text-foreground/90 sm:col-span-9">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-12 text-3xl font-semibold sm:text-4xl">
                Кому подойдёт
              </h2>
              <ul className="mt-6 space-y-3">
                {[
                  "Семьям, которым хочется провести время вместе вне дома и привычных дел",
                  "Родителям и подросткам, которым важен спокойный разговор без давления",
                  "Тем, кто готов идти в комфортном темпе и участвовать в заданиях по собственному желанию",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-3xl font-semibold sm:text-4xl">
                Когда лучше выбрать другой формат
              </h2>
              <ul className="mt-6 space-y-3">
                {[
                  "Если в семье острый конфликт или кризис, требующий индивидуальной помощи специалиста",
                  "Если от похода ждут лечения, диагностики или замены психотерапии",
                  "Если подросток не хочет участвовать: поездка не должна становиться принуждением",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Кто ведёт</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  <span className="font-semibold">Инструктор-проводник</span> — Андрей
                  Иванюта. Лицензия есть, около 30 лет в горах. Он отвечает за выбор
                  маршрута, безопасность, темп и организацию пешей части.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  <span className="font-semibold">Психолог</span> ведёт упражнения на
                  диалог, слушание и взаимодействие. Его роль, содержание занятий и
                  правила конфиденциальности проговариваются с семьёй до выезда.
                </p>
                <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Это не терапевтическая группа. Никого не просят рассказывать личное
                  перед другими; участие в упражнениях и общем круге добровольное.
                </p>
              </div>

              <div className="mt-6 border border-border bg-stone-warm p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Формат и состав</p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Продолжительность</dt>
                    <dd className="mt-1 text-foreground/90">1 день</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Что входит</dt>
                    <dd className="mt-1 text-foreground/90">Маршрут и сопровождение гида, работа психолога, упражнения на взаимодействие, чай и лёгкий перекус.</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Стоимость</dt>
                    <dd className="mt-1 font-semibold text-foreground">от 9 900 ₽ / участник</dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Цена демонстрационная. Трансфер, питание и окончательный состав программы
                  фиксируются в предложении до подтверждения участия.
                </p>
                <Link
                  to="/booking"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                >
                  <span>Уточнить детали и дату</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <Link
                to="/programmy"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase hover:text-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Все программы</span>
              </Link>
            </aside>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
    </div>
  );
}
