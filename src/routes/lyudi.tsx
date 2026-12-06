import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, HeartHandshake, Users, Sprout } from "lucide-react";
import { AUTHOR_ROUTES, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { PROGRAMS } from "@/data/programs";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/lyudi")({
  head: () => ({
    meta: [
      { title: "Семейные и командные программы — Хрустальный горизонт" },
      {
        name: "description",
        content:
          "Путешествия для семей, родителей и подростков, детские и подростковые походы, авторские программы командного взаимодействия и социальный туризм на Южном Урале.",
      },
      { property: "og:title", content: "Люди — семейные и командные программы" },
      { property: "og:description", content: "Совместные путешествия, детские программы и командное взаимодействие в природной среде Южного Урала." },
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
  const firstHillsProgram = AUTHOR_ROUTES.find((route) => route.slug === "pervye-gory")!;
  const trackerProgram = AUTHOR_ROUTES.find((route) => route.slug === "shkola-sledopyta")!;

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
              <a href="#family-programs" className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Семейные программы <ArrowUpRight className="h-4 w-4" /></a>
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
            <div className="grid gap-6 md:grid-cols-2">
              <article id="obshchiy-marshrut" className="scroll-mt-24 border border-border bg-card">
                <Picture name="gallery-1" alt="Долина реки Белой в Южном Урале" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/9] w-full object-cover" />
                <div className="p-6 sm:p-8">
                  <p className="editorial-eyebrow text-turquoise">Флагманская семейная программа</p>
                  <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{familyProgram.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{familyProgram.lead}</p>
                  <dl className="mt-5 grid gap-3 border-y border-border py-4 sm:grid-cols-2">
                    <div><dt className="text-xs uppercase text-muted-foreground">Продолжительность и формат</dt><dd className="mt-1 text-sm font-medium">{familyProgram.format}</dd></div>
                    <div><dt className="text-xs uppercase text-muted-foreground">Для кого</dt><dd className="mt-1 text-sm font-medium">{familyProgram.forWhom}</dd></div>
                  </dl>
                  <Link to={familyProgram.detailPath ?? "/booking"} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">О программе «{familyProgram.title}» <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
              <article className="border border-border bg-card">
                <Picture name="yandyk" alt="Мягкий травянистый склон хребта Маярдак" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/9] w-full object-cover" />
                <div className="p-6 sm:p-8">
                  <p className="editorial-eyebrow text-turquoise">Семейные путешествия</p>
                  <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">Первые горы и поездки выходного дня</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Яндык и другие подходящие маршруты, поездки в Солнечную Долину и программы с комфортным темпом. Нагрузка и возрастные условия согласуются до выезда.</p>
                  <Link to="/marshrut-yandyk" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Посмотреть Яндык <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="children-programs" className="scroll-mt-24 border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Sprout className="h-6 w-6 text-turquoise" />
            <p className="editorial-eyebrow mt-4 text-turquoise">Дети и подростки</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Учиться, исследовать, пробовать новое</h2>
            <div className="mb-6 max-w-3xl border-l-2 border-turquoise pl-5">
              <h3 className="text-lg font-semibold">Для родителей</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">До согласования детского выезда обсуждаем возраст и опыт участников, физическую готовность, маршрут и участие взрослых. Инструктор-проводник отвечает за организацию маршрута и безопасность; состав сопровождения определяется под конкретную группу.</p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="border border-border bg-card p-6">
                <h3 className="text-xl font-semibold">{firstHillsProgram.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{firstHillsProgram.pitch}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{firstHillsProgram.forWhom} · {firstHillsProgram.duration}</p>
                <Link to="/marshruty/$slug" params={{ slug: firstHillsProgram.slug }} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Описание маршрута <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              </article>
              <article className="border border-border bg-card p-6">
                <h3 className="text-xl font-semibold">{trackerProgram.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{trackerProgram.pitch}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{trackerProgram.forWhom} · {trackerProgram.duration}</p>
                <Link to="/marshruty/$slug" params={{ slug: trackerProgram.slug }} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Описание программы <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              </article>
            </div>
          </div>
        </section>

        <section id="team-programs" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Users className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Для организаций и рабочих групп · {teamProgram.format}</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Командные программы на природе</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{teamProgram.lead}</p>
              <Link to={teamProgram.detailPath ?? "/booking"} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Программы для команд <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
            <div className="border border-border bg-stone-warm p-6 lg:col-span-5">
              <h3 className="text-xl font-semibold">Индивидуальный сценарий для вашей команды</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Однодневный выезд, программа выходного дня или более продолжительное путешествие. Маршрут и организацию подбираем под цели, размер команды, сезон и возможности участников.</p>
              <Link to={teamProgram.detailPath ?? "/booking"} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise">Как устроена программа <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-6 max-w-3xl border-l-2 border-turquoise pl-5">
              <h3 className="text-lg font-semibold">Для организаций и партнёров</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Школы, фонды, администрации и компании могут обсудить образовательный выезд или социальную модель участия. Содержание, возраст участников, финансирование, транспорт и сопровождение согласуются с партнёром; требования к безопасности остаются обязательными.</p>
            </div>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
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
