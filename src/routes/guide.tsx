import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, HeartHandshake, ShieldCheck } from "lucide-react";
import { ASSETS, CONTACTS, OG_IMAGE, TRUST_FACTS, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "О нас и инструкторе — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Андрей Иванюта — руководитель проекта и аттестованный инструктор-проводник. Сведения о действующей аттестации внесены в единый федеральный реестр. Около 30 лет в горах, 2-й разряд по альпинизму, опыт походов категории А6.",
      },
      { property: "og:title", content: "Андрей Иванюта — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Инструктор-проводник и руководитель проекта: придумывает маршруты, отвечает за безопасность и за то, чтобы после похода хотелось вернуться.",
      },
      { property: "og:url", content: `${SITE_URL}/guide` },
      { property: "og:type", content: "profile" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/guide` }],
  }),
  component: GuidePage,
});

const ROLES = [
  {
    icon: Compass,
    title: "Придумывает маршруты",
    text: "Не повторяет чужое: собирает программы по своим тропам — от Каменного лабиринта до подготовки к Киргизии.",
  },
  {
    icon: ShieldCheck,
    title: "Отвечает за безопасность",
    text: "Сведения о действующей аттестации инструктора-проводника внесены в единый федеральный реестр. Около 30 лет в горах, 2-й разряд по альпинизму, участие в походах категории А6 и восхождение на пик Ленина (7 134 м). Решение на склоне принимает он.",
  },
  {
    icon: HeartHandshake,
    title: "Ведёт людей",
    text: "От первого сообщения до возвращения в Белорецк с вами общается сам организатор, а не колл-центр и не подрядчик.",
  },
];

function GuideStructuredData() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Андрей Иванюта",
    jobTitle: "Инструктор-проводник, руководитель проекта",
    description:
      "Хрустальный горизонт — туристический проект из Белорецка. Пешие маршруты лично ведёт Андрей Иванюта — аттестованный инструктор-проводник со стажем около 30 лет в горах.",
    url: `${SITE_URL}/guide`,
    image: `${SITE_URL}/assets/img/webp/guide-andrey.webp`,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    knowsAbout: ["Пеший туризм", "Альпинизм", "Высотный альпинизм", "Сплав по рекам", "Южный Урал"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function GuidePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />

      <main className="flex-1">
        <Breadcrumbs items={[{ label: "О нас" }]} />
        <section className="guide-hero border-b border-border bg-stone-surface py-16 sm:py-20">
          <div className="catalog-hero__inner mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="guide-portrait-shell lg:col-span-5">
              <img
                src={ASSETS.guideAndrey}
                alt="Андрей Иванюта на горном маршруте Южного Урала"
                className="guide-portrait-frame aspect-[4/5] w-full border border-border object-cover object-top"
                loading="eager"
              />
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <p className="editorial-eyebrow text-turquoise">Гид и руководитель</p>
              <h1 className="mt-2 text-4xl leading-tight font-semibold sm:text-6xl">
                Андрей Иванюта
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                «Хрустальный горизонт» — туристический проект из Белорецка.
                Андрей Иванюта лично ведёт пешие маршруты и отвечает за их
                организацию. Водные программы проводятся вместе с партнёрами,
                специализирующимися на водном туризме.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Аттестованный инструктор-проводник. Сведения о действующей
                аттестации внесены в единый федеральный реестр. Работает как ИП.
                Около 30 лет в горах: 2-й разряд по альпинизму,
                участие в походах категории А6. Высотный опыт — восхождение на
                пик Ленина (7 134 м, Памир): та же техника страховки, только
                воздух в два раза тоньше. С вами общается лично — от подбора
                маршрута до последнего шага обратной дороги.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-turquoise"
                >
                  <span>Написать Андрею</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={CONTACTS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary"
                >
                  <span>Профиль ВКонтакте</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-px border border-border bg-border md:grid-cols-3">
              {ROLES.map((role) => (
                <article key={role.title} className="bg-card p-6 sm:p-8">
                  <role.icon className="h-5 w-5 text-turquoise" />
                  <h2 className="mt-4 text-2xl font-semibold">{role.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {role.text}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_FACTS.map((fact) => (
                <div key={fact.title} className="border border-border bg-stone-warm p-5">
                  <p className="text-sm font-semibold text-foreground">{fact.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              В программах, где предусмотрена работа психолога, специалист выступает отдельным
              ведущим со своей согласованной ролью. Его участие, квалификация и формат
              публикуются только после подтверждения; инструктор-проводник отвечает за
              маршрут, безопасность и темп группы.
            </p>
          </div>
        </section>
        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Подготовка и безопасность</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Решения принимаются по условиям маршрута и составу группы</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Безопасность — не отдельное обещание, а последовательность организационных решений до выхода и во время путешествия.
              </p>
            </div>
            <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Знакомство с участниками", "Обсуждаем опыт, подготовку, ожидания и особенности состава группы."],
                ["Проверка маршрута и погоды", "Оцениваем состояние тропы и прогноз перед выездом; учитываем изменения условий."],
                ["Логистика и оснащение", "Согласуем транспорт, снаряжение, время выхода, питание и организационные детали."],
                ["Темп и сопровождение", "Подбираем темп и состав сопровождения под конкретный маршрут и участников."],
                ["Инструктаж", "До старта проговариваем особенности пути, нагрузку, экипировку и правила группы."],
                ["Решения по ходу пути", "Если условия меняются, маршрут или план могут быть скорректированы по решению инструктора."],
              ].map(([title, description]) => (
                <article key={title} className="bg-card p-5 sm:p-6">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="ru" />
      <GuideStructuredData />
    </div>
  );
}
