import type { ComponentType } from "react";
import type { StaticImageData } from "next/image";
import {
  Code, Folder, Globe, House, Images, KeyRound, Copy, Database, Search,
  ListTodo, MessageCircle, PencilLine, Sparkles, ChartPie, Boxes, Tags, Layers, TrendingUp, Users, CreditCard, LayoutDashboard
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";

import emeraldImg from "@/public/images/emerald-hero.jpg";
import beanImg from "@/public/images/beanbox-dashboard.jpg";
import promptopiaImg from "@/public/images/promptopia-feed.jpg";
import promptopiaCreateImg from "@/public/images/promptopia-create.jpg";
import promptopiaProfileImg from "@/public/images/promptopia-profile.jpg";
import pokiImg from "@/public/images/pokimall-app.jpg";

import todoCover from "@/public/images/practice/todo.jpg";
import tokyoCover from "@/public/images/practice/tokyo.jpg";
import googleCover from "@/public/images/practice/google-clone.jpg";
import counterCover from "@/public/images/practice/passenger-counter.jpg";
import cardCover from "@/public/images/practice/business-card.jpg";


/* ---------- Types: the "shape" every project must follow ---------- */

type Icon = ComponentType<{ size?: number }>;

export type Action = {
  label: string;
  href: string;
  variant: "dark" | "outline";
  icon?: Icon;
};

export type Feature = { icon: Icon; title: string; text: string };

// A detail page is a list of sections. Each section has a "type",
// and the detail page decides how to draw each type.
export type Section =
  | { type: "features"; title: string; subtitle?: string; items: Feature[] }
  | { type: "gallery"; items: { image: StaticImageData; alt: string; caption?: string }[] }
  | { type: "columns"; items: { title: string; body: string | string[] }[] }
  | { type: "imageBlock"; title: string; body: string; image: StaticImageData; alt: string }
  | { type: "note"; text: string };

export type Project = {
  slug: string; // the URL: /projects/emerald-isle
  title: string;
  tagline: string; // short line, used on the Home page
  kind: string; // small purple label, e.g. "Business website · Live"
  summary: string; // card text on the Projects page
  tags: string[];
  image: StaticImageData;
  imageAlt: string;
  readMoreLabel?: string; // defaults to "Read more"
  cardAction?: Action; // an optional second button on the card
  detail: {
    intro: string;
    actions?: Action[];
    hero: { type: "image" } | { type: "youtube"; videoId: string; start?: number };
    facts: { label: string; value: string }[];
    sections: Section[];
  };
};

/* ---------- Featured projects (this order = order on the site) ---------- */

export const projects: Project[] = [
  {
    slug: "emerald-isle",
    title: "Emerald Isle Marina & Resort",
    tagline: "Live website for a resort on Buckhorn Lake",
    kind: "Business website · Live",
    summary:
      "A live website for a marina and resort on Buckhorn Lake, Ontario: its services, cottage and boat rentals, a photo gallery and contact details.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: emeraldImg,
    imageAlt: "Emerald Isle Marina and Resort website home page",
    cardAction: { label: "Visit site", href: "https://www.emeraldislemarina.com/", variant: "outline", icon: Globe },
    detail: {
      intro:
        "A website for a marina and resort on Buckhorn Lake in Ennismore, Ontario. It gives visitors what they need before a trip: what the resort offers, photos of the place, and how to get in touch.",
      actions: [
        { label: "Visit emeraldislemarina.com", href: "https://www.emeraldislemarina.com/", variant: "dark", icon: Globe },

      ],
      hero: { type: "image" },
      facts: [
        { label: "Type", value: "Business website" },
        { label: "Location", value: "Buckhorn Lake, Ontario" },
        { label: "Built with", value: "Next.js, TypeScript, Tailwind" },
        { label: "Status", value: "Live" },
      ],
      sections: [
        {
          type: "features",
          title: "What I built",
          items: [
            { icon: House, title: "Home page", text: "A clear first impression: the resort’s name, a short welcome and a location card with the address." },
            { icon: Folder, title: "Services", text: "Boat storage, cottage rental, boat rental and trailer sites, each with a photo and a short description." },
            { icon: Images, title: "Photo gallery", text: "Around 30 photos of the marina, cottages and lake, so guests can picture their stay." },
            { icon: Code, title: "Easy to update", text: "Services, links and contact details live in one data file, so changing them never means touching the layout." },
          ],
        },
        {
          type: "columns",
          items: [
            { title: "The story", body: "The resort’s owners needed a simple way to show visitors what they offer before they arrive. I met with them to understand their business and their guests, then designed and built the site around what people ask about most." },
            { title: "What I learned", body: "Working face to face with a real client to turn their needs into a website, and checking back that every requirement was met." },
          ],
        },
      ],
    },
  },
  {
    slug: "bean-box",
    title: "Bean Box",
    tagline: "AI planning dashboard for coffee shops",
    kind: "Hackathon · Video demo",
    summary:
      "An AI planning dashboard for coffee shop owners, built for the Square + Google AI Hackathon. It turns Square order data into sales insights, campaign ideas, inventory to-dos and hiring advice.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Square API", "Google Vertex AI"],
    image: beanImg,
    imageAlt: "Bean Box coffee shop dashboard",
    detail: {
      intro:
        "Bean Box helps coffee shop owners make data-driven decisions. It reads the shop’s Square orders, and Google Vertex AI turns them into suggestions for marketing, inventory and hiring, all on one dashboard. We built it as a team for the Square + Google AI Hackathon.",
      hero: { type: "youtube", videoId: "gDDVzBSXe9U", start: 12 },
      facts: [
        { label: "Built for", value: "Square + Google AI Hackathon, 2023" },
        { label: "My role", value: "Chatbot design & build, frontend QA" },
        { label: "AI", value: "Google Vertex AI" },
        { label: "Deployed on", value: "AWS EC2" },
      ],
      sections: [
        {
          type: "features",
          title: "What it does",
          subtitle: "One dashboard to run the shop, instead of notebooks and spreadsheets.",
          items: [
            { icon: ChartPie, title: "Sales insights", text: "Earnings, sales volume and customer insights, pulled from the shop’s Square orders." },
            { icon: Sparkles, title: "AI marketing ideas", text: "Compares the shop’s prices with national averages and suggests campaigns, like a pumpkin spice special or buy one get one free." },
            { icon: Boxes, title: "Inventory and to-dos", text: "Stock levels for coffee, milk and supplies, with AI recommendations and a to-do list, like “Refill the green coffee beans”." },
            { icon: MessageCircle, title: "Bean, the hiring assistant", text: "A friendly chatbot that looks at the shop’s numbers and advises the owner on whether to hire next month." },
            { icon: ListTodo, title: "Social media calendar", text: "A built-in calendar to plan the shop’s posts alongside its campaigns." },
          ],
        },
        {
          type: "features",
          title: "How we built it",
          items: [
            { icon: Layers, title: "React frontend", text: "An interactive dashboard built with React and Tailwind CSS, with charts the owner can explore." },
            { icon: Database, title: "Node.js, Express and MongoDB", text: "We simulated realistic orders with Square’s Customers and Orders APIs and stored them in MongoDB." },
            { icon: Sparkles, title: "Google Vertex AI", text: "Vertex AI analyzes the order data and returns suggestions. We solved its sign-in problem with a Google Cloud service account." },
            { icon: Globe, title: "Deployed on AWS", text: "The app runs on an AWS EC2 server." },
          ],
        },
        {
          type: "columns",
          items: [
            {
              title: "My part",
              body: [
                "Designed and built Bean, the hiring assistant chatbot: the conversation flow, the chat interface and the quick-reply buttons.",
                "Owned the final frontend review before submission, testing every screen and fixing the bugs I found so the demo ran smoothly.",
              ],
            },
            {
              title: "What I learned",
              body: [
                "How to design a chatbot conversation that feels friendly and leads to a clear decision.",
                "Working with real APIs for the first time, Square and Google Vertex AI, including how service accounts handle authentication.",
                "That a careful QA pass before a deadline matters as much as the features themselves.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "promptopia",
    title: "Promptopia",
    tagline: "Full-stack AI prompt-sharing app",
    kind: "Full-stack app · Live",
    summary:
      "A community for sharing AI prompts. Sign in with Google, post a prompt, search by tag or user, and copy anything with one click.",
    tags: ["Next.js", "NextAuth", "MongoDB", "Tailwind CSS"],
    image: promptopiaImg,
    imageAlt: "Promptopia home feed with search and prompt cards",
    cardAction: { label: "Live demo", href: "https://promptopia-two.vercel.app", variant: "outline", icon: Globe },
    detail: {
      intro:
        "Promptopia is a community app for sharing AI prompts. Sign in with Google, post a prompt with a tag, find prompts by keyword, tag or person, and copy any of them with one click.",
      actions: [
        { label: "Live demo", href: "https://promptopia-two.vercel.app", variant: "dark", icon: Globe },
        { label: "Code", href: "https://github.com/XiaoyananWang/promptopia", variant: "outline", icon: GithubIcon },
      ],
      hero: { type: "image" },
      facts: [
        { label: "Type", value: "Full-stack web app" },
        { label: "Built with", value: "Next.js, MongoDB" },
        { label: "Sign-in", value: "Google, with NextAuth" },
        { label: "Status", value: "Live" },
      ],
      sections: [
        {
          type: "features",
          title: "What it does",
          items: [
            { icon: KeyRound, title: "Sign in with Google", text: "No passwords. The first sign-in creates your account and saves your name and photo." },
            { icon: PencilLine, title: "Create, edit, delete", text: "Post a prompt with a tag, then edit or delete it later. Only you see those buttons on your own posts." },
            { icon: Search, title: "Search", text: "Filter the feed by prompt text, tag or username as you type, with a short pause so it doesn’t search on every key." },
            { icon: Tags, title: "Tags and profiles", text: "Click a tag to see every prompt with it, or click a name to see that person’s profile." },
            { icon: Copy, title: "One-click copy", text: "Copy any prompt to paste straight into ChatGPT or Claude." },
          ],
        },
        {
          type: "gallery",
          items: [
            { image: promptopiaCreateImg, alt: "Promptopia create post form", caption: "Create Post: the same form is reused for editing." },
            { image: promptopiaProfileImg, alt: "Promptopia profile page with the user's prompts", caption: "My Profile: your own prompts, with Edit and Delete." },
          ],
        },
        {
          type: "features",
          title: "How it works",
          items: [
            { icon: Layers, title: "Pages and API in one app", text: "Next.js App Router pages for the screens, and API routes for the backend: create, read, update and delete prompts." },
            { icon: Database, title: "MongoDB with Mongoose", text: "Two models, User and Prompt. Each prompt stores its creator, so a profile is one query." },
            { icon: KeyRound, title: "NextAuth sessions", text: "Google sign-in through NextAuth. A new user is saved to the database on first sign-in, and their id is added to the session." },
          ],
        },
        {
          type: "columns",
          items: [
            { title: "What I learned", body: "Debugging taught me the most. An outdated Mongoose method made deletes fail silently, a missing return hid the Sign In button, and the search crashed when someone typed “c++”. Fixing each one meant reading the error, not guessing." },
            { title: "What’s next", body: "Add a “Try it” button that sends a prompt to an AI API and shows the answer" },
          ],
        },
      ],
    },
  },
  {
    slug: "poki-mall",
    title: "Poki Mall shopping app",
    tagline: "Product work · case study",
    kind: "Product work · Case study",
    summary:
      "An online shopping app for Japanese and Korean beauty and lifestyle products. As Product Manager, I led a team of 10 from requirements to launch.",
    tags: ["Product management", "Ecommerce", "Payments integration"],
    image: pokiImg,
    imageAlt: "Poki Mall shopping app screens on phones",
    readMoreLabel: "Read case study",
    detail: {
      intro:
        "Poki Mall is an online shopping app by Pocket Buy Inc., selling Japanese and Korean skin care, cosmetics and lifestyle products. I was the Product Manager, leading a team of designers, mobile and web developers through a new version of the app, from the first requirements to launch.",
      hero: { type: "image" },
      facts: [
        { label: "Role", value: "Product Manager" },
        { label: "When", value: "2021" },
        { label: "Company", value: "Pocket Buy Inc." },
        { label: "Team", value: "10 people: design, mobile & web" },
      ],
      sections: [
        {
          type: "features",
          title: "Highlights",
          items: [
            { icon: TrendingUp, title: "~30% revenue growth", text: "The new version of the app launched on schedule and helped grow revenue by about 30%." },
            { icon: Users, title: "Team of 10", text: "Led a designer and our mobile and web developers through the whole cycle, from requirements to release." },
            { icon: CreditCard, title: "Payment bug fixed in 2 weeks", text: "Tracked down a payment bug that had cost around $10,000, working with our developers and Moneris’ engineers." },
            { icon: LayoutDashboard, title: "Admin portal", text: "Specified a web portal so staff could update prices, photos and product details without a developer." },
          ],
        },
        {
          type: "columns",
          items: [
            {
              title: "What I did",
              body: [
                "Wrote the requirements, user stories and acceptance criteria for each feature, and managed the releases through launch.",
                "Designed a web-based admin portal for our internal staff to manage the product catalogue that feeds the shopping app.",
                "Led the investigation into a critical payment bug: read the Moneris API documentation with our developers, checked the request and response parameters, and took the hard questions to Moneris’ engineers.",
                "Wrote the specs and documentation that kept design and development on the same page, so less work had to be redone.",
              ],
            },
            {
              title: "What I learned",
              body: [
                "Clear acceptance criteria save time. When “done” is written down, designers and developers build the same thing.",
                "Reading API documentation is a real skill. The payment bug was hidden in the details of a request, not in the app’s screens.",
                "The best tools for staff are the ones that remove a step, like updating a price without waiting for a developer.",
                "Working this closely with developers is what made me want to write the code myself.",
              ],
            },
          ],
        },
        { type: "note", text: "App designs by Emily Huang, UX/UI designer." },
      ],
    },
  },
];

/* ---------- Smaller practice projects ---------- */

export type PracticeProject = { title: string; stack: string; href: string; cover: StaticImageData };

// The projects themselves live in public/practice/<folder>/index.html
export const practiceProjects: PracticeProject[] = [
  { title: "Todo App", stack: "React, localStorage", href: "/practice/todo/index.html", cover: todoCover },
  { title: "Tokyo Travel Guide", stack: "HTML, CSS", href: "/practice/tokyo/index.html", cover: tokyoCover },
  { title: "Google Homepage Clone", stack: "HTML, CSS", href: "/practice/google-clone/index.html", cover: googleCover },
  { title: "Passenger Counter", stack: "JavaScript", href: "/practice/passenger-counter/index.html", cover: counterCover },
  { title: "Digital Business Card", stack: "HTML, CSS", href: "/practice/business-card/index.html", cover: cardCover },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
