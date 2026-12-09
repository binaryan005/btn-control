import type { Metadata } from "next";
import { Providers } from "./providers";
import { AppShell } from "@/components/layout/app-shell";
import { LABELS } from "@/shared";
import "./globals.css";

export const metadata: Metadata = { title: LABELS.app.title, description: LABELS.app.description };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Providers><AppShell>{children}</AppShell></Providers></body></html>;
}
