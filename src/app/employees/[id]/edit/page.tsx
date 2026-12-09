"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/layout/page-header";
import { EmployeeForm } from "@/components/employees/employee-form";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { LABELS, MESSAGES, QUERY_KEYS } from "@/shared";
import { employeeService } from "@/shared/api";

export default function EditEmployeePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const employeeQuery = useQuery({ queryKey: QUERY_KEYS.employee(id), queryFn: () => employeeService.get(id) });
  if (employeeQuery.isPending) return <><PageHeader eyebrow={LABELS.employees.eyebrow} title={LABELS.employeeForm.editTitle} /><LoadingState /></>;
  if (employeeQuery.isError) return <><PageHeader eyebrow={LABELS.employees.eyebrow} title={LABELS.employeeForm.editTitle} /><ErrorState message={MESSAGES.errors.employee} onRetry={() => employeeQuery.refetch()} /></>;
  if (!employeeQuery.data) return <><PageHeader title={LABELS.employeeForm.editTitle} /><ErrorState message={MESSAGES.errors.notFound} onRetry={() => employeeQuery.refetch()} /></>;
  return <><PageHeader eyebrow={LABELS.employees.eyebrow} title={LABELS.employeeForm.editTitle} description={LABELS.employeeForm.description} /><EmployeeForm key={id} employee={employeeQuery.data} mode="edit" /></>;
}
