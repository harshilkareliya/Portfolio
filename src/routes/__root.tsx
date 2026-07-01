import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-8xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-2xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-foreground hover:bg-white/10"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "HK — AI Engineer Portfolio" },
      {
        name: "description",
        content:
          "HK — AI Engineer building production-grade ML, Deep Learning, and Generative AI applications with LLMs, RAG, and modern engineering practices.",
      },
      { name: "author", content: "Harshil Kareliya" },
      { name: "theme-color", content: "#0B1120" },
      { property: "og:title", content: "HK — AI Engineer Portfolio" },
      {
        property: "og:description",
        content:
          "Portfolio of HK, an AI Engineer specializing in LLMs, RAG, Computer Vision, and end-to-end AI systems.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "HK — AI Engineer" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "HK — AI Engineer Portfolio" },
      {
        name: "twitter:description",
        content: "AI Engineer building LLM-powered, production-grade applications.",
      },
      { name: "description", content: "A premium AI Engineer portfolio website showcasing technical skills, design quality, and professionalism." },
      { property: "og:description", content: "A premium AI Engineer portfolio website showcasing technical skills, design quality, and professionalism." },
      { name: "twitter:description", content: "A premium AI Engineer portfolio website showcasing technical skills, design quality, and professionalism." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/36fff208-14b4-4f0a-8bd3-91db95433def/id-preview-8be331c1--562a4218-e8af-46e8-99dc-7705acdefd88.lovable.app-1782826532191.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/36fff208-14b4-4f0a-8bd3-91db95433def/id-preview-8be331c1--562a4218-e8af-46e8-99dc-7705acdefd88.lovable.app-1782826532191.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Harshil Kareliya",
          alternateName: "HK",
          jobTitle: "AI Engineer",
          url: "/",
          sameAs: [
            "https://github.com/harshilkareliya",
            "https://www.linkedin.com/in/harshil-kareliya-b36a2b294/",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster position="bottom-right" theme="dark" />
    </QueryClientProvider>
  );
}
