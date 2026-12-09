import type { EmployeeInput } from "@/shared/validation/employee";
import type { DashboardSummary, Department, Employee, EmployeeListParams, EmployeeListResult } from "./types";

export interface EmployeeService {
  list(params: EmployeeListParams): Promise<EmployeeListResult>;
  get(id: string): Promise<Employee | null>;
  create(input: EmployeeInput): Promise<Employee>;
  update(id: string, input: EmployeeInput): Promise<Employee>;
  remove(id: string): Promise<void>;
  departments(): Promise<Department[]>;
  dashboard(): Promise<DashboardSummary>;
}
