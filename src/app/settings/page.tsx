"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Download } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { ErrorState } from "@/components/ui/query-state";
import { LABELS, MESSAGES, ROUTES } from "@/shared";
import { usePreferencesStore } from "@/shared/stores/preferences-store";

export default function SettingsPage() {
  const emailNotifications = usePreferencesStore((state) => state.emailNotifications);
  const setEmailNotifications = usePreferencesStore((state) => state.setEmailNotifications);
  const [notificationDraft, setNotificationDraft] = useState(emailNotifications);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showDestructiveDialog, setShowDestructiveDialog] = useState(false);
  const [error, setError] = useState(false);

  async function savePreferences(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true); setSaved(false); setError(false);
    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 500));
      setEmailNotifications(notificationDraft);
      setSaved(true);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  return <>
    <PageHeader eyebrow={LABELS.settings.eyebrow} title={LABELS.settings.title} description={LABELS.settings.description} />
    <form onSubmit={(event) => void savePreferences(event)} className="space-y-6">
      <Card className="p-5 sm:p-6"><h2 className="font-semibold">{LABELS.settings.profile}</h2><label className="mt-5 flex cursor-pointer items-start gap-3"><input type="checkbox" checked={notificationDraft} onChange={(event) => setNotificationDraft(event.target.checked)} className="mt-1 size-4 rounded border-input accent-primary focus-visible:ring-2 focus-visible:ring-ring" /><span><span className="block text-sm font-medium">{LABELS.settings.notifications}</span><span className="mt-1 block text-sm text-muted-foreground">{LABELS.settings.enableNotifications}</span></span></label></Card>
      <Card className="space-y-6 p-5 sm:p-6">
        <div><h2 className="font-semibold">{LABELS.settings.buttonShowcase}</h2><p className="mt-1 text-sm text-muted-foreground">{LABELS.settings.description}</p></div>
        <div className="space-y-3"><h3 className="text-sm font-medium">{LABELS.settings.buttonDefault}</h3><div className="flex flex-wrap items-center gap-3"><Button type="submit" loading={saving} leftIcon={<Check aria-hidden />}>{LABELS.settings.save}</Button><Button type="button" variant="secondary">{LABELS.settings.buttonSecondary}</Button><Button type="button" variant="outline">{LABELS.settings.buttonOutline}</Button><Button type="button" variant="ghost">{LABELS.settings.buttonGhost}</Button><Button type="button" variant="destructive" onClick={() => setShowDestructiveDialog(true)}>{LABELS.settings.buttonDestructive}</Button><Button asChild variant="link" rightIcon={<ArrowRight aria-hidden />}><Link href={ROUTES.employees.list}>{LABELS.settings.buttonLink}</Link></Button></div></div>
        <div className="space-y-3"><h3 className="text-sm font-medium">{LABELS.settings.small}</h3><div className="flex flex-wrap items-center gap-3"><Button type="button" size="sm" variant="outline">{LABELS.settings.small}</Button></div></div>
        <div className="space-y-3"><h3 className="text-sm font-medium">{LABELS.settings.medium}</h3><div className="flex flex-wrap items-center gap-3"><Button type="button" size="md" variant="outline">{LABELS.settings.medium}</Button><Button type="button" size="md" leftIcon={<Download aria-hidden />}>{LABELS.settings.leftIcon}</Button><Button type="button" size="md" variant="outline" rightIcon={<ArrowRight aria-hidden />}>{LABELS.settings.rightIcon}</Button><Button type="button" size="icon" variant="outline" aria-label={LABELS.settings.iconOnly} leftIcon={<Download aria-hidden />}/></div></div>
        <div className="space-y-3"><h3 className="text-sm font-medium">{LABELS.settings.large}</h3><div className="flex flex-wrap items-center gap-3"><Button type="button" size="lg" variant="outline">{LABELS.settings.large}</Button><Button type="button" size="lg" disabled>{LABELS.settings.disabled}</Button><Button type="button" size="lg" loading>{LABELS.settings.loading}</Button></div></div>
        {saved ? <p role="status" className="text-sm text-emerald-700">{MESSAGES.success.settingsSaved}</p> : null}
        {error ? <ErrorState message={MESSAGES.errors.generic} /> : null}
      </Card>
    </form>
    <ConfirmationDialog open={showDestructiveDialog} title={LABELS.settings.destructiveTitle} description={LABELS.settings.destructiveDescription} confirmLabel={LABELS.common.confirm} onCancel={() => setShowDestructiveDialog(false)} onConfirm={() => setShowDestructiveDialog(false)} />
  </>;
}
