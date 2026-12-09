import { EMPLOYEE_STATUS } from "@/shared/constants/options";
import type { EmployeeService } from "./employee-service";
import type { DashboardSummary, Department, Employee } from "./types";

const departments: Department[] = [
  { id: "dept-engineering", name: "Engineering" },
  { id: "dept-design", name: "Design" },
  { id: "dept-people", name: "People" },
  { id: "dept-finance", name: "Finance" },
];
let employees: Employee[] = [
  { id: "emp-1001", firstName: "Ava", lastName: "Patel", email: "ava.patel@example.com", departmentId: "dept-engineering", status: EMPLOYEE_STATUS.active, createdAt: "2024-02-12" },
  { id: "emp-1002", firstName: "Noah", lastName: "Williams", email: "noah.williams@example.com", departmentId: "dept-design", status: EMPLOYEE_STATUS.active, createdAt: "2023-11-06" },
  { id: "emp-1003", firstName: "Mia", lastName: "Chen", email: "mia.chen@example.com", departmentId: "dept-people", status: EMPLOYEE_STATUS.pending, createdAt: "2025-01-18" },
  { id: "emp-1004", firstName: "Ethan", lastName: "Shah", email: "ethan.shah@example.com", departmentId: "dept-finance", status: EMPLOYEE_STATUS.active, createdAt: "2022-08-22" },
  { id: "emp-1005", firstName: "Isla", lastName: "Martin", email: "isla.martin@example.com", departmentId: "dept-engineering", status: EMPLOYEE_STATUS.inactive, createdAt: "2021-04-03" },
  { id: "emp-1006", firstName: "Leo", lastName: "Garcia", email: "leo.garcia@example.com", departmentId: "dept-design", status: EMPLOYEE_STATUS.active, createdAt: "2024-09-11" },
  { id: "emp-1007", firstName: "Zara", lastName: "Khan", email: "zara.khan@example.com", departmentId: "dept-engineering", status: EMPLOYEE_STATUS.pending, createdAt: "2025-03-27" },
  { id: "emp-1008", firstName: "Oliver", lastName: "Kim", email: "oliver.kim@example.com", departmentId: "dept-people", status: EMPLOYEE_STATUS.active, createdAt: "2023-06-15" },
  { id: "emp-1009", firstName: "Amara", lastName: "Brown", email: "amara.brown@example.com", departmentId: "dept-finance", status: EMPLOYEE_STATUS.active, createdAt: "2024-05-29" },
  { id: "emp-1010", firstName: "Theo", lastName: "Singh", email: "theo.singh@example.com", departmentId: "dept-engineering", status: EMPLOYEE_STATUS.active, createdAt: "2022-12-01" },
  { id: "emp-1011", firstName: "Lily", lastName: "Davis", email: "lily.davis@example.com", departmentId: "dept-design", status: EMPLOYEE_STATUS.inactive, createdAt: "2020-10-19" },
  { id: "emp-1012", firstName: "Arjun", lastName: "Mehta", email: "arjun.mehta@example.com", departmentId: "dept-engineering", status: EMPLOYEE_STATUS.active, createdAt: "2025-02-02" },
];
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 180));
const departmentName = (id: string) => departments.find((department) => department.id === id)?.name ?? "";

export const mockEmployeeService: EmployeeService = {
  async list(params) {
    await wait();
    const needle = params.search.trim().toLocaleLowerCase();
    const filtered = employees.filter((employee) => {
      const name = (employee.firstName + " " + employee.lastName).toLocaleLowerCase();
      return (!needle || name.includes(needle) || employee.email.toLocaleLowerCase().includes(needle)) &&
        (!params.departmentId || employee.departmentId === params.departmentId) &&
        (!params.status || employee.status === params.status);
    });
    const direction = params.sortDirection === "asc" ? 1 : -1;
    filtered.sort((first, second) => {
      const a = params.sortBy === "name" ? first.firstName + " " + first.lastName : params.sortBy === "department" ? departmentName(first.departmentId) : first[params.sortBy];
      const b = params.sortBy === "name" ? second.firstName + " " + second.lastName : params.sortBy === "department" ? departmentName(second.departmentId) : second[params.sortBy];
      return String(a).localeCompare(String(b)) * direction;
    });
    const start = params.pageIndex * params.pageSize;
    return { rows: filtered.slice(start, start + params.pageSize), total: filtered.length };
  },
  async get(id) { await wait(); return employees.find((employee) => employee.id === id) ?? null; },
  async create(input) {
    await wait();
    const employee: Employee = { ...input, id: "emp-" + Date.now(), createdAt: new Date().toISOString().slice(0, 10) };
    employees = [employee, ...employees];
    return employee;
  },
  async update(id, input) {
    await wait();
    const existing = employees.find((employee) => employee.id === id);
    if (!existing) throw new Error("Employee not found");
    const updated = { ...existing, ...input };
    employees = employees.map((employee) => employee.id === id ? updated : employee);
    return updated;
  },
  async remove(id) { await wait(); employees = employees.filter((employee) => employee.id !== id); },
  async departments() { await wait(); return departments; },
  async dashboard(): Promise<DashboardSummary> {
    await wait();
    return {
      totalEmployees: employees.length,
      activeEmployees: employees.filter((employee) => employee.status === EMPLOYEE_STATUS.active).length,
      departmentCount: departments.length,
      pendingEmployees: employees.filter((employee) => employee.status === EMPLOYEE_STATUS.pending).length,
    };
  },
};
