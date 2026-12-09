# Mind Zillion Employee Portal

A responsive Next.js App Router sample that exercises the shared shadcn-style Button and a centralized constants strategy. The UI uses a typed mock `EmployeeService`; replace the `employeeService` binding in `src/shared/api/index.ts` to use a real API implementation without changing the pages.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run typecheck`, `npm run lint`, and `npm run build` for validation.

## How to add a new constant

- **Label:** add a user-facing string to `src/shared/constants/labels.ts` and use it in the page or component through `LABELS`.
- **Route:** add a path or typed helper to `src/shared/constants/routes.ts` and navigate through `ROUTES`.
- **Option:** add a fixed option to `src/shared/constants/options.ts`, derive its TypeScript type from the constant, and use it in forms and API types. For changing data such as departments, add it to the service response instead.

For validation feedback, add a message to `src/shared/constants/messages.ts` and reference it from a schema in `src/shared/validation/`.
