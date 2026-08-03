import Link from "next/link";

const VARIANT_CLASSES = {
  dark: "bg-ink text-cloud hover:bg-rinse",
  light: "bg-rinse text-ink hover:bg-fresh",
};

export function QuoteButton({
  variant = "dark",
  size = "md",
}: {
  variant?: keyof typeof VARIANT_CLASSES;
  size?: "sm" | "md";
}) {
  const sizeClasses = size === "md" ? "px-6 py-3 text-base" : "px-4 py-2 text-sm";

  return (
    <Link
      href="/detailed-quote"
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-colors ${VARIANT_CLASSES[variant]} ${sizeClasses}`}
    >
      Get a Free Quote
    </Link>
  );
}
