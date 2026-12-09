import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { LABELS } from "@/shared";

const controlClass = "mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export function FieldLabel({ htmlFor, children, required }: { htmlFor: string; children: ReactNode; required?: boolean }) {
  return <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">{children}{required ? <span aria-hidden="true" className="ml-1 text-destructive">{LABELS.fields.requiredIndicator}</span> : null}</label>;
}
export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) { return <input {...props} className={`${controlClass} ${props.className ?? ""}`} />; }
export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) { return <select {...props} className={`${controlClass} ${props.className ?? ""}`} />; }
export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) { return <textarea {...props} className={`${controlClass} h-auto min-h-24 ${props.className ?? ""}`} />; }
export function FieldError({ id, children }: { id?: string; children?: ReactNode }) { return children ? <p id={id} role="alert" className="mt-1 text-sm text-destructive">{children}</p> : null; }
