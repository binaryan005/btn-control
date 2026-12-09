import { PageHeader } from "@/components/layout/page-header";
import { EmployeeForm } from "@/components/employees/employee-form";
import { LABELS } from "@/shared";

export default function NewEmployeePage() {
  return <><PageHeader eyebrow={LABELS.employees.eyebrow} title={LABELS.employeeForm.newTitle} description={LABELS.employeeForm.description} /><EmployeeForm mode="create" /></>;
}
