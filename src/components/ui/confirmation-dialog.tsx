"use client";

import { Button } from "@/components/ui/button";
import { LABELS } from "@/shared";
import { AlertTriangle } from "lucide-react";

interface ConfirmationDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmationDialog({ open, title, description, confirmLabel, loading = false, onCancel, onConfirm }: ConfirmationDialogProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !loading) onCancel(); }}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="confirmation-title" aria-describedby="confirmation-description" onKeyDown={(event) => {
        if (event.key === "Escape" && !loading) { event.preventDefault(); onCancel(); return; }
        if (event.key === "Tab") {
          const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])");
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        }
      }} className="w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-xl">
        <div className="mb-4 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive"><AlertTriangle aria-hidden className="size-5" /></div>
        <h2 id="confirmation-title" className="text-lg font-semibold">{title}</h2>
        <p id="confirmation-description" className="mt-2 text-sm text-muted-foreground">{description}</p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" size="md" fullWidth className="sm:w-auto" disabled={loading} onClick={onCancel} autoFocus>{LABELS.common.cancel}</Button>
          <Button type="button" variant="destructive" size="md" fullWidth className="sm:w-auto" loading={loading} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </section>
    </div>
  );
}
