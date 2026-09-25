export type RoadmapPhase = {
  id: string;
  status: "done" | "current" | "upcoming";
  statusLabel?: string; // shown as a badge only for done/current
  icon: "frontend" | "backend" | "security" | "ml";
  title: string;
  desc: string;
};

// Update `status` as you actually progress: "done" -> "current" -> "upcoming".
// Only one phase should realistically be "current" at a time.
//
// This is a 4-stage *view* of the underlying 6-phase roadmap: the
// "Backend & Databases" stage consolidates SQL -> PostgreSQL -> NestJS ->
// TypeORM into one narrative beat, since they're sequential parts of the
// same skill layer. If you ever want to show all six as separate nodes
// instead of grouped, split that entry back into four.
export const roadmap: RoadmapPhase[] = [
  {
    id: "frontend",
    status: "done",
    statusLabel: "COMPLETE",
    icon: "frontend",
    title: "Frontend",
    desc: "React, Next.js, TypeScript — the layer already shipped in production projects.",
  },
  {
    id: "backend-databases",
    status: "current",
    statusLabel: "CURRENT",
    icon: "backend",
    title: "Backend & Databases",
    desc: "SQL fundamentals → NestJS → TypeORM/PostgreSQL, via the project-manager build.",
  },
  {
    id: "networking-security",
    status: "upcoming",
    icon: "security",
    title: "Networking & Security Fundamentals",
    desc: "Network+, Security+, LPIC-1, and monitoring — deepening packet-level and systems knowledge beyond coursework.",
  },
  {
    id: "ai-engineer",
    status: "upcoming",
    icon: "ml",
    title: "AI Engineer",
    desc: "Bachelor's thesis on ML-based network attack detection already defended; going deeper into full AI engineering next.",
  },
];