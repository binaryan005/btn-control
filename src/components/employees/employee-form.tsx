"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { FormActions } from "@/components/forms/form-actions";
import { FieldError, FieldLabel, SelectInput, TextInput } from "@/components/ui/field";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { LABELS, MESSAGES, QUERY_KEYS, ROUTES, EMPLOYEE_STATUS_OPTIONS } from "@/shared";
import { employeeService } from "@/shared/api";
import type { Employee } from "@/shared/api";
import { employeeSchema, type EmployeeInput } from "@/shared/validation/employee";

export function EmployeeForm({ employee, mode }: { employee?: Employee; mode: "create" | "edit" }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [saveError, setSaveError] = useState(false);
  const departmentsQuery = useQuery({ queryKey: QUERY_KEYS.departments, queryFn: () => employeeService.departments() });
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EmployeeInput>({
    resolver: zodResolver(employeeSchema),
    defaultValues: employee ? { firstName: employee.firstName, lastName: employee.lastName, email: employee.email, departmentId: employee.departmentId, status: employee.status } : { firstName: "", lastName: "", email: "", departmentId: "", status: EMPLOYEE_STATUS_OPTIONS[0].value },
  });

  async function onSubmit(values: EmployeeInput) {
    setSaveError(false);
    try {
      const saved = mode === "create" ? await employeeService.create(values) : await employeeService.update(employee!.id, values);
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.employees });
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboard });
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.employee(saved.id) });
      router.push(ROUTES.employees.detail(saved.id));
    } catch {
      setSaveError(true);
    }
  }

  if (departmentsQuery.isPending) return <LoadingState />;
  if (departmentsQuery.isError) return <ErrorState message={MESSAGES.errors.departments} onRetry={() => departmentsQuery.refetch()} />;
  if (departmentsQuery.data.length === 0) return <ErrorState message={MESSAGES.empty.departments} />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><FieldLabel htmlFor="firstName" required>{LABELS.employeeForm.firstName}</FieldLabel><TextInput id="firstName" autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? "firstName-error" : undefined} {...register("firstName")} /><FieldError id="firstName-error">{errors.firstName?.message}</FieldError></div>
        <div><FieldLabel htmlFor="lastName" required>{LABELS.employeeForm.lastName}</FieldLabel><TextInput id="lastName" autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? "lastName-error" : undefined} {...register("lastName")} /><FieldError id="lastName-error">{errors.lastName?.message}</FieldError></div>
        <div className="sm:col-span-2"><FieldLabel htmlFor="email" required>{LABELS.employeeForm.email}</FieldLabel><TextInput id="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} /><FieldError id="email-error">{errors.email?.message}</FieldError></div>
        <div><FieldLabel htmlFor="departmentId" required>{LABELS.employeeForm.department}</FieldLabel><SelectInput id="departmentId" aria-invalid={Boolean(errors.departmentId)} aria-describedby={errors.departmentId ? "departmentId-error" : undefined} {...register("departmentId")}><option value="">{LABELS.employeeForm.chooseDepartment}</option>{departmentsQuery.data.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}</SelectInput><FieldError id="departmentId-error">{errors.departmentId?.message}</FieldError></div>
        <div><FieldLabel htmlFor="status" required>{LABELS.employeeForm.status}</FieldLabel><SelectInput id="status" {...register("status")}>{EMPLOYEE_STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</SelectInput></div>
      </div>
      {saveError ? <ErrorState message={MESSAGES.errors.generic} /> : null}
      <FormActions submitLabel={mode === "create" ? LABELS.employeeForm.save : LABELS.employeeForm.update} loading={isSubmitting} />
    </form>
  );
}
