import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/data/site-data";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Политика конфиденциальности — Хрустальный горизонт" },
      {
        name: "description",
        content: "Политика конфиденциальности информационного сайта «Хрустальный горизонт».",
      },
      {
        property: "og:title",
        content: "Политика конфиденциальности — Хрустальный горизонт",
      },
      {
        property: "og:description",
        content: "На сайте нет отправки заявок на сервер: посетитель может составить текст обращения в браузере и самостоятельно скопировать его или связаться с организатором."
      },
      { property: "og:url", content: `${SITE_URL}/privacy` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/assets/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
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
        <p className="editorial-eyebrow mt-6 text-turquoise">Документы</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
          Политика конфиденциальности
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Редакция от 4 декабря 2026 года
        </p>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-foreground/90">
          <p className="text-muted-foreground">
            Настоящая страница описывает работу демонстрационного информационного сайта
            «Хрустальный Горизонт». Текущая тестовая версия размещена на GitHub Pages.
          </p>
          <section>
            <h2 className="text-2xl font-semibold">1. Обращения и заявки</h2>
            <p className="mt-2 text-muted-foreground">
              На сайте нет веб-форм с отправкой данных на сервер, регистрации
              пользователей, личных кабинетов или онлайн-оплаты. В конструкторе обращения
              можно указать маршрут, дату, размер группы, имя и комментарий: эти сведения
              используются только для формирования текста на текущей странице и автоматически
              не передаются владельцу сайта.
            </p>
            <p className="mt-2 text-muted-foreground">
              Посетитель сам решает, копировать ли сформированный текст, звонить ли по
              указанному номеру или переходить во ВКонтакте. При копировании текст
              помещается в буфер обмена устройства по команде пользователя. После перехода
              на внешнюю площадку обработка сообщений регулируется правилами этой площадки.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">2. Технические данные</h2>
            <p className="mt-2 text-muted-foreground">
              При посещении сайта инфраструктура хостинга (включая GitHub Pages) может
              автоматически обрабатывать технические сведения (IP-адрес, сведения о
              браузере, время запроса) в соответствии со своими правилами. Владелец сайта
              не получает через сайт доступ к таким данным в виде пользовательской базы.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">3. Сторонние ресурсы</h2>
            <p className="mt-2 text-muted-foreground">
              На сайте размещена ссылка на страницу организатора во ВКонтакте. Шрифты
              загружаются из локальных файлов сайта; сайт не использует встроенные
              внешние формы отправки заявок.
              При переходе по внешним ссылкам дальнейшая обработка данных регулируется
              правилами соответствующих площадок.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">4. Обращения к организатору</h2>
            <p className="mt-2 text-muted-foreground">
              Если посетитель самостоятельно связывается с организатором по телефону или в
              мессенджерах, дальнейшее взаимодействие происходит вне сайта.
            </p>
          </section>
          <p className="border-l-2 border-sand bg-sand-soft p-4 text-xs text-foreground/85">
            Важно: это описание демонстрационной версии, а не окончательная политика
            оператора персональных данных. До коммерческого запуска необходимо указать
            реквизиты оператора, проверить фактическую инфраструктуру и все потоки данных,
            определить правовые основания обработки и утвердить документ для production-сайта.
          </p>
        </div>
      </main>
      <SiteFooter lang="ru" />
    </div>
  );
}
