import { BadgeCheck, MapPin } from "lucide-react";
import { TRUST_FACTS } from "@/data/site-data";

/**
 * Блок доверия: проверяемые факты вместо эпитетов.
 * Основание — docs/company-brief.md, разделы 2 и 6.
 */
export function TrustSection() {
  return (
    <section id="trust" className="trust-story border-b border-border bg-card py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="editorial-eyebrow text-turquoise">Почему мы</p>
            <h2 className="mt-2 text-4xl leading-tight font-semibold sm:text-5xl">
              Местная команда.{" "}
              <span className="italic text-turquoise">Личная ответственность.</span>
            </h2>
            <div className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
              <p>
                Мы работаем из Белорецка и знаем Южный Урал на практике: сезонность
                троп, особенности рельефа и подъезды к маршрутам. Перед каждым
                выездом сверяем состояние пути и прогноз. Если условия требуют,
                меняем план или переносим выход. Пешие маршруты ведёт лицензированный
                инструктор-проводник; сплавы организуем вместе с надёжными партнёрами — специалистами по водному туризму.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <ul className="trust-facts grid gap-px border border-border bg-border sm:grid-cols-2">
              {TRUST_FACTS.map((fact) => (
                <li key={fact.title} className="trust-fact bg-card p-6">
                  <BadgeCheck className="h-5 w-5 text-turquoise" />
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {fact.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {fact.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
