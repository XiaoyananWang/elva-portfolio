import type { StaticImageData } from "next/image";
import emeraldImg from "@/public/images/emerald-hero.jpg";
import beanImg from "@/public/images/beanbox-dashboard.jpg";
import promptopiaImg from "@/public/images/promptopia-feed.jpg";
import pokiImg from "@/public/images/pokimall-app.jpg";

export type Project = {
    slug: string; // used in the URL: /projects/emerald-isle
    title: string;
    tagline: string;
    image: StaticImageData;
};

// The order here is the order on the site
export const projects: Project[] = [
    {
        slug: "emerald-isle",
        title: "Emerald Isle Marina & Resort",
        tagline: "Live website for a resort on Buckhorn Lake",
        image: emeraldImg,
    },
    {
        slug: "bean-box",
        title: "Bean Box",
        tagline: "Hackathon dashboard for coffee shops",
        image: beanImg,
    },
    {
        slug: "promptopia",
        title: "Promptopia",
        tagline: "Full-stack AI prompt-sharing app",
        image: promptopiaImg,
    },
    {
        slug: "poki-mall",
        title: "Poki Mall shopping app",
        tagline: "Product work · case study",
        image: pokiImg,
    },
];