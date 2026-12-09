"use client";

import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { StatusBadge } from "@/components/ui/status-badge";
import { LABELS, MESSAGES, QUERY_KEYS, ROUTES } from "@/shared";
import { employeeService } from "@/shared/api";
import { useState } from "react";

export function EmployeeDetail({ id }: { id: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteError, setDeleteError] = useState(false);
  const employeeQuery = useQuery({ queryKey: QUERY_KEYS.employee(id), queryFn: () => employeeService.get(id) });
  const departmentsQuery = useQuery({ queryKey: QUERY_KEYS.departments, queryFn: () => employeeService.departments() });
  const deleteMutation = useMutation({
    mutationFn: () => employeeService.remove(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.employees });
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboard });
      router.push(ROUTES.employees.list);
    },
    onError: () => setDeleteError(true),
  });

  if (employeeQuery.isPending || departmentsQuery.isPending) return <><PageHeader eyebrow={LABELS.employees.eyebrow} title={LABELS.employees.details} /><LoadingState /></>;
  if (employeeQuery.isError || departmentsQuery.isError) return <><PageHeader eyebrow={LABELS.employees.eyebrow} title={LABELS.employees.details} /><ErrorState message={MESSAGES.errors.employee} onRetry={() => { void employeeQuery.refetch(); void departmentsQuery.refetch(); }} /></>;
  const employee = employeeQuery.data;
  if (!employee) return <><PageHeader title={LABELS.employees.details} /><ErrorState message={MESSAGES.errors.notFound} onRetry={() => employeeQuery.refetch()} /></>;
  const department = departmentsQuery.data.find((item) => item.id === employee.departmentId);
  const fullName = employee.firstName + " " + employee.lastName;

  return <>
    <PageHeader eyebrow={LABELS.employees.eyebrow} title={fullName} description={LABELS.employees.details} actions={<><Button asChild variant="outline" leftIcon={<ArrowLeft aria-hidden />}><Link href={ROUTES.employees.list}>{LABELS.employees.back}</Link></Button><Button asChild leftIcon={<Pencil aria-hidden />}><Link href={ROUTES.employees.edit(id)}>{LABELS.employees.edit}</Link></Button><Button type="button" variant="destructive" leftIcon={<Trash2 aria-hidden />} onClick={() => { setDeleteError(false); setConfirmOpen(true); }}>{LABELS.employees.delete}</Button></>} />
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="p-5 sm:p-6"><h2 className="font-semibold">{LABELS.employees.contact}</h2><dl className="mt-5 space-y-4"><div><dt className="text-sm text-muted-foreground">{LABELS.employees.name}</dt><dd className="mt-1 font-medium">{fullName}</dd></div><div><dt className="text-sm text-muted-foreground">{LABELS.employees.email}</dt><dd className="mt-1 break-all font-medium">{employee.email}</dd></div></dl></Card>
      <Card className="p-5 sm:p-6"><h2 className="font-semibold">{LABELS.employees.employment}</h2><dl className="mt-5 space-y-4"><div><dt className="text-sm text-muted-foreground">{LABELS.employees.department}</dt><dd className="mt-1 font-medium">{department?.name ?? LABELS.common.unavailable}</dd></div><div><dt className="text-sm text-muted-foreground">{LABELS.employees.status}</dt><dd className="mt-1"><StatusBadge status={employee.status} /></dd></div><div><dt className="text-sm text-muted-foreground">{LABELS.employees.created}</dt><dd className="mt-1 font-medium"><time dateTime={employee.createdAt}>{new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(new Date(employee.createdAt + "T00:00:00"))}</time></dd></div></dl></Card>
    </div>
    {deleteError ? <ErrorState message={MESSAGES.errors.delete} /> : null}
    <ConfirmationDialog open={confirmOpen} title={LABELS.common.confirmTitle} description={LABELS.common.dialogDescription} confirmLabel={LABELS.common.confirmDelete} loading={deleteMutation.isPending} onCancel={() => setConfirmOpen(false)} onConfirm={() => { if (!deleteMutation.isPending) deleteMutation.mutate(); }} />
  </>;
}
