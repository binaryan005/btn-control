import type { HTMLAttributes, ReactNode } from "react";

export function Card({ children, className = "", ...props }: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  return <section className={`rounded-xl border border-border bg-card text-card-foreground shadow-sm ${className}`} {...props}>{children}</section>;
}
