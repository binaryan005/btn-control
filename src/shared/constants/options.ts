export const EMPLOYEE_STATUS = { active: "active", pending: "pending", inactive: "inactive" } as const;
export type EmployeeStatus = (typeof EMPLOYEE_STATUS)[keyof typeof EMPLOYEE_STATUS];

export const EMPLOYEE_STATUS_OPTIONS = [
  { value: EMPLOYEE_STATUS.active, label: "Active" },
  { value: EMPLOYEE_STATUS.pending, label: "Pending" },
  { value: EMPLOYEE_STATUS.inactive, label: "Inactive" },
] as const satisfies readonly { value: EmployeeStatus; label: string }[];

export const PAGE_SIZES = [5, 10, 20] as const;
export type PageSize = (typeof PAGE_SIZES)[number];
