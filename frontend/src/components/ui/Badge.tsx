interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md";
  className?: string;
}

const variantClasses: Record<string, string> = {
  primary: "bg-fuchsia-500 text-white",
  secondary: "bg-slate-200 text-slate-700",
  success: "bg-emerald-500 text-white",
  warning: "bg-amber-500 text-white",
  danger: "bg-red-500 text-white",
  info: "bg-blue-500 text-white"
};

const sizeClasses: Record<string, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm"
};

export function Badge({
  children,
  variant = "primary",
  size = "sm",
  className = ""
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-medium rounded-full whitespace-nowrap ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      style={{
        display: "inline-flex",
        padding: size === "md" ? "0.25rem 0.75rem" : "0.125rem 0.5rem",
        fontSize: size === "md" ? "0.875rem" : "0.75rem"
      }}
    >
      {children}
    </span>
  );
}
