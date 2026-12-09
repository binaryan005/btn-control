"use client";

import { Button } from "@/components/ui/button";
import { LABELS } from "@/shared";
import Link from "next/link";
import { ROUTES } from "@/shared";

interface FormActionsProps { submitLabel: string; loading?: boolean; disabled?: boolean }

export function FormActions({ submitLabel, loading = false, disabled = false }: FormActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
      <Button asChild variant="outline" size="md" fullWidth className="sm:w-auto"><Link href={ROUTES.employees.list}>{LABELS.common.cancel}</Link></Button>
      <Button type="submit" size="md" fullWidth className="sm:w-auto" loading={loading} disabled={disabled}>{submitLabel}</Button>
    </div>
  );
}
