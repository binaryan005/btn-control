"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Building2, Clock3, UserRound, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { LABELS, MESSAGES, QUERY_KEYS, ROUTES } from "@/shared";
import { employeeService } from "@/shared/api";

export default function DashboardPage() {
  const query = useQuery({ queryKey: QUERY_KEYS.dashboard, queryFn: () => employeeService.dashboard() });
  return <>
    <PageHeader eyebrow={LABELS.dashboard.eyebrow} title={LABELS.dashboard.title} description={LABELS.dashboard.overview} actions={<Button asChild leftIcon={<UserRound aria-hidden />}><Link href={ROUTES.employees.new}>{LABELS.dashboard.addEmployee}</Link></Button>} />
    {query.isPending ? <LoadingState /> : query.isError ? <ErrorState message={MESSAGES.errors.generic} onRetry={() => query.refetch()} /> : query.data.totalEmployees === 0 ? <Card className="p-6 text-sm text-muted-foreground">{MESSAGES.empty.dashboard}</Card> : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
        { label: LABELS.employees.rows, value: query.data.totalEmployees, Icon: UsersRound, tone: "bg-indigo-50 text-indigo-600" },
        { label: LABELS.dashboard.active, value: query.data.activeEmployees, Icon: UserRound, tone: "bg-emerald-50 text-emerald-700" },
        { label: LABELS.dashboard.departments, value: query.data.departmentCount, Icon: Building2, tone: "bg-sky-50 text-sky-700" },
        { label: LABELS.dashboard.pending, value: query.data.pendingEmployees, Icon: Clock3, tone: "bg-amber-50 text-amber-700" },
      ].map(({ label, value, Icon, tone }) => <Card key={label} className="p-5"><div className="flex items-center justify-between"><p className="text-sm font-medium text-muted-foreground">{label}</p><span className={`flex size-9 items-center justify-center rounded-lg ${tone}`}><Icon aria-hidden className="size-4" /></span></div><p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p></Card>)}
    </div>}
    <Card className="p-5 sm:p-6"><h2 className="font-semibold">{LABELS.dashboard.quickActions}</h2><div className="mt-4 flex flex-wrap gap-3"><Button asChild variant="outline" rightIcon={<ArrowRight aria-hidden />}><Link href={ROUTES.employees.list}>{LABELS.dashboard.browseEmployees}</Link></Button><Button asChild variant="outline" rightIcon={<ArrowRight aria-hidden />}><Link href={ROUTES.settings}>{LABELS.dashboard.manageSettings}</Link></Button></div></Card>
  </>;
}
