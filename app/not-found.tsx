import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import notebookImg from "@/public/images/elva-notebook.png";

export default function NotFound() {
    return (
        <section className="flex flex-col items-center gap-6 py-16 text-center">
            <Image src={notebookImg} alt="" className="h-auto w-[180px]" />
            <p className="text-sm font-semibold uppercase tracking-wider text-purple">Error 404</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">This page wandered off.</h1>
            <p className="max-w-[460px] text-lg leading-relaxed text-muted">
                I looked everywhere, even under the cat. The page you’re looking for doesn’t exist, or it moved.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
                <ButtonLink href="/">Back to home</ButtonLink>
                <ButtonLink href="/projects" variant="outline">
                    See my projects
                </ButtonLink>
            </div>
        </section>
    );
}