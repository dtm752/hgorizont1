import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, HeartHandshake, Users, Sprout } from "lucide-react";
import { OG_IMAGE, SITE_URL } from "@/data/site-data";
import { PROGRAMS } from "@/data/programs";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/lyudi")({
  head: () => ({
    meta: [
      { title: "Общий маршрут, семейные и корпоративные программы — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Флагман «Общий маршрут» для родителей и подростков, которым стало труднее разговаривать и договариваться; детские программы и корпоративные тимбилдинги на Южном Урале.",
      },
      { property: "og:title", content: "Общий маршрут, семьи и команды — Хрустальный горизонт" },
      { property: "og:description", content: "«Общий маршрут» для подростков и родителей, детские программы и корпоративные тимбилдинги в природной среде Южного Урала." },
      { property: "og:url", content: `${SITE_URL}/lyudi` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/lyudi` }],
  }),
  component: PeoplePage,
});

function PeoplePage() {
  const familyProgram = PROGRAMS.find((program) => program.slug === "podrostki")!;
  const teamProgram = PROGRAMS.find((program) => program.slug === "teambuilding")!;
  const childPrograms = PROGRAMS.filter((program) => program.group === "children");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Люди" }]} />
        <section className="relative overflow-hidden border-b border-border bg-graphite text-graphite-foreground">
          <div className="absolute inset-0">
            <Picture name="aigir-real" alt="Участники похода на скалах Южного Урала" sizes="100vw" className="h-full w-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/75 to-graphite-deep/35" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
            <p className="editorial-eyebrow text-sand">Люди · семьи · дети · команды</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.04] font-semibold sm:text-6xl">
              Путешествия, в которых <span className="italic text-turquoise-soft">важны люди</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Совместный опыт на природе — для родителей и подростков, детей, друзей и рабочих команд. Формат программы подбирается под возраст, состав группы и задачу поездки.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#obshchiy-marshrut" className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Общий маршрут <ArrowUpRight className="h-4 w-4" /></a>
              <a href="#team-programs" className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10">Командные программы</a>
            </div>
          </div>
        </section>

        <section id="family-programs" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-8 max-w-3xl">
              <HeartHandshake className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Семьи и близкие</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Время вместе — за пределами привычного расписания</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Не все семейные поездки должны быть испытанием на выносливость. Можно выбрать мягкий маршрут, образовательный выход или специально разработанную программу для родителя и подростка.</p>
            </div>
            <article id="obshchiy-marshrut" className="scroll-mt-24 grid overflow-hidden border border-turquoise bg-stone-warm lg:grid-cols-12">
              <div className="relative min-h-[260px] lg:col-span-5">
                <Picture
                  name="gallery-1"
                  alt="Горный ландшафт Южного Урала для совместного семейного путешествия"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 border border-white/40 bg-graphite/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-white uppercase">Флагман направления</span>
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <p className="editorial-eyebrow text-turquoise">Подростки и родители · совместный маршрут</p>
                <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">Общий маршрут. <span className="italic text-turquoise">Время услышать друг друга.</span></h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{familyProgram.lead}</p>
                <dl className="mt-5 grid gap-4 border-y border-border py-4 sm:grid-cols-2">
                  <div><dt className="text-xs uppercase text-muted-foreground">Форматы</dt><dd className="mt-1 text-sm font-medium">2 дня / 1 ночь или 3 дня / 2 ночи</dd></div>
                  <div><dt className="text-xs uppercase text-muted-foreground">Для кого</dt><dd className="mt-1 text-sm font-medium">Один подросток и взрослый из одной семьи</dd></div>
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">В планируемой модели психолог и инструктор совместно готовят сценарий: психологическую часть и задания — с одной стороны, маршрут и туристическую безопасность — с другой. Конкретный психолог и состав сопровождения будут подтверждены до открытия записи.</p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Участие подростка добровольное; программа не является психотерапией.</p>
                <Link to="/podrostki" className="mt-6 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-turquoise">
                  Открыть программу «Общий маршрут» <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <article className="border border-border bg-card md:col-span-1">
                <Picture name="yandyk" alt="Мягкий травянистый склон хребта Маярдак" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/9] w-full object-cover" />
                <div className="p-6 sm:p-8">
                  <p className="editorial-eyebrow text-turquoise">Семейные путешествия</p>
                  <h3 className="mt-2 text-2xl font-semibold">Первые горы и поездки выходного дня</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Яндык и другие подходящие маршруты, поездки в Солнечную Долину и программы с комфортным темпом. Нагрузка и возрастные условия согласуются до выезда.</p>
                  <Link to="/marshrut-yandyk" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Посмотреть Яндык <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
              <article className="border border-border bg-card p-6 sm:p-8">
                <p className="editorial-eyebrow text-turquoise">Как строится программа</p>
                <h3 className="mt-2 text-2xl font-semibold">Сначала знакомство, потом поездка</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">До выезда семья обсуждает ожидания, готовность, маршрут и нагрузку. Возможность и формат обратной связи после возвращения согласуются отдельно и подтверждаются до участия.</p>
                <Link to="/podrostki" hash="how-it-works" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Этапы программы <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              </article>
            </div>
          </div>
        </section>

        <section id="children-programs" className="scroll-mt-24 border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Sprout className="h-6 w-6 text-turquoise" />
            <p className="editorial-eyebrow mt-4 text-turquoise">Дети и подростки</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Учиться, исследовать, пробовать новое</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <article className="border border-border bg-card p-6">
                <h3 className="text-lg font-semibold">Для родителей</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Перед выездом обсуждаем возраст и походный опыт ребёнка, ожидаемую нагрузку и подходящий темп. Маршрут, сопровождение взрослых и состав группы определяются для конкретной программы. До подтверждения сообщаем, кто ведёт маршрут и отвечает за организацию выезда.</p>
              </article>
              <article className="border border-border bg-card p-6">
                <h3 className="text-lg font-semibold">Для организаций и партнёров</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Для школ, фондов, администраций и компаний возможны образовательные и социальные модели выезда. Содержание, финансирование, возраст участников и сопровождение согласуются отдельно. Роли и ответственность организатора и инструкторской команды фиксируются заранее; требования к безопасности не снижаются.</p>
              </article>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {childPrograms.map((program) => (
                <article key={program.slug} className="border border-border bg-card p-6">
                  <p className="editorial-eyebrow text-turquoise">{program.eyebrow}</p>
                  <h3 className="mt-2 text-xl font-semibold">{program.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{program.lead}</p>
                  <Link to="/programmy" hash={program.slug} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Подробнее о программе <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="team-programs" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Users className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Для организаций и рабочих групп · {teamProgram.format}</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Корпоративные тимбилдинги на природе Южного Урала</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{teamProgram.lead}</p>
              <Link to={teamProgram.detailPath ?? "/booking"} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Корпоративные программы <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
            <div className="border border-border bg-stone-warm p-6 lg:col-span-5">
              <h3 className="text-xl font-semibold">Индивидуальный сценарий для вашей команды</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Однодневный выезд, программа выходного дня или более продолжительное путешествие. Маршрут и организацию подбираем под цели, размер команды, сезон и возможности участников.</p>
              <Link to={teamProgram.detailPath ?? "/booking"} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Как устроена программа <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="editorial-eyebrow text-turquoise">Социальный туризм</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Партнёрские походы для детей</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">Программы для школ, фондов, администраций и компаний, которые готовы поддержать детский выезд. Содержание, возраст участников, финансирование и сопровождение согласуются с партнёром; безопасность не упрощается из-за социальной модели участия.</p>
            </div>
            <div className="lg:col-span-4">
              <Link to="/booking" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-turquoise">Обсудить партнёрство <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="bg-graphite py-14 text-graphite-foreground sm:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="editorial-eyebrow text-sand">Подберём формат</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Расскажите, с кем вы хотите отправиться в путь</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite-foreground/80">Обсудим возраст, состав группы, цель и подходящий сезон. До поездки согласуем формат и условия участия.</p>
            </div>
            <Link to="/booking" className="inline-flex shrink-0 items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Обсудить программу <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
