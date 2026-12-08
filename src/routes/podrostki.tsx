import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";
import { StockPhoto } from "@/components/StockPhoto";
import { STOCK_PHOTOS } from "@/data/stock-photos";

export const Route = createFileRoute("/podrostki")({
  head: () => ({
    meta: [
      { title: "Общий маршрут — программа для подростков и родителей | Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Планируемая программа для подростков и родителей, которым стало труднее разговаривать и договариваться. Сценарий, психологическая часть, маршрут и условия участия будут подтверждены до объявления набора.",
      },
      { property: "og:title", content: "Общий маршрут. Время услышать друг друга." },
      {
        property: "og:description",
        content:
          "Планируемая семейная программа: совместное путешествие и командные задачи, психологическая часть и маршрут которых будут подготовлены и подтверждены до открытия набора.",
      },
      { property: "og:url", content: `${SITE_URL}/podrostki` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/podrostki` }],
  }),
  component: FamilyRoutePage,
});

const PRINCIPLES = [
  "Участие подростка добровольное. Одного согласия родителя недостаточно.",
  "Никого не заставляют рассказывать личное или обсуждать семейные конфликты перед группой.",
  "От психологического упражнения можно отказаться без объяснений и последствий.",
  "Участник может сообщить об усталости, тревоге или необходимости остановиться.",
  "Правила туристической безопасности обязательны для всех, независимо от роли и возраста.",
];

const DAYS = [
  {
    day: "01",
    title: "Знакомство и первые совместные действия",
    lead: "Спокойно освоиться, познакомиться с командой и почувствовать себя частью общей группы.",
    items: [
      "Встреча, знакомство с программой, размещение и проверка снаряжения.",
      "Общие правила: уважение, личные границы, право попросить о помощи и отказаться от упражнения.",
      "Небольшая совместная задача с распределением ролей — без соревнования родителей и подростков.",
      "Лёгкий прогулочный маршрут, чтобы привыкнуть к движению в группе и оценить темп.",
      "Вечернее обсуждение дня с психологом — только в комфортном для участников формате.",
    ],
  },
  {
    day: "02",
    title: "Общий маршрут и командное действие",
    lead: "Пройти подобранный под группу маршрут и попробовать решать задачи вместе.",
    items: [
      "Утренний сбор, оценка самочувствия, проверка экипировки и обсуждение плана.",
      "Основной маршрут с остановками и возможностью изменить план по погоде и состоянию группы.",
      "Безопасные командные задачи: распределение ролей, совместное планирование, просьба о помощи и смена ролей.",
      "Разговор с психологом после выхода на безопасное место: что помогало договариваться и что участники заметили друг в друге.",
      "Спокойное завершение дня и подведение промежуточных итогов.",
    ],
  },
  {
    day: "03",
    title: "Осмысление и возвращение домой",
    lead: "Собрать опыт поездки и договориться о небольших шагах, которые семья захочет попробовать в обычной жизни.",
    items: [
      "Короткая совместная задача и итоговый маршрут или прогулка — по состоянию группы.",
      "Индивидуальная рефлексия: что я заметил в себе и другом, что получилось вместе.",
      "Две-три реалистичные семейные договорённости — только добровольно и без навязанных решений.",
      "Общее завершение, обратная связь и возвращение.",
    ],
  },
];

function FamilyRoutePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Люди", to: "/lyudi" }, { label: "Общий маршрут" }]} />

        <section className="program-detail-hero relative overflow-hidden border-b border-border bg-graphite text-graphite-foreground">
          <div className="absolute inset-0">
            <Picture
              name="gallery-1"
              alt="Горный ландшафт Южного Урала — пространство для общего семейного путешествия"
              sizes="100vw"
              className="h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/75 to-graphite-deep/35" />
          </div>
          <div className="program-detail-hero__inner relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
            <p className="editorial-eyebrow text-sand">Флагман направления «Люди» · подростки и родители</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.03] font-semibold sm:text-6xl">
              Общий маршрут. <span className="italic text-turquoise-soft">Время услышать друг друга.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Планируемая программа для подростков и родителей на Южном Урале. В основе — совместное путешествие, командные задачи и психологическая методика, которую предстоит разработать вместе с конкретным специалистом и инструктором. Состав команды, маршрут и условия участия будут подтверждены до объявления набора.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CONTACTS.phonePrimaryHref}
                className="inline-flex min-h-12 items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
              >
                Обсудить формат <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex min-h-12 items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10"
              >
                Как проходит программа
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-graphite-foreground/25 pt-4 text-xs text-graphite-foreground/75">
              <span>2 дня / 1 ночь</span>
              <span>3 дня / 2 ночи · предлагаемый формат</span>
              <span>Белорецк и Южный Урал</span>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-stone-warm py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Статус программы</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold sm:text-4xl">Сначала знакомство и проверка готовности — потом поездка</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              «Общий маршрут» — планируемая программа для родителей и подростков. Здесь описана её модель, а не отчёт о проведённых выездах. Открытый набор и даты пока не объявлены: сначала нужно подтвердить участие психолога, состав команды, маршрут, сценарий и организационные условия. Первое обращение — это знакомство и обсуждение интереса, а не бронирование.
            </p>
            <nav aria-label="Кратко о программе" className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Для кого", "#for-whom"],
                ["Как устроена работа", "#how-it-works"],
                ["Как проходит поездка", "#program-schedule"],
                ["Кто будет рядом", "#team-details"],
                ["Форматы", "#formats"],
                ["Обсудить участие", "#participation"],
              ].map(([label, href], index) => (
                <a key={href} href={href} className="flex items-center gap-3 border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-turquoise hover:text-primary">
                  <span className="font-display text-xl text-sand">0{index + 1}</span>
                  {label}
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-turquoise" />
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section id="for-whom" className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <HeartHandshake className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Для кого</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                Когда стало трудно разговаривать
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Когда обычный разговор всё чаще заканчивается спором. Когда подросток закрывается и не хочет делиться тем, что происходит. Когда родитель старается помочь, но привычные способы общения больше не работают.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                В такие моменты бывает полезно выйти за пределы привычной обстановки и попробовать взаимодействовать по-другому — без спешки, взаимных оценок и необходимости немедленно найти решение.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                «Общий маршрут» — возможность провести время вместе, пройти через общие задачи, попробовать лучше слышать друг друга и получить опыт, который можно продолжить дома. Программа подходит и семьям, которые просто хотят укрепить контакт и провести время вместе не так, как обычно.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Здесь не ищут виноватого и не пытаются перевоспитать подростка. Участие строится на добровольности, уважении к границам и общей заинтересованности в путешествии.
              </p>
            </div>
            <aside className="border border-border bg-stone-warm p-6 sm:p-8 lg:col-span-5">
              <p className="editorial-eyebrow text-turquoise">Предлагаемая модель группы</p>
              <h3 className="mt-2 text-xl font-semibold">Небольшая группа семей</h3>
              <dl className="mt-4 space-y-4">
                <div className="border-b border-border pb-3">
                  <dt className="text-xs text-muted-foreground">Предварительный ориентир</dt>
                  <dd className="mt-1 text-base font-semibold">4–6 семей</dd>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Один подросток и один родитель или другой законный представитель от семьи.</p>
                </div>
                <div className="border-b border-border pb-3">
                  <dt className="text-xs text-muted-foreground">Предварительный возрастной диапазон</dt>
                  <dd className="mt-1 text-base font-semibold">13–17 лет</dd>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Возраст, размер и состав первой группы будут подтверждены после того, как определятся специалист, маршрут и требования безопасности.</p>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Принцип участия</dt>
                  <dd className="mt-1 text-base font-semibold">Добровольно для подростка и взрослого</dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">Это ориентиры для проектирования, а не опубликованные условия набора.</p>
            </aside>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="editorial-eyebrow text-turquoise">Как это может выглядеть</p>
                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Совместный путь — в простых моментах</h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                Стоковые фотографии для иллюстрации формата. Это не снимки участников «Хрустального горизонта» и не отчёты о проведённых программах.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <StockPhoto photo={STOCK_PHOTOS.familyConversation} />
              <StockPhoto photo={STOCK_PHOTOS.routePlanning} />
              <StockPhoto photo={STOCK_PHOTOS.forestHike} />
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Почему это устроено иначе</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Три части одной общей работы</h2>
            </div>
            <div className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
              <article className="bg-card p-6 sm:p-8">
                <Compass className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-xl font-semibold">Горы и практическое действие</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  В новой обстановке нужно взаимодействовать, распределять роли, принимать решения и помогать друг другу. Маршрут и нагрузка подбираются не ради испытания, а под возможности группы.
                </p>
              </article>
              <article className="bg-card p-6 sm:p-8">
                <HeartHandshake className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-xl font-semibold">Психология как часть методики</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Так задумана методика: после подтверждения конкретного специалиста психолог и инструктор совместно подготовят психологическую логику, задания и формат обсуждений. Инструктор проверит, чтобы практические задачи естественно встраивались в путешествие и не мешали безопасности. Это не отдельная лекция и не тренинг, случайно перенесённый в горы.
                </p>
              </article>
              <article className="bg-card p-6 sm:p-8">
                <Users className="h-5 w-5 text-turquoise" />
                <h3 className="mt-4 text-xl font-semibold">Возможность продолжить разговор</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  В проектируемой модели семья сможет сформулировать небольшие договорённости, которые захочет попробовать дома. Возможность и формат обратной связи после возвращения обсуждаются отдельно; такая услуга не включена автоматически и зависит от подтверждения специалиста и команды.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Путь семьи</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold sm:text-4xl">Как может быть устроен путь семьи</h2>
            <div id="stages" className="mt-8 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Знакомство", "Отдельно обсуждаем ожидания и вопросы родителя и подростка. Важно понять, подходит ли семье групповой формат и хочет ли подросток участвовать."],
                ["02", "Подготовка", "Согласуем маршрут, нагрузку, размещение, питание, транспорт, экипировку, правила и необходимые документы."],
                ["03", "Путешествие", "Возможный этап после подготовки методики: маршрут и добровольные задания, разработанные совместно подтверждённым психологом и инструктором. Этот сценарий пока не реализован и не является описанием проведённой программы."],
                ["04", "После возвращения", "Обратная связь после возвращения возможна, но её наличие и формат согласуются отдельно. Она не считается включённой услугой; предложение появится только после подтверждения конкретного психолога, его квалификации и готовности команды."],
              ].map(([number, title, text]) => (
                <article key={number} className="bg-card p-6">
                  <span className="font-display text-3xl text-sand">{number}</span>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="program-schedule" className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Сценарий поездки</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Что происходит на общем маршруте</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Ниже — основа программы. Точный маршрут, порядок блоков, продолжительность переходов и задания утверждаются для конкретного заезда после совместной подготовки психолога и инструктора.
              </p>
            </div>
            <div className="mt-8 space-y-4">
              {DAYS.map((day) => (
                <article key={day.day} className="grid gap-5 border border-border bg-card p-6 sm:grid-cols-12 sm:p-8">
                  <div className="sm:col-span-2">
                    <span className="font-display text-5xl text-sand">{day.day}</span>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">День</p>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-semibold sm:text-2xl">{day.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{day.lead}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {day.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-turquoise" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="formats" className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Два формата</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Можно начать с короткого пути или выбрать расширенный</h2>
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <article className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Формат знакомства</p>
                <h3 className="mt-2 text-2xl font-semibold">2 дня / 1 ночь</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Короткая программа для первого совместного опыта: знакомство, базовые командные задачи, один основной дневной маршрут и итоговое обсуждение. Содержание психологической работы адаптируется к продолжительности.
                </p>
                <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Подходит для знакомства с методикой. Состав группы, размещение и конкретный маршрут согласуются отдельно.
                </p>
              </article>
              <article className="border border-turquoise bg-stone-warm p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Основной расширенный формат</p>
                <h3 className="mt-2 text-2xl font-semibold">3 дня / 2 ночи</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Рекомендуемая модель флагмана: больше времени для знакомства, нескольких этапов совместного действия, спокойной рефлексии и семейных договорённостей. Не требуется искусственно увеличивать физическую нагрузку.
                </p>
                <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Этот формат рассматривается как основной вариант. Доступность, сценарий и окончательные условия будут подтверждены до открытия записи.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="team-details" className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Кто будет рядом</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold sm:text-4xl">Как соединятся психологическая и туристическая части</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">Это планируемое распределение ролей. До объявления набора нужно подтвердить участие конкретного психолога; его имя, образование, квалификация и опыт будут представлены только после согласования.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="border border-border bg-card p-6 sm:p-8">
                <HeartHandshake className="h-5 w-5 text-turquoise" />
                <h3 className="mt-3 text-xl font-semibold">Роль психолога</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  В планируемой модели психолог совместно с инструктором разрабатывает психологическую логику программы, готовит задания, проводит предварительное знакомство и ведёт обсуждения. Конкретный специалист и объём его участия должны быть подтверждены до открытия записи.
                </p>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <Compass className="h-5 w-5 text-turquoise" />
                <h3 className="mt-3 text-xl font-semibold">Роль инструктора-проводника</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Инструктор подбирает маршрут и нагрузку, готовит план движения, оценивает погоду и состояние пути, отвечает за инструктаж и туристическую безопасность. Психологические задания встраиваются в сценарий только после согласования с инструктором.
                </p>
              </article>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                ["Психолог-супервизор", "Необходимость независимой супервизии и участие второго психолога определяются после привлечения основного специалиста."],
                ["Дополнительный инструктор", "Число инструкторов определяется по маршруту, числу участников и плану безопасности; второй сопровождающий не считается подтверждённым автоматически."],
                ["Координатор", "Организационная связь с родителями, документы, транспорт, размещение, питание и координация контрольных точек."],
              ].map(([title, text]) => (
                <article key={title} className="border border-border bg-card p-5">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Имена, образование, квалификация и опыт конкретных специалистов публикуются только после подтверждения. Состав команды каждого выезда сообщается семье до оформления участия.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ShieldCheck className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Безопасность и забота</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Сначала возможности участников — потом маршрут</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                До каждого выезда инструктор должен подготовить паспорт конкретного маршрута и план безопасности: сложные участки, точки отдыха и схода, погодные ограничения, связь, варианты эвакуации и действия при ухудшении самочувствия. Маршрут можно изменить или отменить, если условия этого требуют.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                До подтверждения участия обсуждаются физическая готовность, возможные ограничения и нужные условия сопровождения. Медицинские и чувствительные психологические сведения не собираются через публичные сообщения.
              </p>
            </div>
            <aside className="border border-border bg-card p-6 sm:p-8 lg:col-span-5">
              <h3 className="text-xl font-semibold">Что важно для участия</h3>
              <ul className="mt-4 space-y-3">
                {PRINCIPLES.map((principle) => (
                  <li key={principle} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                Программа не является диагностикой, психотерапией или лечением. Она не гарантирует примирения, изменения поведения или решения семейных конфликтов.
              </p>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Что может остаться после</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold sm:text-4xl">Не обещание перемен, а опыт, к которому можно вернуться</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Общий опыт и воспоминания, созданные вместе.",
                "Попытка новых способов договариваться и просить о помощи.",
                "Более ясное понимание личных границ и потребностей.",
                "Небольшие семейные договорённости, выбранные самими участниками.",
              ].map((item) => (
                <div key={item} className="border border-border bg-card p-5 text-sm leading-relaxed text-foreground/85">{item}</div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Это возможные результаты совместного опыта, а не гарантированный эффект. Возможность дополнительной обратной связи после возвращения обсуждается отдельно и включается в предложение только после подтверждения специалиста и формата.
            </p>
          </div>
        </section>

        <section id="participation" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-turquoise">Как попасть на программу</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Сначала разговор — не автоматическое бронирование</h2>
              <ol className="mt-6 space-y-4">
                {[
                  "Родитель связывается с организатором и получает первичную информацию.",
                  "Семья знакомится с программой; отдельно выясняется желание подростка участвовать.",
                  "После подтверждения конкретного специалиста семья знакомится с психологом и обсуждает ожидания, добровольность участия подростка и соответствие группового формата ситуации.",
                  "Инструктор подбирает маршрут и оценивает нагрузку и организационные условия.",
                  "Семья получает состав команды, сценарий, маршрут, нагрузку, перечень услуг и условия — до оформления участия.",
                  "Участие оформляется только при согласии законного представителя и добровольном согласии подростка.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4 text-sm leading-relaxed">
                    <span className="font-display text-xl text-sand">0{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="border border-border bg-graphite p-6 text-graphite-foreground sm:p-8 lg:col-span-5">
              <p className="editorial-eyebrow text-sand">Обсудить участие</p>
              <h3 className="mt-2 text-2xl font-semibold">Расскажите, какой формат рассматриваете</h3>
              <p className="mt-3 text-sm leading-relaxed text-graphite-foreground/80">
                Для первого разговора достаточно имени родителя и удобного способа связи. Не отправляйте в открытые сообщения диагнозы, медицинские сведения или подробности семейных конфликтов.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a href={CONTACTS.phonePrimaryHref} className="inline-flex items-center justify-between border border-graphite-foreground/30 px-4 py-3 text-sm font-medium hover:border-turquoise-soft">
                  <span>{CONTACTS.phonePrimary}</span><ArrowUpRight className="h-4 w-4" />
                </a>
                <a href={CONTACTS.vkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-between bg-turquoise px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">
                  <span>Написать во ВКонтакте</span><ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-5 border-t border-graphite-foreground/20 pt-4 text-xs leading-relaxed text-graphite-foreground/65">
                Стоимость, даты, доступность специалистов, размещение и состав услуг сообщаются после уточнения запроса. На странице нет автоматического бронирования.
              </p>
            </aside>
          </div>
        </section>

        <section className="border-t border-border py-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
            <p className="text-sm text-muted-foreground">Другие программы направления «Люди»</p>
            <Link to="/lyudi" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-turquoise">
              Все программы <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
