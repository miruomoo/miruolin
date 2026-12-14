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
    tagline: "Currently building",
    description:
      "Data platform for renters to leave honest reviews on Toronto condos, with metrics for rent pricing and quality. Working on aggregrating reviews from various data sources.",
    tech: ["Next.js", "TypeScript", "Supabase"],
    live: "https://condobase.fyi",
    demo: {
      src: "/videos/condobase-demo.mp4",
      poster: "/videos/condobase-demo.webp",
      width: 1152,
      height: 618,
    },
  },
  {
    name: "RBC TechPulse",
    tagline: "Commisioned by RBC in 2024",
    description:
      "A GenAI tool for researching technology trends, aggregating insights from various sources and providing actionable recommendations.",
    tech: ["TypeScript", "React", "Python", "OpenAI API"],
    closedSource: true,
  },
  {
    name: "Course Outline Manager",
    tagline: "Built for Western ECE in 2022 (Pre-LLM)",
    description:
      "Web application allowing professors and teaching assistants to edit and manage course outlines more easily.",
    tech: ["React", "JavaScript", "Node.js", "MongoDB"],
    github: "https://github.com/miruomoo/Course-Outline-Manager",
    // live: "#",
  },
];
