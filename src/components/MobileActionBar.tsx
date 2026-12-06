import { MessageCircle, Phone } from "lucide-react";
import { CONTACTS } from "@/data/site-data";

/**
 * Мобильная панель только для быстрой связи.
 * Обсуждение поездки остаётся в основном содержимом страницы.
 */
interface MobileActionBarProps {
  lang: "ru" | "en";
}

export function MobileActionBar({ lang }: MobileActionBarProps) {
  const isEn = lang === "en";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-stone-surface/95 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-7xl items-stretch gap-px px-2 py-2">
        <a
          href={CONTACTS.phonePrimaryHref}
          className="flex flex-1 items-center justify-center gap-2 border border-border bg-card px-3 py-3 text-sm font-semibold text-foreground"
        >
          <Phone className="h-4 w-4 text-turquoise" />
          <span>{isEn ? "Call" : "Позвонить"}</span>
        </a>
        <a
          href={CONTACTS.vkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 border border-border bg-card px-3 py-3 text-sm font-semibold text-foreground"
        >
          <MessageCircle className="h-4 w-4 text-turquoise" />
          <span>{isEn ? "Message" : "Написать"}</span>
        </a>
      </div>
    </div>
  );
}
