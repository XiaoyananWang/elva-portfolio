import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ActionLink from "@/components/ActionLink";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <Image
        src={project.image}
        alt={project.imageAlt}
        sizes="(min-width: 1024px) 580px, 100vw"
        className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-[0%_0%]"
      />
      <div className="flex flex-1 flex-col gap-2.5 px-1.5 pb-1.5">
        <p className="text-[13px] font-semibold uppercase tracking-wider text-purple">{project.kind}</p>
        <h3 className="text-2xl font-semibold">{project.title}</h3>
        <p className="text-[15px] leading-relaxed text-muted">{project.summary}</p>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-lavender-tint px-2.5 py-0.5 text-xs">
              {tag}
            </li>
          ))}
        </ul>
        {/* mt-auto keeps the buttons at the bottom when cards have different text lengths */}
        <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-white transition-colors hover:bg-black"
          >
            {project.readMoreLabel ?? "Read more"} <ArrowRight size={16} />
          </Link>
          {project.cardAction && <ActionLink action={project.cardAction} />}
        </div>
      </div>
    </article>
  );
}
