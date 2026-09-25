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
  { icon: "GSAP", name: "GSAP", desc: "Scroll-driven animation and ScrollTrigger-based motion design." },
  { icon: "TanStack Query", name: "TANSTACK QUERY", desc: "Server-state caching, mutations, and sync with the backend." },
  { icon: "React Router", name: "REACT ROUTER", desc: "Client-side navigation for multi-view application flows." },
];

export const backendSkills: Skill[] = [
  { icon: "SQL", name: "SQL", desc: "JOINs and relational fundamentals, practiced hands-on in pgAdmin 4." },
  { icon: "PostgreSQL", name: "POSTGRESQL", desc: "Schema design and querying as the foundation before frameworks." },
  { icon: "MySQL", name: "MYSQL", desc: "Relational database design and querying across engines." },
  { icon: "NestJS", name: "NESTJS", desc: "Structured, typed backend services on top of Node.js." },
  { icon: "Express", name: "EXPRESS", desc: "Lightweight, unopinionated routing and middleware for Node.js APIs." },
  { icon: "TypeORM", name: "TYPEORM", desc: "Mapping the SQL underneath to a typed application layer." },
  { icon: "Prisma", name: "PRISMA", desc: "Type-safe schema modeling, migrations, and query building." },
  { icon: "Docker", name: "DOCKER", desc: "Containerized services for consistent local and production environments." },
  { icon: "Networking", name: "NETWORKING & SECURITY", desc: "Network behavior analysis and defense against network-based attacks." },
];

export const securitySkills: Skill[] = [
  { icon: "Network+", name: "NETWORK+", desc: "Vendor-neutral networking fundamentals — protocols, topologies, troubleshooting." },
  { icon: "Security+", name: "SECURITY+", desc: "Core security concepts — threats, cryptography, access control, and risk management." },
  { icon: "Linux", name: "LINUX (LPIC-1)", desc: "System administration fundamentals — shell, filesystems, and process management." },
  { icon: "Monitoring", name: "MONITORING", desc: "Observing system and network behavior to detect anomalies and intrusions." },
  { icon: "Adversarial ML", name: "ADVERSARIAL ML", desc: "The specialization I'm reading toward for a Security Engineering Master's." },
];

export const alsoFluentIn: string[] = [
  "JavaScript", "Python", "Java", "C", "C++", "C#", "Git",
  "Video editing", "Photography", "Marketing",
];
