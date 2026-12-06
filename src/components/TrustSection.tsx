import { BadgeCheck, MapPin } from "lucide-react";
import { TRUST_FACTS } from "@/data/site-data";

/**
 * Компактный блок доверия: проверяемые факты вместо рекламных обещаний.
 * Развёрнутая биография и описание ролей находятся на странице «О компании».
 */
export function TrustSection() {
  return (
    <section
      id="trust"
      className="trust-story border-y border-border bg-card py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-6 border-b border-border pb-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="editorial-eyebrow text-turquoise">Знакомы с этими местами</p>
            <h2 className="mt-2 text-3xl leading-tight font-semibold sm:text-4xl">
              В путешествии вы не одни.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <div className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
              <p>
                Мы работаем из Белорецка и хорошо знаем Южный Урал. Андрей лично
                ведёт пешие маршруты, заранее оценивает условия и помогает подобрать
                подходящий темп для группы.
                <br /><br />
                Если вы впервые собираетесь в горы — не переживайте, что чего-то не
                знаете. До поездки можно спокойно обсудить маршрут, нагрузку,
                экипировку и любые вопросы, которые вас волнуют.
                <br /><br />
                Сплавы по Белой проводит наша партнёрская команда, специализирующаяся
                на водном туризме.
              </p>
            </div>
          </div>
        </div>

        <ul className="trust-facts mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
          {TRUST_FACTS.map((fact) => (
            <li key={fact.title} className="trust-fact bg-card p-5">
              <BadgeCheck className="h-4 w-4 text-turquoise" />
              <h3 className="mt-3 text-base font-semibold leading-snug text-foreground">
                {fact.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {fact.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
