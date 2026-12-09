"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LayoutDashboard, Settings2 } from "lucide-react";
import { LABELS, ROUTES } from "@/shared";
import type { ReactNode } from "react";

const items = [
  { href: ROUTES.dashboard, label: LABELS.navigation.dashboard, Icon: LayoutDashboard },
  { href: ROUTES.employees.list, label: LABELS.navigation.employees, Icon: Building2 },
  { href: ROUTES.settings, label: LABELS.navigation.settings, Icon: Settings2 },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="sticky top-0 z-20 border-b border-border bg-background">
        <a href={"#" + ROUTES.anchors.mainContent} className="sr-only z-50 rounded-md bg-background p-3 text-sm font-medium text-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:ring-2 focus:ring-ring">{LABELS.common.skipToContent}</a>
        <div className="mx-auto flex h-16 max-w-[var(--content-max)] items-center gap-3 px-4 sm:px-6">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Building2 aria-hidden className="size-5" /></div>
          <span className="font-semibold tracking-tight">{LABELS.brand}</span>
          <span className="ml-auto hidden text-sm text-muted-foreground sm:block">{items.find(({ href }) => pathname === href || pathname.startsWith(href + "/"))?.label ?? LABELS.navigation.dashboard}</span>
        </div>
      </header>
      <div className="mx-auto grid max-w-[var(--content-max)] md:grid-cols-[var(--sidebar-width)_minmax(0,1fr)]">
        <aside className="border-b border-border bg-background p-3 md:min-h-[calc(100vh-4rem)] md:border-b-0 md:border-r md:p-4">
          <nav aria-label={LABELS.common.sidebar} className="flex gap-2 overflow-x-auto md:flex-col">
            {items.map(({ href, label, Icon }) => {
              const active = href === ROUTES.dashboard ? pathname === href : pathname.startsWith(href);
              return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-10 shrink-0 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <Icon aria-hidden className="size-4" />{label}
              </Link>;
            })}
          </nav>
        </aside>
        <main id={ROUTES.anchors.mainContent} aria-label={LABELS.common.main} className="min-w-0 px-4 py-6 sm:px-6 md:px-8 md:py-8">
          <div className="mx-auto max-w-5xl space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
