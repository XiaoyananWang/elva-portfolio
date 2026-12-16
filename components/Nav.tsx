"use client"; // needs the browser: usePathname, useState, onClick

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Home, User, Folder, Mail, Menu, X } from "lucide-react";
import CatLogo from "@/components/CatLogo";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";

const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About", icon: User },
    { href: "/projects", label: "Projects", icon: Folder },
    { href: "/contact", label: "Contact", icon: Mail },
];

export default function Nav() {
    const pathname = usePathname(); // the current URL path, e.g. "/projects/bean-box"
    const [open, setOpen] = useState(false); // is the phone menu open?

    // "/" must match exactly; others also match their sub-pages (/projects/bean-box → Projects)
    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    const linkClass = (href: string) =>
        `flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors ${isActive(href) ? "bg-ink text-white" : "hover:bg-lavender-tint"
        }`;

    return (
        <header className="py-6">
            <div className="flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                    <CatLogo />
                    <span className="text-xl font-semibold">Elva Wang</span>
                </Link>

                {/* Desktop: pill menu (hidden below 1024px) */}
                <nav
                    aria-label="Main"
                    className="hidden lg:flex gap-1 rounded-full border border-line bg-white p-1.5 shadow-sm"
                >
                    {links.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            aria-current={isActive(href) ? "page" : undefined}
                            className={linkClass(href)}
                        >
                            <Icon size={17} />
                            {label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden lg:flex gap-2.5">
                    <SocialLink href={site.github} label="GitHub"><GithubIcon /></SocialLink>
                    <SocialLink href={site.linkedin} label="LinkedIn"><LinkedinIcon /></SocialLink>
                </div>

                {/* Phone/tablet: menu button (hidden from 1024px up) */}
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    className="lg:hidden flex size-11 items-center justify-center rounded-full border border-line bg-white"
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Phone/tablet: dropdown menu, only rendered when open */}
            {open && (
                <nav
                    aria-label="Main"
                    className="lg:hidden mt-4 flex flex-col gap-1 rounded-3xl border border-line bg-white p-2 shadow-sm"
                >
                    {links.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => setOpen(false)} // close the menu after picking a page
                            aria-current={isActive(href) ? "page" : undefined}
                            className={linkClass(href)}
                        >
                            <Icon size={17} />
                            {label}
                        </Link>
                    ))}
                    <div className="flex gap-2.5 px-2 pt-2 pb-1">
                        <SocialLink href={site.github} label="GitHub"><GithubIcon /></SocialLink>
                        <SocialLink href={site.linkedin} label="LinkedIn"><LinkedinIcon /></SocialLink>
                    </div>
                </nav>
            )}
        </header>
    );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank" // opens in a new tab
            rel="noopener noreferrer"
            aria-label={label}
            className="flex size-11 items-center justify-center rounded-full border border-line bg-white transition-colors hover:bg-lavender-tint"
        >
            {children}
        </a>
    );
}