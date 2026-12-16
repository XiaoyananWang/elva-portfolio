import Link from "next/link";
import type { Action } from "@/data/projects";

// Small pill button used on project cards and detail pages.
// External links (starting with "http") open in a new tab.
export default function ActionLink({ action }: { action: Action }) {
  const { label, href, variant, icon: Icon } = action;
  const isExternal = href.startsWith("http");
  const styles =
    variant === "dark"
      ? "bg-ink text-white hover:bg-black"
      : "border-[1.5px] border-ink hover:bg-lavender-tint";

  return (
    <Link
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors ${styles}`}
    >
      {Icon && <Icon size={16} />}
      {label}
    </Link>
  );
}
