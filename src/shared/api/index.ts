export type { EmployeeService } from "./employee-service";
export { mockEmployeeService } from "./mock-employee-service";
import { mockEmployeeService } from "./mock-employee-service";
import type { EmployeeService } from "./employee-service";
export const employeeService: EmployeeService = mockEmployeeService;
export type { DashboardSummary, Department, Employee, EmployeeListParams, EmployeeListResult } from "./types";
