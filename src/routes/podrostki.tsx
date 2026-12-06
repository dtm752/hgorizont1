import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, HeartHandshake, ShieldCheck } from "lucide-react";
import { CONTACTS, OG_IMAGE, SITE_URL } from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/podrostki")({
  head: () => ({
    meta: [
      { title: "Общий маршрут — семейное путешествие родителя и подростка | Хрустальный горизонт" },
      { name: "description", content: "Совместное путешествие родителя и подростка по Южному Уралу с участием психолога и инструктора-проводника. Форматы 2 дня / 1 ночь и 3 дня / 2 ночи, групповое или индивидуальное участие." },
      { property: "og:title", content: "Общий маршрут — родители и подростки" },
      { property: "og:description", content: "Путешествие для совместного опыта, общения и новых впечатлений — без принуждения и обещаний терапевтического результата." },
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
  "Участие подростка добровольное: без его согласия поездка не проводится.",
  "Никого не заставляют рассказывать личное или обсуждать семейные конфликты.",
  "От любого упражнения можно отказаться без объяснений.",
  "Общий разговор в конце программы — только по желанию каждого участника.",
  "До поездки психолог помогает оценить готовность семьи и понять, подходит ли такой формат.",
];

function FamilyRoutePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="flex-1">
        <Breadcrumbs items={[{ label: "Люди", to: "/lyudi" }, { label: "Общий маршрут" }]} />
        <section className="program-detail-hero relative overflow-hidden border-b border-border bg-graphite text-graphite-foreground">
          <div className="absolute inset-0">
            <Picture name="gallery-1" alt="Природный ландшафт Южного Урала — место для совместного путешествия" sizes="100vw" className="h-full w-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/75 to-graphite-deep/35" />
          </div>
          <div className="program-detail-hero__inner relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
            <p className="editorial-eyebrow text-sand">Семейная программа · родители и подростки</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.03] font-semibold sm:text-6xl">Общий маршрут. <span className="italic text-turquoise-soft">Время быть рядом.</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">Совместное путешествие, в котором дорога, общие задачи и новые впечатления создают возможность для более внимательного взаимодействия родителя и подростка. Это профессионально организованная программа совместного опыта, а не обещание психологического результата.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CONTACTS.phonePrimaryHref} className="inline-flex items-center gap-2 bg-turquoise px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90">Обсудить программу <ArrowUpRight className="h-4 w-4" /></a>
              <Link to="/lyudi" className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-5 py-3 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10">Все программы для людей и семей</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-graphite-foreground/25 pt-4 text-xs text-graphite-foreground/75">
              <span>2 дня / 1 ночь</span><span>3 дня / 2 ночи</span><span>Групповой и индивидуальный формат</span>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeartHandshake className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Для кого</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Для родителя и подростка, которые хотят пройти путь вместе</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Программа подойдёт тем, кому хочется провести время вне привычных ролей и повседневной спешки, попробовать совместные задачи и получить общий опыт в природной среде.</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Возраст подростка не определяется только цифрой: до согласования формата обсуждаются зрелость, готовность и интерес обоих участников. Участие подростка возможно только при его добровольном согласии.</p>
            </div>
            <aside className="border border-border bg-stone-warm p-6 sm:p-8 lg:col-span-5">
              <p className="editorial-eyebrow text-turquoise">Подготовка семьи</p>
              <h3 className="mt-2 text-xl font-semibold">Сначала знакомство и оценка готовности</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">До поездки проходит предварительная встреча с психологом. На ней обсуждаются ожидания, особенности участников, границы и соответствие программы ситуации семьи.</p>
              <p className="mt-3 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">Если участникам нужна профильная психологическая или медицинская помощь, туристическая программа не заменяет её и может не подойти.</p>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Как проходит путешествие</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Общий опыт складывается из нескольких частей</h2>
            <div className="mt-8 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
              {[
                ["Знакомство", "Психолог и инструктор помогают участникам разобраться в программе, правилах, нагрузке и ожиданиях."],
                ["Дорога и маршрут", "Дневные выходы на природу, остановки и общие задачи. Темп и маршрут выбираются под состав семьи."],
                ["Время вместе", "Комфортная база размещения и пространство для отдыха. Автономная палаточная ночёвка не является обязательным условием."],
                ["Продолжение", "Через 7–14 дней после программы предусмотрена онлайн-встреча с психологом, чтобы спокойно вернуться к опыту путешествия."],
              ].map(([title, text], index) => (
                <article key={title} className="bg-card p-6">
                  <span className="font-display text-3xl text-sand">0{index + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-turquoise">Два формата</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Продолжительность выбирается под участников</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <article className="border border-border bg-card p-6">
                  <p className="editorial-eyebrow text-turquoise">Короткое путешествие</p>
                  <h3 className="mt-2 text-2xl font-semibold">2 дня / 1 ночь</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Знакомство с программой, совместный дневной маршрут и время для отдыха и общения на базе размещения.</p>
                </article>
                <article className="border border-border bg-card p-6">
                  <p className="editorial-eyebrow text-turquoise">Расширенный формат</p>
                  <h3 className="mt-2 text-2xl font-semibold">3 дня / 2 ночи</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Больше времени для нескольких дневных выходов, совместных задач и спокойного ритма путешествия.</p>
                </article>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Оба формата можно согласовать для небольшой группы или индивидуально для одной семьи. Район Белорецка, размещение, маршруты и логистика подбираются при подготовке программы.</p>
            </div>
            <aside className="border border-border bg-stone-warm p-6 sm:p-8 lg:col-span-5">
              <ShieldCheck className="h-6 w-6 text-turquoise" />
              <p className="editorial-eyebrow mt-4 text-turquoise">Кто ведёт программу</p>
              <h3 className="mt-2 text-xl font-semibold">Психолог и инструктор-проводник — два равноправных ведущих</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85"><strong>Психолог</strong> — соавтор программы и ведущий психологической части: предварительная оценка готовности, упражнения, границы взаимодействия и постсопровождение.</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85"><strong>Инструктор-проводник</strong> отвечает за маршрут, погоду, транспорт, размещение, питание, снаряжение и организацию безопасности путешествия.</p>
              <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">Конкретный состав команды и содержание программы подтверждаются до согласования поездки.</p>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-stone-warm py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Добровольность и границы</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Без давления и обязательных откровений</h2>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {PRINCIPLES.map((principle) => (
                <div key={principle} className="flex items-start gap-3 border border-border bg-card p-4 text-sm leading-relaxed text-foreground/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" /><span>{principle}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">«Общий маршрут» — развивающая программа совместного опыта, не психотерапия, не диагностика и не способ лечения семейных конфликтов. Она не гарантирует примирения или изменения отношений.</p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-turquoise">Организация</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">База в районе Белорецка и дневные выходы на природу</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Базовая концепция пилота — комфортное размещение и маршруты на природе в течение дня. Мы не делаем обязательными автономный поход и ночёвку в палатках. Транспорт, питание, размещение и точная программа согласуются под выбранный формат.</p>
            </div>
            <aside className="border border-border bg-card p-6 lg:col-span-5">
              <p className="editorial-eyebrow text-turquoise">Следующий шаг</p>
              <h3 className="mt-2 text-xl font-semibold">Обсудить, подойдёт ли программа вашей семье</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Сначала расскажите о составе семьи и ожиданиях. Далее можно согласовать предварительную встречу с психологом и обсудить подходящий формат.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={CONTACTS.phonePrimaryHref} className="inline-flex items-center border border-border px-4 py-2.5 text-sm font-medium">{CONTACTS.phonePrimary}</a>
                <a href={CONTACTS.vkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-turquoise">Написать в VK <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
