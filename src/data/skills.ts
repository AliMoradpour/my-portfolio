// Each skill's "icon" key must match either a real logo in ICON_MAP or a
// hand-drawn one in CUSTOM_ICONS (see src/components/icons.tsx). Adding a new
// skill with a name not covered by either falls back to a plain circle glyph —
// so if you add something new, add its icon too for full visual harmony.

export type Skill = {
  icon: string;
  name: string;
  desc: string;
};

export const frontendSkills: Skill[] = [
  { icon: "React", name: "REACT", desc: "Component architecture, hooks, performance-conscious rendering." },
  { icon: "Next.js", name: "NEXT.JS", desc: "Routing, rendering strategies, deployment on Vercel." },
  { icon: "TypeScript", name: "TYPESCRIPT", desc: "Typed components, APIs, and shared contracts across a codebase." },
  { icon: "React Hook Form", name: "REACT HOOK FORM", desc: "Validated, resilient forms — including OTP-based auth flows." },
  { icon: "TanStack Query", name: "TANSTACK QUERY", desc: "Server-state caching, mutations, and sync with the backend." },
  { icon: "React Router", name: "REACT ROUTER", desc: "Client-side navigation for multi-view application flows." },
];

export const backendSkills: Skill[] = [
  { icon: "SQL", name: "SQL", desc: "JOINs and relational fundamentals, practiced hands-on in pgAdmin 4." },
  { icon: "PostgreSQL", name: "POSTGRESQL", desc: "Schema design and querying as the foundation before frameworks." },
  { icon: "NestJS", name: "NESTJS 11", desc: "Structured, typed backend services on top of Node.js." },
  { icon: "TypeORM", name: "TYPEORM", desc: "Mapping the SQL underneath to a typed application layer." },
];

export const securitySkills: Skill[] = [
  { icon: "Networking", name: "NETWORKING FUNDAMENTALS", desc: "Packet analysis and network behaviour, studied since long before frontend work." },
  { icon: "Cisco", name: "CISCO PACKET TRACER", desc: "Network simulation coursework — building and breaking topologies." },
  { icon: "Adversarial ML", name: "ADVERSARIAL ML", desc: "The specialization I'm reading toward for a Security Engineering Master's." },
];

export const alsoFluentIn: string[] = [
  "JavaScript", "Python", "Java", "C", "C++", "C#", "Dart", "Git",
  "Video editing", "Photography", "Marketing",
];
