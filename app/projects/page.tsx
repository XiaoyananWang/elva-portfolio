import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Folder } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import ProjectCard from "@/components/ProjectCard";
import { practiceProjects, projects } from "@/data/projects";
import laptopImg from "@/public/images/elva-laptop.png";

export const metadata: Metadata = {
  title: "Projects · Elva Wang",
};

export default function ProjectsPage() {
  return (
    <>
      {/* ---------- Intro ---------- */}
      <section className="flex flex-col items-center gap-8 pt-6 pb-12 lg:flex-row lg:justify-between">
        <div className="flex w-full flex-col gap-5 lg:max-w-[600px]">
          <Eyebrow icon={Folder}>Projects</Eyebrow>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Things I’ve built</h1>
          <p className="text-lg leading-relaxed text-muted">
            Open the live sites and try them yourself, no setup needed. Some projects have a video or a case study
            instead.
          </p>
        </div>
        <div className="relative flex w-full max-w-[360px] justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-8 bottom-0 rounded-[50%_50%_46%_54%/56%_50%_50%_44%] bg-lavender-tint"
          />
          <Image
            src={laptopImg}
            alt="Illustrated Elva coding on her laptop with a cat mug"
            loading="eager"
            className="relative h-auto w-[280px] sm:w-[320px]"
          />
        </div>
      </section>

      {/* ---------- Featured: one card per project in data/projects.ts ---------- */}
      <section className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold sm:text-[28px]">Featured</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* ---------- Smaller practice projects ---------- */}
      <section className="mt-16 flex flex-col gap-5">
        <div>
          <h2 className="text-2xl font-semibold sm:text-[28px]">My learning journey</h2>
          <p className="mt-1.5 text-muted">Smaller builds from my self-study, from my very first HTML page onward.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {practiceProjects.map((item) => (
            <li key={item.title}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col gap-3 rounded-3xl border border-line bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Image
                  src={item.cover}
                  alt=""
                  sizes="(min-width: 1024px) 220px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] w-full rounded-2xl border border-line object-cover object-top"
                />
                <span className="flex items-start justify-between gap-2">
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="text-[13px] text-muted">{item.stack}</span>
                  </span>
                  <ExternalLink size={16} className="mt-1 shrink-0" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
