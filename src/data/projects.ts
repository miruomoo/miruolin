export interface Project {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  github?: string;
  closedSource?: boolean;
  live?: string;
  demo?: {
    src: string;
    poster: string;
    width: number;
    height: number;
  };
}

export const projects: Project[] = [
  {
    name: "condobase",
    tagline: "Condo data and review platform for renters",
    description:
      "Searchable condo profiles for downtown Toronto, side-by-side comparisons of rents and ratings, and a review submission flow for renters.",
    tech: ["Next.js", "TypeScript", "Supabase"],
    live: "https://condobase.vercel.app",
    demo: {
      src: "/videos/condobase-demo.mp4",
      poster: "/videos/condobase-demo.webp",
      width: 1152,
      height: 618,
    },
  },
  {
    name: "RBC TechPulse",
    tagline: "Capstone project commissioned by RBC",
    description:
      "A GenAI tool for researching technology trends, aggregating insights from various sources and providing actionable recommendations.",
    tech: ["TypeScript", "React", "Python", "OpenAI API"],
    closedSource: true,
  },
  {
    name: "Course Outline Manager",
    tagline: "CRUD tool for Western's ECE department",
    description:
      "Web application allowing professors and teaching assistants to edit and manage course outlines more easily.",
    tech: ["React", "JavaScript", "Node.js", "MongoDB"],
    github: "https://github.com/miruomoo/Course-Outline-Manager",
    // live: "#",
  },
];
