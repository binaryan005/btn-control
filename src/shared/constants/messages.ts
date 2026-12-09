export const MESSAGES = {
  errors: { generic: "Something went wrong. Please try again.", employees: "We couldn't load employees.", employee: "We couldn't load this employee.", departments: "We couldn't load departments.", notFound: "This employee could not be found.", firstName: "Enter a first name.", lastName: "Enter a last name.", email: "Enter a valid email address.", department: "Choose a department.", status: "Choose an employee status.", delete: "We couldn't delete the employee." },
  success: { employeeCreated: "Employee added successfully.", employeeUpdated: "Employee details saved.", employeeDeleted: "Employee deleted.", settingsSaved: "Preferences saved." },
  empty: { dashboard: "Add your first employee to get started.", employees: "Try changing your search or filters.", departments: "No departments are available. Add a department before creating an employee." },
} as const;
