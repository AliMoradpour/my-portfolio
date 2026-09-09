export type RoadmapPhase = {
  status: "done" | "current" | "upcoming";
  statusLabel?: string; // shown as a badge only for done/current
  icon: "frontend" | "backend" | "security" | "ml";
  title: string;
  desc: string;
};

// Update `status` as you actually progress: "done" -> "current" -> "upcoming".
// Only one phase should realistically be "current" at a time.
export const roadmap: RoadmapPhase[] = [
  {
    status: "done",
    statusLabel: "COMPLETE",
    icon: "frontend",
    title: "Frontend Foundations",
    desc: "React, Next.js, TypeScript — the layer already shipped in production projects.",
  },
  {
    status: "current",
    statusLabel: "CURRENT",
    icon: "backend",
    title: "Backend & Databases",
    desc: "SQL fundamentals → NestJS 11 → TypeORM/PostgreSQL, via the project-manager build.",
  },
  {
    status: "upcoming",
    icon: "security",
    title: "Networking & Security Fundamentals",
    desc: "Deepening packet-level and systems knowledge beyond coursework.",
  },
  {
    status: "upcoming",
    icon: "ml",
    title: "Adversarial ML Specialization",
    desc: "The research direction I'm reading toward next.",
  },
];
