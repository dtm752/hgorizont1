import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

interface Program {
  slug: string;
  group: "corporate" | "family" | "special";
  eyebrow: string;
  title: string;
  lead: string;
  forWhom: string;
  format: string;
  price: string;
  points: string[];
  included: string;
  note: string;
  detailPath?: "/podrostki";
}

const PROGRAMS: Program[] = [
  {
    slug: "taganay",
    group: "special",
    eyebrow: "Спортивный туризм · школа альпинизма",
    title: "Таганай",
    lead: "Два дня, после которых горы становятся понятнее: снаряжение, движение по рельефу, лагерь и решения, от которых зависит группа.",
    forWhom: "Новичкам с опытом городских походов и тем, кто готовится к Киргизии",
    format: "2 дня · состав группы по сценарию программы",
    price: "от 18 900 ₽ / участник",
    points: [
      "Снаряжение: что действительно нужно, что можно арендовать, что опасно брать в горы",
      "Движение по рельефу: подъём по крутому склону, спуск по курумнику, страховка на простых участках",
      "Погода и тайминг: как читать прогноз и когда разворачиваться",
      "Лагерь: палатка на неровном месте, вода, еда, вечерний разбор дня",
    ],
    included: "Работа инструктора, учебный план, групповое снаряжение и аптечка.",
    note: "Дату, состав учебного снаряжения и учебный план подбираем под сезон, уровень подготовки и состав группы. При опасном прогнозе выход переносится.",
  },
  {
    slug: "solnechnaya-dolina",
    group: "family",
    eyebrow: "Семейные путешествия",
    title: "Солнечная Долина",
    lead: "Не каждая поездка должна проверять на прочность. Иногда нужно уехать туда, где небо шире, и провести день в неспешном движении по холмам.",
    forWhom: "Семьям с детьми и небольшим компаниям на выходные",
    format: "1–2 дня · состав группы по сценарию программы",
    price: "от 7 900 ₽ / участник",
    points: [
      "Прогулка по окрестностям и подъём на смотровые точки",
      "Озёра и виды на Тургояк — без гонки и без грязи по колено",
      "В двухдневном варианте — вечерний выход, ночёвка и утренняя прогулка",
      "Обед на выезде по договорённости",
    ],
    included: "Сопровождение и организация логистики на месте.",
    note: "В двухдневном варианте к прогулкам добавляются размещение и утренний выход. Уровень размещения и состав пакета выбираются при подборе поездки.",
  },
  {
    slug: "podrostki",
    detailPath: "/podrostki",
    group: "family",
    eyebrow: "Семейная программа · с психологом",
    title: "Общий маршрут: родители и подростки",
    lead: "Совместный день на Южном Урале, где прогулка по тропе помогает выйти из привычного сценария разговоров. Гид отвечает за маршрут и безопасность, психолог ведёт упражнения на диалог и внимательное слушание — без давления и обязательных откровений.",
    forWhom: "Родителям и подросткам, которые хотят провести день вместе и попробовать новый формат общения",
    format: "1 день · семейная группа",
    price: "от 9 900 ₽ / участник",
    points: [
      "Перед выходом: знакомство, обсуждение ожиданий, нагрузки и правил участия",
      "На маршруте: прогулка с остановками и простыми заданиями на взаимодействие",
      "С психологом: упражнения на диалог, слушание и поиск общих решений",
      "На привале: чай, перекус и время побыть вместе без спешки",
      "В завершение: добровольный общий круг — каждый делится только тем, чем готов",
    ],
    included: "Подготовка сценария, сопровождение инструктора-проводника, работа психолога, упражнения на взаимодействие, чай и лёгкий перекус.",
    note: "Демо-ориентир. Итоговая стоимость зависит от маршрута, трансфера и состава группы. Это семейная развивающая программа, а не психотерапия; участие подростка добровольное.",
  },
  {
    slug: "teambuilding",
    group: "corporate",
    eyebrow: "Корпоративные программы · тимбилдинг",
    title: "«Горизонт команды»",
    lead: "Командный выезд, в котором природный маршрут становится общей задачей: ориентирование, распределение ролей, совместные решения и работа с психологом. Программа помогает команде лучше понять свои способы взаимодействия и найти опоры для совместной работы.",
    forWhom: "Рабочим командам, небольшим компаниям и руководителям групп",
    format: "1–2 дня · состав группы по сценарию программы",
    price: "от 9 900 ₽ / участник",
    points: [
      "Подготовка до выезда: обсуждение целей, состава и ожиданий команды с организатором и психологом",
      "На маршруте: упражнения на доверие, договорённость, распределение ролей и совместные решения",
      "Работа с психологом: наблюдение за динамикой команды и практики, подобранные под задачи группы",
      "Завершение: совместный разбор опыта и договорённости, которые команда сможет перенести в работу",
    ],
    included: "Разработка сценария, организация маршрута, сопровождение инструктора, работа психолога, командные упражнения и итоговый разбор.",
    note: "Содержание психологической работы подбирается под запрос компании и фиксируется в программе до поездки.",
  },
  {
    slug: "social",
    group: "family",
    eyebrow: "Семейные и детские программы",
    title: "Походы для детей",
    lead: "Для ребёнка из Белорецка гора в тридцати километрах от дома может быть дальше, чем для туриста из Москвы. Мы возим детей туда, куда их обычно не возят.",
    forWhom: "Фондам, школам, администрациям и бизнесу, который хочет поддержать конкретный выезд",
    format: "1 день · состав группы согласуется с организаторами",
    price: "по партнёрской модели",
    points: [
      "Инструктор-проводник с лицензией; для детских выездов требования к сопровождению и составу группы определяются отдельно",
      "Маршрут, снаряжение, питание, инструктор и аптечка",
      "Партнёр собирает группу, мы отвечаем за горы",
    ],
    included: "Программа выезда, инструктор, групповое снаряжение.",
    note: "Программу можно организовать для школы, фонда или корпоративного партнёра. Состав сопровождения, содержание занятий и логистика подбираются под возраст участников и задачу выезда.",
  },
  {
    slug: "kyrgyzstan",
    group: "special",
    eyebrow: "Спортивный туризм · международные экспедиции",
    title: "Киргизия · 8–9 дней",
    lead: "Урал — это дом, но горизонт имеет свойство раздвигаться. Киргизия для нас — логичное продолжение: другие масштабы, другая высота, другая вода.",
    forWhom: "Опытным путешественникам, которым мало Урала",
    format: "8–9 дней · группа до 12 участников",
    price: "от 94 900 ₽ / участник · без перелёта",
    points: [
      "День 1 — прибытие в Бишкек, встреча группы и размещение",
      "День 2 — акклиматизационный выход в ущелье Ала-Арча, знакомство с горным ритмом",
      "День 3 — переезд к Иссык-Кулю и Караколу с остановками на южном берегу озера",
      "День 4 — треккинг в ущелье Джеты-Огуз, панорамы Тянь-Шаня и вечер в гостевом доме",
      "День 5 — основной горный переход по выбранной тропе с местным сопровождением",
      "День 6 — резервный день на погоду или дополнительный радиальный выход",
      "День 7 — возвращение к Иссык-Кулю, отдых и знакомство с регионом",
      "День 8 — переезд в Бишкек, свободное время и завершающий ужин",
      "День 9 — резерв на логистику и вылет домой",
    ],
    included: "Координация группы, местные трансферы по маршруту, сопровождение на горных этапах и размещение в гостевых домах. Конкретный состав пакета зависит от выбранного маршрута.",
    note: "Стоимость не включает международный перелёт и личную страховку. Питание, уровень размещения и точный маршрут фиксируются в программе конкретного заезда.",
  },
];

export const Route = createFileRoute("/programmy")({
  head: () => ({
    meta: [
      { title: "Программы — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Семейные путешествия, корпоративный тимбилдинг с психологом, детские и социальные программы, обучение туристским навыкам и экспедиции.",
      },
      { property: "og:title", content: "Программы — Хрустальный горизонт" },
      {
        property: "og:description",
        content:
          "Программы для команд и семей, спортивная подготовка и экспедиции по России и за её пределами.",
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
        <section className="catalog-hero border-b border-border bg-stone-warm py-16 sm:py-20">
          <div className="catalog-hero__inner mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Программы · команды · семьи</p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Программы, которые{" "}
              <span className="italic text-turquoise">объединяют</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Семейные путешествия, корпоративный тимбилдинг с психологом,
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
            description: "Командные выезды и тимбилдинг с участием психолога: общие задачи на маршруте помогают работать с доверием, коммуникацией и совместными решениями.",
            items: PROGRAMS.filter((program) => program.group === "corporate"),
          },
          {
            id: "family-programs",
            eyebrow: "Для семей",
            title: "Семейные путешествия",
            description: "Совместные поездки, походы для детей и подростков, новые впечатления и опыт, который объединяет семью.",
            items: PROGRAMS.filter((program) => program.group === "family"),
          },
          {
            id: "special-programs",
            eyebrow: "Навыки и экспедиции",
            title: "Учиться, исследовать, идти дальше",
            description: "Школа альпинизма, подготовка к сложным маршрутам и дальние горные путешествия.",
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
                          Демо-ориентир на участника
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
