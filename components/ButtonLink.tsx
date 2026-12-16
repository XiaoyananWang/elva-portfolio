import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
    href: string;
    children: ReactNode;
    variant?: "dark" | "outline";
    className?: string;
};

export default function ButtonLink({ href, children, variant = "dark", className = "" }: Props) {
    const base =
        "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-base font-medium transition-colors";
    const styles =
        variant === "dark"
            ? "bg-ink text-white hover:bg-black"
            : "border-[1.5px] border-ink hover:bg-lavender-tint";

    return (
        <Link href={href} className={`${base} ${styles} ${className}`}>
            {children}
        </Link>
    );
}