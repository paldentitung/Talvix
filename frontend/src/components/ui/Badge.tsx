import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  className?: string;
}

const variantClasses: Record<Required<BadgeProps>["variant"], string> = {
  default: "bg-[var(--bg)] text-[var(--text-secondary)] border-[var(--border)]",
  success: "bg-[var(--success-bg)] text-[var(--success)] border-transparent",
  warning: "bg-[var(--warning-bg)] text-[var(--warning)] border-transparent",
  danger: "bg-[var(--danger-bg)] text-[var(--danger)] border-transparent",
};

const sizeClasses = {
  sm: "text-[10.5px] font-medium px-1.5 py-0.5 rounded-full",
  md: "text-[11.5px] font-semibold px-2.5 py-1 rounded-md",
};

export default function Badge({
  children,
  variant = "default",
  size = "md",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap border ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
