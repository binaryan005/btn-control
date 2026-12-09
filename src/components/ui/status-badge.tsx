import { EMPLOYEE_STATUS, EMPLOYEE_STATUS_OPTIONS, type EmployeeStatus } from "@/shared/constants/options";

const statusClasses: Record<EmployeeStatus, string> = {
  [EMPLOYEE_STATUS.active]: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  [EMPLOYEE_STATUS.pending]: "bg-amber-50 text-amber-700 ring-amber-600/20",
  [EMPLOYEE_STATUS.inactive]: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

export function StatusBadge({ status }: { status: EmployeeStatus }) {
  const label = EMPLOYEE_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusClasses[status]}`}>{label}</span>;
}
