import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight, Code, Footprints, Gamepad2, GraduationCap, MapPin,
    Palette, PawPrint, ShoppingBag, User, type LucideIcon,
} from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import notebookImg from "@/public/images/elva-notebook.png";
import mugImg from "@/public/images/elva-mug.png";

// Sets the browser tab title for this page only
export const metadata: Metadata = {
    title: "About · Elva Wang",
};

type TimelineItem = { year: string; title: string; text: string; icon: LucideIcon };

const timeline: TimelineItem[] = [
    {
        year: "2020",
        title: "B.Sc., McMaster University",
        text: "Actuarial & Financial Mathematics, minor in Economics.",
        icon: GraduationCap,
    },
    {
        year: "2021",
        title: "Product Manager · Poki Mall",
        text: "Helped design and launch a new version of our mobile shopping app, and designed a web platform for our internal staff. Worked with Moneris and our developers to connect payment APIs.",
        icon: ShoppingBag,
    },
    {
        year: "2023",
        title: "Software Engineer · Coexplain",
        text: "Joined an AI startup and built the company blog, where the team shares its latest articles: responsive, written in Markdown, with code highlighting and SEO.",
        icon: Code,
    },
    {
        year: "2024",
        title: "Web Developer · Emerald Isle Marina & Resort",
        text: "Built a new website that shows the resort’s services, so customers know what to expect before they visit, to help bring in more guests.",
        icon: Code,
    },
    {
        year: "2026",
        title: "Full-stack self-study",
        text: "Building and shipping my own projects, like Promptopia, a full-stack app with Google sign-in and a MongoDB database.",
        icon: Code,
    },
];

const skillGroups = [
    { name: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML & CSS"] },
    { name: "Backend & data", items: ["Node.js", "REST APIs", "MySQL", "MongoDB (Mongoose)", "NextAuth"] },
    { name: "Languages & more", items: ["JavaScript", "Python", "Java", "AWS", "Git & GitHub"] },
];

const hobbies = [
    { icon: Palette, title: "Crafting", text: "I love making things with my hands, especially little polymer clay creations. I’ve made so many silly clay sculptures that my desk has officially run out of space." },
    { icon: Gamepad2, title: "Anime & games", text: "Anime and video games are where I escape, let my imagination run wild and find inspiration. My favourite game is League of Legends, and my favourite anime is Inuyasha, which I’ve probably rewatched a hundred times." },
    { icon: Footprints, title: "Running & ballet", text: "Running is my therapy. I love long-distance runs, and I’m still training for my first marathon. I’m a ballet rookie, but it helps me feel and control my body, and find my inner peace." },
    { icon: PawPrint, title: "My crew", text: "Gaga, my standard poodle, and Xiaogou, my cat. One gets me out for walks, the other naps next to my laptop." },
];

const card = "rounded-3xl border border-line bg-white";
const chip = "rounded-full border border-line bg-white px-3 py-1 text-[13px]";

export default function AboutPage() {
    return (
        <>
            {/* ---------- Intro ---------- */}
            <section className="flex flex-col items-center gap-10 pt-6 pb-14 lg:flex-row lg:gap-12">
                <div className="flex w-full flex-col gap-5 lg:flex-1">
                    <Eyebrow icon={User}>About me</Eyebrow>
                    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Product brain, <span className="text-purple">engineer hands.</span>
                    </h1>
                    <p className="max-w-[600px] text-lg leading-relaxed text-muted">
                        I started out as a product manager, working between
                        users, designers and developers. I loved the whole journey of a product, from the first sketch to the thing people use, so I learned to build it myself.
                    </p>
                    <p className="max-w-[600px] text-lg leading-relaxed text-muted">
                        Today I build full-stack web apps, and I still think like a PM: who is
                        this for, and what problem does it solve?
                    </p>
                    <p className="flex items-start gap-2 text-[15px] text-muted">
                        <MapPin size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                        Ontario, Canada · Open to developer roles in Waterloo Region and GTA area
                    </p>
                </div>

                {/* The drawing on a soft lavender blob */}
                <div className="relative flex w-full max-w-[380px] justify-center lg:shrink-0">
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-2.5 top-10 bottom-2.5 rounded-[48%_52%_44%_56%/52%_46%_54%_48%] bg-lavender-tint"
                    />
                    <Image
                        src={notebookImg}
                        alt="Illustrated Elva holding a notebook"
                        loading="eager"
                        className="relative h-auto w-[260px] sm:w-[300px]"
                    />
                </div>
            </section>

            {/* ---------- My path + skills ---------- */}
            <section className="flex flex-col gap-5 lg:flex-row">
                <article className={`${card} p-6 sm:p-8 lg:flex-[1.4]`}>
                    <h2 className="text-2xl font-semibold">My path</h2>
                    <ol className="mt-6 flex flex-col gap-5">
                        {timeline.map(({ year, title, text, icon: Icon }) => (
                            <li
                                key={title}
                                className="grid grid-cols-[64px_36px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[88px_36px_minmax(0,1fr)]"
                            >
                                <span className="pt-2 text-[15px] font-semibold text-muted">{year}</span>
                                <span className="flex size-9 items-center justify-center rounded-full bg-lavender-tint">
                                    <Icon size={17} aria-hidden="true" />
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold">{title}</h3>
                                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </article>

                <article className={`${card} p-6 sm:p-8 lg:flex-1`}>
                    <h2 className="text-2xl font-semibold">What I work with</h2>
                    <div className="mt-6 flex flex-col gap-6">
                        {skillGroups.map((group) => (
                            <div key={group.name}>
                                <h3 className="text-[15px] font-medium text-muted">{group.name}</h3>
                                <ul className="mt-2.5 flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <li key={item} className={chip}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </article>
            </section>

            {/* ---------- Off the keyboard ---------- */}
            <section className="mt-16 flex flex-col gap-6">
                <div className="flex flex-wrap items-end gap-5">
                    <Image src={mugImg} alt="" className="h-auto w-24" />
                    <div className="pb-2">
                        <h2 className="text-3xl font-semibold sm:text-4xl">Off the keyboard</h2>
                        <p className="mt-1.5 text-[17px] text-muted">The things that keep me curious, and sane.</p>
                    </div>
                </div>

                {/* 1 column on phones, 2 on tablets, 4 on desktop */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {hobbies.map(({ icon: Icon, title, text }) => (
                        <article
                            key={title}
                            className={`${card} flex flex-col gap-3 p-6 transition hover:-translate-y-1 hover:shadow-lg`}
                        >
                            <span className="flex size-11 items-center justify-center rounded-2xl bg-lavender-tint">
                                <Icon size={22} aria-hidden="true" />
                            </span>
                            <h3 className="text-xl font-semibold">{title}</h3>
                            <p className="text-[15px] leading-relaxed text-muted">{text}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* ---------- Call to action ---------- */}
            <section className="mt-16 flex flex-col items-start gap-5 rounded-[28px] bg-ink px-8 py-9 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10">
                <div>
                    <h2 className="text-2xl font-semibold sm:text-[28px]">Want to see what I’ve built?</h2>
                    <p className="mt-1.5 text-[#d9d4d7]">Live sites, a video demo and a case study.</p>
                </div>
                <Link
                    href="/projects"
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 font-medium text-ink transition-colors hover:bg-lavender-tint"
                >
                    See my projects <ArrowRight size={18} />
                </Link>
            </section>
        </>
    );
}