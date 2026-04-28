import Link from "next/link";
import { ReactNode } from "react";

type PremiumButtonProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function PremiumButton({
  href,
  onClick,
  children,
  variant = "primary",
}: PremiumButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const variantStyles =
    variant === "primary"
      ? "bg-zinc-950 text-white shadow-lg shadow-black/20 hover:-translate-y-0.5 hover:bg-zinc-800 focus-visible:ring-zinc-900"
      : "border border-zinc-300 bg-white/80 text-zinc-900 backdrop-blur hover:-translate-y-0.5 hover:bg-white focus-visible:ring-zinc-400";

  if (href) {
    return (
      <Link href={href} className={`${baseStyles} ${variantStyles}`}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${baseStyles} ${variantStyles}`}>
      {children}
    </button>
  );
}
