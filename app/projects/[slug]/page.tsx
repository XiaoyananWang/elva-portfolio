import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ActionLink from "@/components/ActionLink";
import { getProject, projects, type Project, type Section } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

// Build one page per project at build time: /projects/emerald-isle, /projects/bean-box …
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Each detail page gets its own browser tab title
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project ? `${project.title} · Elva Wang` : "Project not found" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params; // in this Next.js version, params is a Promise
  const project = getProject(slug);
  if (!project) notFound(); // unknown slug → the 404 page

  const { detail } = project;

  return (
    <>
      <Link
        href="/projects"
        className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium"
      >
        <ArrowLeft size={17} /> Back to projects
      </Link>

      {/* ---------- Header ---------- */}
      <section className="flex max-w-[780px] flex-col gap-5 pt-4 pb-9">
        <p className="text-sm font-semibold uppercase tracking-wider text-purple">{project.kind}</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
          {project.title}
        </h1>
        <p className="text-lg leading-relaxed text-muted">{detail.intro}</p>
        {detail.actions && (
          <div className="flex flex-wrap gap-3 pt-1">
            {detail.actions.map((action) => (
              <ActionLink key={action.label} action={action} />
            ))}
          </div>
        )}
      </section>

      <Hero project={project} />

      {/* ---------- Quick facts ---------- */}
      <dl className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {detail.facts.map((fact) => (
          <div key={fact.label} className="rounded-3xl border border-line bg-white px-5 py-4">
            <dt className="text-[13px] text-muted">{fact.label}</dt>
            <dd className="mt-1 text-lg font-semibold">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {/* ---------- The sections listed in data/projects.ts ---------- */}
      {detail.sections.map((section, index) => (
        <SectionBlock key={index} section={section} />
      ))}
    </>
  );
}

/* The big image or video under the header */
function Hero({ project }: { project: Project }) {
  const { hero } = project.detail;

  if (hero.type === "youtube") {
    const start = hero.start ? `?start=${hero.start}` : "";
    return (
      <div className="aspect-video overflow-hidden rounded-3xl border border-line bg-ink">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${hero.videoId}${start}`}
          title={`${project.title} demo video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={project.imageAlt}
      loading="eager"
      sizes="(min-width: 1240px) 1176px, 100vw"
      className="h-auto w-full rounded-3xl border border-line"
    />
  );
}

/* Draws one section, depending on its type */
function SectionBlock({ section }: { section: Section }) {
  switch (section.type) {
    case "features":
      return (
        <section className="mt-14 flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-semibold sm:text-[28px]">{section.title}</h2>
            {section.subtitle && <p className="mt-1.5 text-muted">{section.subtitle}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {section.items.map(({ icon: Icon, title, text }) => (
              <article key={title} className="flex flex-col gap-2.5 rounded-3xl border border-line bg-white p-5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-lavender-tint">
                  <Icon size={20} />
                </span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>
      );

    case "gallery":
      return (
        <section className="mt-14 grid gap-5 md:grid-cols-2">
          {section.items.map((item) => (
            <figure key={item.alt} className="flex flex-col gap-2.5">
              <Image
                src={item.image}
                alt={item.alt}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-[0%_0%]"
              />
              {item.caption && <figcaption className="text-sm text-muted">{item.caption}</figcaption>}
            </figure>
          ))}
        </section>
      );

    case "columns":
      return (
        <section className="mt-14 grid gap-10 md:grid-cols-2">
          {section.items.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h2 className="text-2xl font-semibold sm:text-[28px]">{column.title}</h2>
              {Array.isArray(column.body) ? (
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted">
                  {column.body.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-base leading-relaxed text-muted">{column.body}</p>
              )}
            </div>
          ))}
        </section>
      );

    case "imageBlock":
      return (
        <section className="mt-14 flex flex-col gap-4">
          <h2 className="text-2xl font-semibold sm:text-[28px]">{section.title}</h2>
          <p className="max-w-[780px] leading-relaxed text-muted">{section.body}</p>
          <Image
            src={section.image}
            alt={section.alt}
            sizes="(min-width: 960px) 900px, 100vw"
            className="h-auto w-full max-w-[900px] rounded-3xl border border-line"
          />
        </section>
      );

    case "note":
      return <p className="mt-8 text-sm text-muted">{section.text}</p>;
  }
}
