import type { ReactNode } from "react";

export default function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex size-11 items-center justify-center rounded-full border border-line bg-white transition-colors hover:bg-lavender-tint"
        >
            {children}
        </a>
    );
}