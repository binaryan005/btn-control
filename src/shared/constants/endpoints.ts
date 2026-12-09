export const ENDPOINTS = {
  employees: "/api/employees",
  employee: (id: string) => `/api/employees/${encodeURIComponent(id)}`,
  departments: "/api/departments",
  dashboard: "/api/dashboard",
} as const;
