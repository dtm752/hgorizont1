import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

type BreadcrumbPath =
  | "/"
  | "/gory"
  | "/reki"
  | "/lyudi"
  | "/kyrgyzstan"
  | "/guide"
  | "/marshruty"
  | "/napravleniya"
  | "/programmy"
  | "/podrostki"
  | "/komandnye-programmy";

export interface BreadcrumbItem {
  label: string;
  to?: BreadcrumbPath;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8 sm:pt-5">
      <nav aria-label="Навигационная цепочка">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-relaxed text-muted-foreground">
          <li>
            <Link to="/" className="transition-colors hover:text-primary">
              Главная
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-2">
              <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/60" aria-hidden="true" />
              {item.to ? (
                <Link to={item.to} activeOptions={{ exact: true }} className="transition-colors hover:text-primary">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-foreground/75">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
