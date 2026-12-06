import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,\n  useRouterState,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { MobileActionBar } from "@/components/MobileActionBar";

function RootLayout() {\n  const pathname = useRouterState({ select: (state) => state.location.pathname });\n  const lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ru";\n\n  return (\n    <>\n      <Outlet />\n      <MobileActionBar lang={lang} />\n    </>\n  );\n}\n\nfunction NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Страница не найдена</h2>
        <Link to="/" className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-primary-foreground">На главную</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">Не удалось загрузить страницу</h1>
        <button className="mt-6 rounded-md bg-primary px-4 py-2 text-primary-foreground" onClick={() => { router.invalidate(); reset(); }}>Повторить</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootLayout,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
