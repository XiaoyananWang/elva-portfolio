import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export default function Eyebrow({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
    return (
        <p className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-muted">
            <Icon size={18} aria-hidden="true" />
            {children}
        </p>
    );
}