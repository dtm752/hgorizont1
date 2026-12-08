import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Users, ShieldCheck, MessageSquareText } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";
import { StockPhoto } from "@/components/StockPhoto";
import { STOCK_PHOTOS } from "@/data/stock-photos";

export const Route = createFileRoute("/komandnye-programmy")({
  head: () => ({
    meta: [
      { title: "Корпоративные тимбилдинги на природе Южного Урала — Хрустальный горизонт" },
      { name: "description", content: "Корпоративные тимбилдинги в Белорецке и окрестностях: активные командные мероприятия, походы и многодневные выезды. Разработка сценария и участие психолога по запросу." },
      { property: "og:title", content: "Корпоративные тимбилдинги на Южном Урале" },
      { property: "og:description", content: "Организуем командные выезды на природе: от активного дня до многодневного путешествия." },
      { property: "og:url", content: `${SITE_URL}/komandnye-programmy` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/komandnye-programmy` }],
  }),
  component: TeamProgramsPage,
});

function TeamProgramsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Люди", to: "/lyudi" }, { label: "Командные программы" }]} />
        <section className="relative overflow-hidden border-b border-border bg-graphite text-graphite-foreground">
          <div className="absolute inset-0">
            <Picture name="gallery-1" alt="Долина Белой — природная среда для командного путешествия" sizes="100vw" className="h-full w-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/75 to-graphite-deep/35" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
            <p className="editorial-eyebrow text-sand">Люди · для организаций и команд</p>
            <h1 className="mt-3 max-w-5xl text-4xl leading-[1.04] font-semibold sm:text-6xl">Корпоративные тимбилдинги <span className="italic text-turquoise-soft">на природе Южного Урала</span></h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">Организуем корпоративные выезды в Белорецке и окрестностях: от активных командных мероприятий и походов до многодневных путешествий. Разработаем программу под вашу компанию. По желанию подключим психолога — от подготовки сценария до участия в проведении. Организацией займёмся мы.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CONTACTS.phonePrimaryHref} className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Обсудить тимбилдинг <ArrowUpRight className="h-4 w-4" /></a>
              <a href="#formats" className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10">Форматы программ</a>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="editorial-eyebrow text-turquoise">Команда в действии</p>
                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">От совместной задачи до общего маршрута</h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                Стоковые фотографии показывают возможные форматы, а не документируют уже проведённые мероприятия «Хрустального горизонта».
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <StockPhoto photo={STOCK_PHOTOS.teamActivity} />
              <StockPhoto photo={STOCK_PHOTOS.routePlanning} />
              <StockPhoto photo={STOCK_PHOTOS.forestHike} />
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Для кого</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Когда команде полезно сменить привычную среду</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Сценарий подбирается не по шаблону «всем выйти на природу», а под контекст организации и запрос её участников.</p>
            </div>
            <div className="grid gap-px border border-border bg-border md:grid-cols-3">
              {[
                ["Новые команды", "Знакомство, распределение ролей и формирование общих способов взаимодействия."],
                ["Сложившиеся коллективы", "Совместные задачи и возможность взглянуть на привычные рабочие процессы со стороны."],
                ["Руководители и проектные группы", "Принятие решений, координация и ответственность в условиях меняющейся задачи."],
              ].map(([title, text]) => (
                <article key={title} className="bg-card p-6 sm:p-8">
                  <Users className="h-5 w-5 text-turquoise" />
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Compass className="h-6 w-6 text-turquoise" />
            <p className="editorial-eyebrow mt-4 text-turquoise">Как устроена программа</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Маршрут становится частью общей задачи</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["До выезда", "Обсуждаем цели, особенности команды, желаемую нагрузку и организационные ограничения."],
                ["На маршруте", "Участники проходят путь вместе, распределяют роли и решают задачи, встроенные в сценарий."],
                ["Работа ведущих", "Инструктор отвечает за маршрут и безопасность. Когда психологическое сопровождение включено в согласованную программу, психолог выступает её соавтором и ведущим психологической части: помогает сформулировать задачу и разрабатывает упражнения. Роль специалиста и содержание работы фиксируются до выезда."],
                ["Завершение", "Подводим итоги совместного опыта и фиксируем наблюдения или договорённости, которые сама команда считает полезными."],
              ].map(([title, text], index) => (
                <article key={title} className="border border-border bg-card p-6">
                  <span className="font-display text-3xl text-sand">0{index + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="formats" className="scroll-mt-24 border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Два сценария</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Выбираем глубину работы под задачу команды</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Оба формата строятся вокруг совместного путешествия. Разница — в роли психолога и глубине проработки сценария.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <article className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Базовый формат</p>
                <h3 className="mt-2 text-2xl font-semibold">Активный тимбилдинг с инструктором</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Однодневный выезд или поход с совместными заданиями, распределением ролей и общим подведением итогов. Инструктор-проводник отвечает за организацию путешествия, темп группы и безопасность. Психолог не обязателен.
                </p>
                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/85">
                  <li>Знакомство и адаптация участников</li>
                  <li>Совместная работа над задачами</li>
                  <li>Взаимодействие и координация</li>
                  <li>Выезд для руководителей или всей команды</li>
                </ul>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Расширенный формат</p>
                <h3 className="mt-2 text-2xl font-semibold">Тимбилдинг с психологом</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Когда психологическое сопровождение включено в программу, специалист участвует в разработке сценария и ведёт психологическую часть. Задачи, упражнения и границы работы согласуются с заказчиком заранее.
                </p>
                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/85">
                  <li>Работа с запросом и контекстом коллектива</li>
                  <li>Сценарий с участием психолога как соавтора</li>
                  <li>Отдельный блок на взаимодействие и коммуникацию</li>
                  <li>Согласование роли специалиста до выезда</li>
                </ul>
              </article>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Возможные задачи — не гарантированные результаты. Программа не обещает автоматического сплочения коллектива или решения рабочих конфликтов.
            </p>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-3xl">
              <p className="editorial-eyebrow text-turquoise">Что можно включить</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Организация выезда — в одной связке</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Состав предложения зависит от задачи, количества участников, сезона и продолжительности. До подтверждения выезда согласуем, какие элементы берём на себя и какие услуги предоставляют отдельные исполнители.</p>
            </div>
            <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Сценарий", "Обсуждение задачи компании и разработка программы под участников."],
                ["Маршрут или площадка", "Подбор места и уровня активности с учётом сезона и возможностей группы."],
                ["Командные активности", "Совместные задания, распределение ролей, ориентирование и общие задачи."],
                ["Инструктор", "Сопровождение маршрута, инструктаж и организация туристической безопасности."],
                ["Психолог по запросу", "Подготовка сценария, упражнения и ведение психологической части в согласованном объёме."],
                ["Транспорт", "Подбор и согласование трансфера под место и состав выезда."],
                ["Питание", "Организация питания в рамках согласованного формата."],
                ["Размещение", "Подбор проживания для программ выходного дня и многодневных путешествий."],
              ].map(([title, text]) => (
                <article key={title} className="bg-card p-5 sm:p-6">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-turquoise">Форматы</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">От активного дня до многодневного путешествия</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["Активный тимбилдинг", "Подвижные активности и общие задачи на природе — без экстремальных испытаний."],
                  ["Командные задания", "Совместные действия, распределение ролей, ориентирование и принятие решений."],
                  ["Корпоративные походы", "Маршруты по окрестностям Белорецка с подходящим темпом и сопровождением."],
                  ["Однодневные выезды", "Активная программа на один день с возвращением в тот же день."],
                  ["Программы выходного дня", "Несколько этапов путешествия, время для отдыха и общего обсуждения."],
                  ["Многодневные путешествия", "Маршрут, ночёвки, размещение и логистика, собранные под команду."],
                  ["Индивидуальный сценарий", "Разработка программы под задачи компании, сезон, состав и возможности участников."],
                ].map(([title, text]) => (
                  <article key={title} className="border border-border bg-card p-4">
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="border border-border bg-card p-6 sm:p-8 lg:col-span-5">
              <MessageSquareText className="h-6 w-6 text-turquoise" />
              <h3 className="mt-3 text-xl font-semibold">Что уточним до предложения</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li>Цель выезда и ожидания заказчика.</li>
                <li>Количество участников и особенности состава команды.</li>
                <li>Желаемые даты и продолжительность.</li>
                <li>Регион, нагрузка и уровень активности.</li>
                <li>Транспорт, размещение, питание и дополнительные условия.</li>
                <li>Какая задача и глубина психологической работы должны быть заложены в программу.</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ShieldCheck className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Организация и ответственность</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Содержание программы согласуется до выезда</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Инструктор-проводник отвечает за маршрут, оценку условий, темп группы и организацию безопасности. Транспорт, размещение, питание и состав сопровождения подбираются отдельно под согласованный сценарий.</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Психологическая работа не обещает гарантированного изменения отношений или эффективности коллектива. Участие, содержание упражнений и границы обсуждения определяются заранее.</p>
            </div>
            <div className="border border-border bg-card p-6 lg:col-span-5">
              <p className="font-semibold">Аттестованный инструктор-проводник</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Сведения о действующей аттестации внесены в единый федеральный реестр.</p>
              <Link to="/guide" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Об инструкторе и компании <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
        </section>

        <section className="bg-graphite py-14 text-graphite-foreground sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-sand">Запрос для организации</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Расскажите, что важно вашей команде</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite-foreground/80">Обсудим задачу, предложим подходящий формат и согласуем условия. На сайте нет автоматического бронирования: все детали подтверждаются напрямую с организатором.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href={CONTACTS.phonePrimaryHref} className="inline-flex items-center border border-graphite-foreground/40 px-5 py-3 text-sm font-medium hover:bg-graphite-foreground/10">{CONTACTS.phonePrimary}</a>
              <a href={CONTACTS.vkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Написать в VK <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
