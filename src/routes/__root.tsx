import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return <div className="flex min-h-screen items-center justify-center bg-background px-4"><div className="max-w-md text-center"><h1 className="text-7xl font-bold">404</h1><h2 className="mt-4 text-xl font-semibold">المشهد غير موجود</h2><p className="mt-2 text-sm text-muted-foreground">ربما تغير الرابط أو نُقل هذا المشهد.</p><Link to="/" search={{ slide: 1 }} className="mt-6 inline-flex rounded-md bg-primary px-5 py-3 text-primary-foreground">العودة إلى بداية العرض</Link></div></div>;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return <div className="flex min-h-screen items-center justify-center bg-background px-4"><div className="max-w-md text-center"><h1 className="text-xl font-semibold">تعذر تحميل المشهد</h1><p className="mt-2 text-sm text-muted-foreground">حدث خطأ غير متوقع. يمكنك إعادة المحاولة أو العودة إلى البداية.</p><div className="mt-6 flex justify-center gap-2"><button onClick={() => { void router.invalidate(); reset(); }} className="rounded-md bg-primary px-5 py-3 text-primary-foreground">إعادة المحاولة</button><Link to="/" search={{ slide: 1 }} className="rounded-md border px-5 py-3">العودة للبداية</Link></div></div></div>;
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "رحلة الكون" },
      { name: "description", content: "عرض علمي بصري تفاعلي عن نشأة الكون والنجوم والمجرات." },
      { name: "author", content: "رحلة الكون" },
      { property: "og:title", content: "رحلة الكون" },
      { property: "og:description", content: "تجربة عربية سينمائية لشرح علم الكون أمام الصف." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Kufi+Arabic:wght@400;500;600;700&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="ar" dir="rtl"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><Outlet /></QueryClientProvider>;
}
