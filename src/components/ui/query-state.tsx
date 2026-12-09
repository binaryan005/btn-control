import { Button } from "@/components/ui/button";
import { LABELS, MESSAGES } from "@/shared";
import { AlertCircle, LoaderCircle } from "lucide-react";
import { useState } from "react";

export function LoadingState() {
  return <div role="status" className="flex items-center gap-3 rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground"><LoaderCircle aria-hidden className="size-5 animate-spin text-primary" />{LABELS.common.loading}</div>;
}

export function ErrorState({ message = MESSAGES.errors.generic, onRetry }: { message?: string; onRetry?: () => Promise<unknown> | void }) {
  const [retrying, setRetrying] = useState(false);
  async function retry() {
    if (!onRetry || retrying) return;
    setRetrying(true);
    try { await onRetry(); } catch { /* The query remains in its error state for another retry. */ } finally { setRetrying(false); }
  }
  return <div role="alert" className="flex flex-col gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3 text-sm text-destructive"><AlertCircle aria-hidden className="size-5 shrink-0" />{message}</div>{onRetry ? <Button type="button" size="sm" variant="outline" loading={retrying} onClick={() => void retry()}>{LABELS.common.retry}</Button> : null}</div>;
}
