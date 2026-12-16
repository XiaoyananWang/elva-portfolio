import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Folder, Heart, Mail, User } from "lucide-react";
import ButtonLink from "@/components/ButtonLink";
import SocialLink from "@/components/SocialLink";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import heroImg from "@/public/images/elva-hero.png";
import mugImg from "@/public/images/elva-mug.png";

const skills = ["TypeScript", "React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"];
const card = "rounded-3xl border border-line bg-white";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      {/* Phone: text on top, picture below. From 1024px (lg): side by side. */}
      <section className="flex flex-col items-center gap-10 pt-6 pb-12 lg:flex-row lg:gap-8 lg:pt-8">
        <div className="flex w-full flex-col gap-5 lg:flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">Hi, I’m Elva.</h1>
            <Heart className="size-9 shrink-0 text-lavender sm:size-11" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <p className="text-lg sm:text-xl">Software Developer</p>
          <p className="max-w-[520px] text-lg leading-relaxed text-muted">
            I’m a full-stack developer who loves building useful, scalable, and delightful web applications.
          </p>
          <div className="flex flex-wrap gap-3.5 pt-2">
            <ButtonLink href="/projects">
              View My Projects <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              <Mail size={18} /> Contact Me
            </ButtonLink>
          </div>
        </div>

        <div className="w-full max-w-[680px] lg:flex-1">
          <Image
            src={heroImg}
            alt="Illustrated Elva coding on a laptop beside her sleeping cat"
            loading="eager" // it's at the top of the page, so load it right away
            className="h-auto w-full"
          />
        </div>
      </section>

      {/* ---------- Three cards ---------- */}
      {/* Phone/tablet: stacked. From 1024px: three columns. */}
      <section className="grid gap-5 lg:grid-cols-3">
        {/* About */}
        <article className={`${card} flex items-end gap-2 p-7`}>
          <div className="flex flex-1 flex-col gap-3.5">
            <h2 className="flex items-center gap-2.5 text-[22px] font-semibold">
              <User size={20} /> About
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">
              A product-minded developer in Ontario. I moved from product management into engineering,
              so I care about how it’s built and why it matters.
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <li key={skill} className="rounded-full border border-line bg-white px-3 py-1 text-[13px]">
                  {skill}
                </li>
              ))}
            </ul>
            <Link href="/about" className="inline-flex items-center gap-1.5 py-2 text-sm font-medium">
              More about me <ArrowRight size={15} />
            </Link>
          </div>
          <Image src={mugImg} alt="" className="hidden h-auto w-[100px] shrink-0 sm:block" />
        </article>

        {/* Projects: the first three from data/projects.ts */}
        <article className={`${card} flex flex-col gap-4 p-7`}>
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2.5 text-[22px] font-semibold">
              <Folder size={20} /> Projects
            </h2>
            <Link href="/projects" className="inline-flex items-center gap-1.5 py-2 text-sm font-medium">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          <ul className="flex flex-col gap-3">
            {projects.slice(0, 3).map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="-m-1.5 flex items-center gap-3.5 rounded-2xl p-1.5 transition-colors hover:bg-lavender-tint"
                >
                  <Image
                    src={project.image}
                    alt=""
                    sizes="112px" // tells Next.js it's shown small, so it sends a small file
                    className="aspect-[16/10] w-28 shrink-0 rounded-xl border border-line object-cover object-[0%_0%]"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold">{project.title}</h3>
                    <p className="text-[13px] text-muted">{project.tagline}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </article>

        {/* Contact */}
        <article className={`${card} flex flex-col gap-5 p-7`}>
          <h2 className="flex items-center gap-2.5 text-[22px] font-semibold">
            <Mail size={20} /> Contact
          </h2>
          <p className="text-[17px]">Let’s build something great together!</p>
          <ButtonLink href="/contact" className="w-full">
            <Mail size={18} /> Send me an email
          </ButtonLink>
          <div className="flex justify-center gap-3 border-t border-line pt-5">
            <SocialLink href={site.github} label="GitHub"><GithubIcon /></SocialLink>
            <SocialLink href={site.linkedin} label="LinkedIn"><LinkedinIcon /></SocialLink>
          </div>
        </article>
      </section>
    </>
  );
}