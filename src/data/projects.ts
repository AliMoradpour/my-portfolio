export type Project = {
  name: string;
  /** Optional Persian name shown alongside the English one, e.g. توسف */
  faName?: string;
  desc: string;
  badge: string;
  badgeVariant?: "default" | "accent";
  stack: string[];
  href: string;
  commit: string;
  year: string;
  /** two gradient stops used for the card's placeholder frame */
  colorFrom: string;
  colorTo: string;
};

// Add a new project by copying one of these objects. `commit` is decorative
// (a nod to it being a real shipped/tracked project) — put anything you like.
export const projects: Project[] = [
  {
    name: "CaseCobra",
    desc: "Custom product e-commerce storefront. // confirm one-line summary",
    badge: "FRONTEND",
    stack: ["Next.js", "Stripe"],
    href: "https://github.com/AliMoradpour",
    commit: "a3f9c21",
    year: "2023",
    colorFrom: "#1c2f4d",
    colorTo: "#0b1626",
  },
  {
    name: "BookingHotel",
    desc: "Hotel booking & reservation flow. // confirm one-line summary",
    badge: "FRONTEND",
    stack: ["React", "React Hook Form"],
    href: "https://github.com/AliMoradpour",
    commit: "7e2b8f4",
    year: "2023",
    colorFrom: "#233a2c",
    colorTo: "#0d1a13",
  },
  {
    name: "CartSaz",
    desc: "E-commerce cart / storefront builder. // confirm one-line summary",
    badge: "FRONTEND",
    stack: ["Next.js", "TypeScript"],
    href: "https://github.com/AliMoradpour",
    commit: "c19d0a6",
    year: "2024",
    colorFrom: "#3a2e1c",
    colorTo: "#1a140b",
  },
  {
    name: "NextShop",
    desc: "Next.js storefront project. // confirm one-line summary",
    badge: "FRONTEND",
    stack: ["Next.js"],
    href: "https://github.com/AliMoradpour",
    commit: "5f6a3e2",
    year: "2024",
    colorFrom: "#2c1c3a",
    colorTo: "#140b1a",
  },
  {
    name: "MJITO",
    desc: "A React frontend build. (exact scope unconfirmed — replace this line)",
    badge: "FRONTEND",
    stack: ["React"],
    href: "https://github.com/AliMoradpour",
    commit: "9b0c7d1",
    year: "2024",
    colorFrom: "#1c3a38",
    colorTo: "#0b1a19",
  },
  {
    name: "Tosof",
    faName: "توسف",
    desc: "A React frontend build. (exact scope unconfirmed — replace this line)",
    badge: "FRONTEND",
    stack: ["React", "TypeScript"],
    href: "https://github.com/AliMoradpour",
    commit: "2d8e4f9",
    year: "2024",
    colorFrom: "#3a1c26",
    colorTo: "#1a0b11",
  },
  {
    name: "Hesgarino",
    faName: "حسابگرینو",
    desc: 'Likely a calculator/accounting-style tool, going by the name (حساب — "account"). (unconfirmed)',
    badge: "FRONTEND",
    stack: ["React"],
    href: "https://github.com/AliMoradpour",
    commit: "e4a1b7c",
    year: "2024",
    colorFrom: "#1c2a3a",
    colorTo: "#0b131a",
  },
  {
    name: "project-manager",
    desc: "A project-management API — NestJS 11, TypeScript, TypeORM, PostgreSQL. Currently being built as the first real backend project.",
    badge: "FULL-STACK · IN PROGRESS",
    badgeVariant: "accent",
    stack: ["NestJS", "TypeORM", "PostgreSQL"],
    href: "https://github.com/AliMoradpour",
    commit: "f1c6d29",
    year: "2025",
    colorFrom: "#241c3a",
    colorTo: "#0e0b1a",
  },
  {
    name: "نقشه‌ی عمق",
    desc: '"Depth Map" — a PWA tracking my own learning roadmap toward Security Engineering, installable on iOS via Safari. The reason this site looks the way it does.',
    badge: "META",
    stack: ["React", "PWA"],
    href: "https://github.com/AliMoradpour",
    commit: "0aa77e5",
    year: "2025",
    colorFrom: "#123a34",
    colorTo: "#08201c",
  },
];
