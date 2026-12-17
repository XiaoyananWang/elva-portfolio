import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircleHeart } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import ContactForm from "@/components/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";
import cheerImg from "@/public/images/elva-cheer.png";

export const metadata: Metadata = {
    title: "Contact · Elva Wang",
};

// The text people see on each card: the link without "https://www."
const shortLink = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

const contacts: { label: string; value: string; href: string; icon: ReactNode }[] = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <Mail size={22} aria-hidden="true" /> },
    { label: "LinkedIn", value: shortLink(site.linkedin), href: site.linkedin, icon: <LinkedinIcon size={22} /> },
    { label: "GitHub", value: shortLink(site.github), href: site.github, icon: <GithubIcon size={22} /> },
];

export default function ContactPage() {
    return (
        <>
            {/* ---------- Intro ---------- */}
            <section className="flex flex-col items-center gap-10 pt-6 pb-12 lg:flex-row lg:justify-between">
                <div className="flex w-full flex-col gap-5 lg:max-w-[640px]">
                    <Eyebrow icon={MessageCircleHeart}>Contact</Eyebrow>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Let’s build something great together!
                    </h1>
                    <p className="max-w-[560px] text-lg leading-relaxed text-muted">
                        I’m looking for software developer roles in Waterloo Region and GTA area. Have a role, a project or just a
                        question? I’d love to hear from you, and I reply within a day or two.
                    </p>
                </div>
                <div className="relative flex w-full max-w-[320px] justify-center">
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-14 bottom-5 rounded-[52%_48%_50%_50%/48%_54%_46%_52%] bg-lavender-tint"
                    />
                    <Image
                        src={cheerImg}
                        alt="Illustrated Elva cheering with her arms up"
                        loading="eager"
                        className="relative h-auto w-[200px] sm:w-[240px]"
                    />
                </div>
            </section>

            {/* ---------- Contact cards + form ---------- */}
            <section className="flex flex-wrap items-start gap-6">
                <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
                    {contacts.map((contact) => (
                        <a
                            key={contact.label}
                            href={contact.href}
                            // open LinkedIn and GitHub in a new tab, but not the email link
                            {...(contact.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                            className="flex items-center gap-4 rounded-3xl border border-line bg-white px-5 py-[18px] transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-lavender-tint text-purple">
                                {contact.icon}
                            </span>
                            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span className="text-[13px] text-muted">{contact.label}</span>
                                <span className="text-[17px] font-medium [overflow-wrap:anywhere]">{contact.value}</span>
                            </span>
                            <ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />
                        </a>
                    ))}
                    <p className="flex items-center gap-2.5 px-1 py-2.5 text-[15px] text-muted">
                        <MapPin size={18} aria-hidden="true" />
                        Based in Ontario (Eastern Time)
                    </p>
                </div>

                <ContactForm />
            </section>
        </>
    );
}