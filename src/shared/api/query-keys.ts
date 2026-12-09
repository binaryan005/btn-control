export const QUERY_KEYS = {
  employees: ["employees"] as const,
  employee: (id: string) => ["employees", id] as const,
  departments: ["departments"] as const,
  dashboard: ["dashboard"] as const,
} as const;
