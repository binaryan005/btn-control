"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { flexRender, getCoreRowModel, useReactTable, type ColumnDef, type PaginationState, type SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { FieldLabel, SelectInput, TextInput } from "@/components/ui/field";
import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { StatusBadge } from "@/components/ui/status-badge";
import { EMPLOYEE_STATUS_OPTIONS, LABELS, MESSAGES, PAGE_SIZES, QUERY_KEYS, ROUTES } from "@/shared";
import { employeeService, type Employee, type EmployeeListParams } from "@/shared/api";

const initialPagination: PaginationState = { pageIndex: 0, pageSize: PAGE_SIZES[0] };

export function EmployeeTable() {
  const queryClient = useQueryClient();
  const [pagination, setPagination] = useState(initialPagination);
  const [sorting, setSorting] = useState<SortingState>([{ id: "name", desc: false }]);
  const [search, setSearch] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [status, setStatus] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const [deleteError, setDeleteError] = useState(false);
  const departmentsQuery = useQuery({ queryKey: QUERY_KEYS.departments, queryFn: () => employeeService.departments() });
  const sort = sorting[0];
  const params: EmployeeListParams = {
    pageIndex: pagination.pageIndex,
    pageSize: pagination.pageSize,
    search,
    departmentId,
    status,
    sortBy: (sort?.id ?? "name") as EmployeeListParams["sortBy"],
    sortDirection: sort?.desc ? "desc" : "asc",
  };
  const employeesQuery = useQuery({ queryKey: [...QUERY_KEYS.employees, params], queryFn: () => employeeService.list(params), placeholderData: (previous) => previous });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => employeeService.remove(id),
    onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.employees }); await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dashboard }); setDeleteTarget(null); setDeleteError(false); },
    onError: () => setDeleteError(true),
  });
  const columns = useMemo<ColumnDef<Employee>[]>(() => [
    { id: "name", accessorFn: (row) => row.firstName + " " + row.lastName, header: LABELS.employees.name, cell: ({ row }) => <Link className="font-medium text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={ROUTES.employees.detail(row.original.id)}>{row.original.firstName} {row.original.lastName}</Link> },
    { id: "email", accessorKey: "email", header: LABELS.employees.email, cell: ({ row }) => <span className="text-muted-foreground">{row.original.email}</span> },
    { id: "department", accessorFn: (row) => departmentsQuery.data?.find((department) => department.id === row.departmentId)?.name ?? "", header: LABELS.employees.department, cell: ({ row }) => departmentsQuery.data?.find((department) => department.id === row.original.departmentId)?.name ?? "—" },
    { id: "status", accessorKey: "status", header: LABELS.employees.status, cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    { id: "createdAt", accessorKey: "createdAt", header: LABELS.employees.joined, cell: ({ row }) => <time dateTime={row.original.createdAt}>{new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(row.original.createdAt + "T00:00:00"))}</time> },
    { id: "actions", header: LABELS.employees.actions, enableSorting: false, cell: ({ row }) => <div className="flex items-center justify-end gap-1"><Button asChild size="icon" variant="ghost" aria-label={LABELS.employees.edit + " " + row.original.firstName} title={LABELS.employees.edit}><Link href={ROUTES.employees.edit(row.original.id)}><Pencil aria-hidden className="size-4" /></Link></Button><Button type="button" size="icon" variant="ghost" aria-label={LABELS.employees.delete + " " + row.original.firstName} title={LABELS.employees.delete} onClick={() => { setDeleteTarget(row.original); setDeleteError(false); }}><Trash2 aria-hidden className="size-4 text-destructive" /></Button></div> },
  ], [departmentsQuery.data]);
  // TanStack Table keeps internal state in its returned object, so React Compiler cannot memoize this call safely.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({ data: employeesQuery.data?.rows ?? [], columns, getCoreRowModel: getCoreRowModel(), manualPagination: true, manualSorting: true, manualFiltering: true, rowCount: employeesQuery.data?.total ?? 0, state: { pagination, sorting }, onPaginationChange: setPagination, onSortingChange: (updater) => { setSorting(updater); setPagination((current) => ({ ...current, pageIndex: 0 })); } });
  const maxPage = Math.max(1, Math.ceil((employeesQuery.data?.total ?? 0) / pagination.pageSize));

  function updateFilter(setter: (value: string) => void, value: string) { setter(value); setPagination((current) => ({ ...current, pageIndex: 0 })); }
  function clearFilters() { setSearch(""); setDepartmentId(""); setStatus(""); setPagination(initialPagination); }

  return <>
    <PageHeader eyebrow={LABELS.employees.eyebrow} title={LABELS.employees.title} description={LABELS.employees.description} actions={<Button asChild leftIcon={<Plus aria-hidden />}><Link href={ROUTES.employees.new}>{LABELS.employees.add}</Link></Button>} />
    <Card className="overflow-hidden">
      <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-2 lg:grid-cols-[minmax(14rem,1fr)_minmax(12rem,0.65fr)_minmax(10rem,0.55fr)_auto] lg:items-end">
        <div><FieldLabel htmlFor="employee-search">{LABELS.employees.search}</FieldLabel><TextInput id="employee-search" value={search} onChange={(event) => updateFilter(setSearch, event.target.value)} /></div>
        <div><FieldLabel htmlFor="department-filter">{LABELS.employees.department}</FieldLabel><SelectInput id="department-filter" value={departmentId} onChange={(event) => updateFilter(setDepartmentId, event.target.value)}><option value="">{LABELS.employees.allDepartments}</option>{departmentsQuery.data?.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}</SelectInput></div>
        <div><FieldLabel htmlFor="status-filter">{LABELS.employees.status}</FieldLabel><SelectInput id="status-filter" value={status} onChange={(event) => updateFilter(setStatus, event.target.value)}><option value="">{LABELS.employees.allStatuses}</option>{EMPLOYEE_STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</SelectInput></div>
        <Button type="button" variant="ghost" size="md" onClick={clearFilters}>{LABELS.employees.clearFilters}</Button>
      </div>
      {departmentsQuery.isPending ? <div className="p-4"><LoadingState /></div> : null}
      {departmentsQuery.isError ? <div className="p-4"><ErrorState message={MESSAGES.errors.departments} onRetry={() => departmentsQuery.refetch()} /></div> : null}
      {employeesQuery.isPending ? <div className="p-4"><LoadingState /></div> : employeesQuery.isError ? <div className="p-4"><ErrorState message={MESSAGES.errors.employees} onRetry={() => employeesQuery.refetch()} /></div> : employeesQuery.data.rows.length === 0 ? <div className="p-10 text-center"><p className="font-medium">{LABELS.employees.noEmployees}</p><p className="mt-1 text-sm text-muted-foreground">{MESSAGES.empty.employees}</p></div> : <>
        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-left text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
              {table.getHeaderGroups().map((group) => (
                <tr key={group.id}>
                  {group.headers.map((header) => (
                    <th key={header.id} scope="col" className="px-4 py-3 font-medium">
                      <div className={`flex items-center gap-1 ${header.column.id === "actions" ? "justify-end" : ""}`}>
                        {header.isPlaceholder ? null : header.column.getCanSort() ? (
                          <Button type="button" variant="ghost" size="sm" loading={employeesQuery.isFetching} onClick={header.column.getToggleSortingHandler()}>
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {header.column.getIsSorted() === "asc" ? <ArrowUp aria-hidden className="size-3.5" /> : header.column.getIsSorted() === "desc" ? <ArrowDown aria-hidden className="size-3.5" /> : <ArrowUpDown aria-hidden className="size-3.5 opacity-50" />}
                          </Button>
                        ) : flexRender(header.column.columnDef.header, header.getContext())}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-border">
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-muted/30">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3.5">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-3 border-t border-border px-4 py-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{LABELS.employees.page} {pagination.pageIndex + 1} {LABELS.employees.of} {maxPage} {LABELS.common.listSeparator} {employeesQuery.data.total} {LABELS.employees.rows}</p>
          <div className="flex items-center gap-2">
            <SelectInput aria-label={LABELS.employees.rows} value={pagination.pageSize} className="mt-0 h-9 w-auto" onChange={(event) => setPagination({ pageIndex: 0, pageSize: Number(event.target.value) })}>
              {PAGE_SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
            </SelectInput>
            <Button type="button" variant="outline" size="sm" loading={employeesQuery.isFetching} disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>{LABELS.employees.previous}</Button>
            <Button type="button" variant="outline" size="sm" loading={employeesQuery.isFetching} disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>{LABELS.employees.next}</Button>
          </div>
        </div>
      </>}
    </Card>
    {deleteError ? <ErrorState message={MESSAGES.errors.delete} /> : null}
    <ConfirmationDialog open={Boolean(deleteTarget)} title={LABELS.common.confirmTitle} description={LABELS.common.dialogDescription} confirmLabel={LABELS.common.confirmDelete} loading={deleteMutation.isPending} onCancel={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget && !deleteMutation.isPending) deleteMutation.mutate(deleteTarget.id); }} />
  </>;
}
