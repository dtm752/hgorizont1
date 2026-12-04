import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/data/site-data";

export const Route = createFileRoute("/offer")({
  head: () => ({
    meta: [
      { title: "Правила участия — Хрустальный горизонт" },
      {
        name: "description",
        content: "Информационные правила согласования маршрута, стоимости и условий участия в путешествиях «Хрустальный горизонт».",
      },
      { property: "og:title", content: "Правила участия — Хрустальный горизонт" },
      {
        property: "og:description",
        content: "Как согласуются маршрут, состав услуг, стоимость, оплата и изменения поездки.",
      },
      { property: "og:url", content: `${SITE_URL}/offer` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/assets/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/offer` }],
  }),
  component: OfferPage,
});

function OfferPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="ru" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-8 sm:py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-turquoise uppercase hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>На главную</span>
        </Link>
        <p className="editorial-eyebrow mt-6 text-turquoise">Информация для участников</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
          Правила участия и согласования поездки
        </h1>

        <div className="mt-8 border-l-2 border-sand bg-sand-soft p-4 text-sm leading-relaxed text-foreground/90">
          Эта страница носит информационный характер и не является публичной офертой,
          договором или подтверждением бронирования. Демонстрационные цены на сайте
          не являются утверждённым прайсом.
        </div>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground">1. Согласование программы</h2>
            <p className="mt-2">
              До подтверждения участия организатор и участник согласуют дату, маршрут,
              продолжительность, место и время встречи, состав группы, требования к
              подготовке и перечень включённых услуг. Для сплавов отдельно согласуются
              партнёр-исполнитель водной части и условия его участия.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-foreground">2. Стоимость и оплата</h2>
            <p className="mt-2">
              Суммы, опубликованные в демонстрационной версии сайта, приведены для
              презентации продуктовой линейки и не являются предложением заключить
              договор по указанной цене. Итоговая стоимость, порядок и сроки оплаты
              сообщаются участнику до принятия решения об участии.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-foreground">3. Вместимость и сопровождение</h2>
            <p className="mt-2">
              Размер и конфигурация группы зависят от маршрута, транспорта, техники,
              условий местности и состава сопровождения. Для каждого выезда эти параметры
              согласуются отдельно; единый лимит на все продукты не устанавливается.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-foreground">4. Погода и изменения программы</h2>
            <p className="mt-2">
              Перед выходом организатор оценивает прогноз и состояние маршрута. Если
              условия становятся небезопасными, стороны согласуют перенос, изменение
              маршрута или отмену. Условия оплаты и возврата сообщаются до оплаты для
              конкретной программы.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-foreground">5. Подтверждение участия</h2>
            <p className="mt-2">
              Запрос через телефон или ВКонтакте сам по себе не означает, что место
              забронировано. Участие считается согласованным после отдельного подтверждения
              организатором программы и условий поездки.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
