import { z } from "zod";
import { MESSAGES } from "@/shared/constants/messages";
import { EMPLOYEE_STATUS_OPTIONS, type EmployeeStatus } from "@/shared/constants/options";

const statusValues = EMPLOYEE_STATUS_OPTIONS.map((option) => option.value) as [EmployeeStatus, ...EmployeeStatus[]];
export const employeeSchema = z.object({
  firstName: z.string().trim().min(1, MESSAGES.errors.firstName),
  lastName: z.string().trim().min(1, MESSAGES.errors.lastName),
  email: z.email(MESSAGES.errors.email),
  departmentId: z.string().min(1, MESSAGES.errors.department),
  status: z.enum(statusValues, { error: MESSAGES.errors.status }),
});
export type EmployeeInput = z.infer<typeof employeeSchema>;
