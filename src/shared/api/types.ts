import type { EmployeeStatus } from "@/shared/constants/options";

export interface Department { id: string; name: string }
export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  departmentId: string;
  status: EmployeeStatus;
  createdAt: string;
}
export interface EmployeeListParams {
  pageIndex: number;
  pageSize: number;
  search: string;
  departmentId: string;
  status: string;
  sortBy: "name" | "email" | "department" | "status" | "createdAt";
  sortDirection: "asc" | "desc";
}
export interface EmployeeListResult { rows: Employee[]; total: number }
export interface DashboardSummary {
  totalEmployees: number;
  activeEmployees: number;
  departmentCount: number;
  pendingEmployees: number;
}
