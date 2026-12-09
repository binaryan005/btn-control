export const ROUTES = {
  anchors: { mainContent: "main-content" },
  dashboard: "/dashboard",
  employees: {
    list: "/employees",
    new: "/employees/new",
    detail: (id: string) => `/employees/${encodeURIComponent(id)}`,
    edit: (id: string) => `/employees/${encodeURIComponent(id)}/edit`,
  },
  settings: "/settings",
} as const;
