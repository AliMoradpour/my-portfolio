export type Project = {
  name: string;
  /** Optional Persian name shown alongside the English one, e.g. توسف */
  faName?: string;
  desc: string;
  badge: string;
  badgeVariant?: "default" | "accent";
  stack: string[];
  href?: string;
  commit?: string;
  year: string;
  /** two gradient stops used for the card's placeholder frame */
  colorFrom: string;
  colorTo: string;
};

// Add a new project by copying one of these objects. `commit` is decorative
// (a nod to it being a real shipped/tracked project) — put anything you like.
export const projects: Project[] = [
  {
    name: "Tosof",
    faName: "توساف",
    desc: "Built the frontend and backend for the new version of the Tosof platform, including course pages, a blog, and tools for managing content and downloads.",
    badge: "FULLSTACK",
    badgeVariant: "accent",
    stack: ["Next.js", "TypeScript", "NestJS", "Prisma"],
    year: "2026",
    colorFrom: "#3a1c26",
    colorTo: "#1a0b11",
  },
  {
    name: "Rudi",
    faName: "رودی",
    desc: "Built a mobile-first web app, an admin dashboard, and the backend API that powers both.",
    badge: "FULLSTACK",
    badgeVariant: "accent",
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma"],
    year: "2026",
    colorFrom: "#15383d",
    colorTo: "#0a1926",
  },
  {
    name: "CaseCobra",
    desc: "Full-Stack Custom Phone Case Store",
    badge: "FRONTEND",
    stack: [
      "Typescript",
      "Next.js",
      "Stripe",
      "Framer Motion",
      "Tanstack Query",
      "Tailwind + Shadcn",
      "Postgresql + Prisma",
    ],
    href: "https://github.com/AliMoradpour/caseCobra-next-e-commerce-",
    commit: "a3f9c21",
    year: "2023",
    colorFrom: "#1c2f4d",
    colorTo: "#0b1626",
  },
  {
    name: "BookingHotel",
    desc: "Hotel Booking App",
    badge: "FRONTEND",
    stack: ["React", "React Leaflet", "React Hook Form"],
    href: "https://github.com/AliMoradpour/BookingHotel",
    commit: "7e2b8f4",
    year: "2023",
    colorFrom: "#233a2c",
    colorTo: "#0d1a13",
  },
  {
    name: "CartSaz",
    desc: "Modern E-Commerce Landing Page",
    badge: "FRONTEND",
    stack: ["React.js", "TypeScript", "Framer Motion"],
    href: "https://github.com/AliMoradpour/cartSaz",
    commit: "c19d0a6",
    year: "2024",
    colorFrom: "#3a2e1c",
    colorTo: "#1a140b",
  },
  {
    name: "NextShop",
    desc: "E-Commerce Storefront",
    badge: "FRONTEND",
    stack: ["Next.js"],
    href: "https://github.com/AliMoradpour/NextShop",
    commit: "5f6a3e2",
    year: "2024",
    colorFrom: "#2c1c3a",
    colorTo: "#140b1a",
  },
  {
    name: "Hesgarino",
    faName: "حسگرینو",
    desc: "Health Dashboard Platform",
    badge: "FRONTEND",
    stack: ["React", "Redux-toolkit", "Tailwindcss"],
    href: "https://github.com/AliMoradpour/Physiotherapy",
    commit: "e4a1b7c",
    year: "2024",
    colorFrom: "#1c2a3a",
    colorTo: "#0b131a",
  },
  {
    name: "MJITO",
    desc: "Animated Café Landing Page",
    badge: "FRONTEND",
    stack: ["React", "GSAP", "Tailwindcss"],
    href: "https://github.com/AliMoradpour/mojito-landing-page",
    commit: "9b0c7d1",
    year: "2025",
    colorFrom: "#1c3a38",
    colorTo: "#0b1a19",
  },
  {
    name: "Freelancer Platform",
    desc: "A full-stack, two-sided freelance marketplace",
    badge: "FRONTEND",
    stack: ["React", "Typescript", "Tailwindcss", "RHF"],
    href: "https://github.com/AliMoradpour/freelancering-app",
    commit: "9b0c7d1",
    year: "2026",
    colorFrom: "#3a1c1c",
    colorTo: "#352c02",
  },
  {
    name: "Ecommerce Backend",
    desc: "A modular e-commerce backend API built with NestJS and TypeScript",
    badge: "BACKEND",
    badgeVariant: "accent",
    stack: ["NestJS", "TypeORM", "MySQL"],
    href: "https://github.com/AliMoradpour/ecommerce-backend",
    commit: "f1c6d29",
    year: "2025",
    colorFrom: "#160051",
    colorTo: "#2f206d",
  },
  {
    name: "Techno Shop",
    faName: "تکنوشاپ",
    desc: "A Next.js e-commerce storefront for electronics with Prisma and NextAuth.",
    badge: "FULLSTACK",
    stack: ["Next.js", "TypeScript", "Prisma"],
    href: "https://github.com/AliMoradpour/techno-shop",
    commit: "93e83ef",
    year: "2026",
    colorFrom: "#052e2b",
    colorTo: "#0a4a44",
  },
  {
    name: "Traction",
    desc: "A calm-focused task and goal app with an Expo/React Native client and a NestJS + Prisma backend.",
    badge: "VIBE CODED",
    stack: ["React Native", "Expo", "NestJS"],
    href: "https://github.com/AliMoradpour/Traction",
    commit: "af39eba",
    year: "2026",
    colorFrom: "#0a1128",
    colorTo: "#1b2a4a",
  },
];
