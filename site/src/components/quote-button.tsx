import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-rinse text-ink shadow-lg shadow-rinse/30 hover:-translate-y-0.5 hover:bg-fresh hover:shadow-fresh/40",
  onGreen: "bg-rinse text-ink ring-2 ring-white/80 hover:bg-white",
};

export function QuoteButton({
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
}: {
  variant?: keyof typeof VARIANT_CLASSES;
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }[size];

  return (
    <Link
      href="/detailed-quote"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-semibold transition duration-200 ${VARIANT_CLASSES[variant]} ${sizeClasses} ${className ?? ""}`}
    >
      {children ?? "Get a Free Quote"}
    </Link>
  );
}