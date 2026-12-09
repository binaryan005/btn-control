import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
    "ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:brightness-90",
        secondary: "bg-secondary text-secondary-foreground hover:brightness-95",
        outline: "border border-border bg-background text-foreground hover:bg-accent",
        ghost: "text-foreground hover:bg-accent",
        destructive: "bg-destructive text-white hover:brightness-90",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 gap-1.5 px-3 text-xs",
        md: "h-10 gap-2 px-4 text-sm",
        lg: "h-12 gap-2.5 px-6 text-base",
        icon: "h-10 w-10 p-0",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded",
        md: "rounded-md",
        lg: "rounded-xl",
        full: "rounded-full",
      },
      fullWidth: { true: "w-full", false: "" },
    },
    compoundVariants: [{ variant: "link", className: "h-auto p-0" }],
    defaultVariants: { variant: "default", size: "md", radius: "md", fullWidth: false },
  },
);

type Dimension = number | string;

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  width?: Dimension;
  height?: Dimension;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Render as the child element (for example a Next.js Link) instead of a button. */
  asChild?: boolean;
}

const toCss = (value?: Dimension) => (typeof value === "number" ? `${value}px` : value);

function Button({
  className,
  variant,
  size,
  radius,
  fullWidth,
  width,
  height,
  loading = false,
  leftIcon,
  rightIcon,
  asChild = false,
  disabled,
  style,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const iconOnly = size === "icon";

  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : "button"}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, radius, fullWidth }), className)}
      style={{ width: toCss(width), height: toCss(height), ...style }}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : leftIcon}
          {!iconOnly && children}
          {!iconOnly && !loading && rightIcon}
        </>
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
