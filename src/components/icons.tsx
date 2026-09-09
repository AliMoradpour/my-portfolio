// Shared icon system used by SkillSection, ProjectsGallery, the "also fluent
// in" tags, and the contact links — one source of truth so a given name (e.g.
// "React") always gets the same icon everywhere it appears.
//
// IMPORTANT: every class name below was checked against the real
// devicon.json + compiled devicon.min.css (not guessed). A few real gotchas
// that bit us in testing, kept here as a note so they don't get reintroduced:
//   - "devicon-nextjs-original" does NOT exist as a font glyph — only
//     "-plain" does.
//   - "devicon-stripe-original" does not exist at all in devicon.
//   - GitHub's and Next.js's ".colored" variants render pure black, which is
//     invisible on this dark theme — so those two intentionally use the
//     uncoloured class and inherit currentColor instead.

type IconMap = Record<string, string>;

/** name -> real devicon class (verified to have an actual font glyph) */
const DEVICON_MAP: IconMap = {
  React: "devicon-react-original colored",
  "Next.js": "devicon-nextjs-plain",
  TypeScript: "devicon-typescript-plain colored",
  PostgreSQL: "devicon-postgresql-plain colored",
  NestJS: "devicon-nestjs-plain colored",
  "React Router": "devicon-reactrouter-plain colored",
  GitHub: "devicon-github-original",
  JavaScript: "devicon-javascript-plain colored",
  Python: "devicon-python-plain colored",
  Java: "devicon-java-plain colored",
  C: "devicon-c-plain colored",
  "C++": "devicon-cplusplus-plain colored",
  "C#": "devicon-csharp-plain colored",
  Dart: "devicon-dart-plain colored",
  Git: "devicon-git-plain colored",
};

/** name -> raw <path>/<circle>/etc content for an inline SVG (devicon has no entry) */
const CUSTOM_ICONS: IconMap = {
  SQL: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"/>',
  "React Hook Form": '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 11l2 2 4.5-4.5M8 16h6"/>',
  "TanStack Query": '<path d="M21 12a9 9 0 11-3-6.7M21 3v6h-6"/>',
  TypeORM: '<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="13" width="7" height="7" rx="1"/><path d="M10 7.5h4a3 3 0 013 3v3"/>',
  Networking: '<path d="M4.5 13a11 11 0 0115 0M7.8 16.3a6.4 6.4 0 018.4 0"/><circle cx="12" cy="19.5" r="1.2"/>',
  Cisco: '<circle cx="5" cy="6" r="2.1"/><circle cx="19" cy="6" r="2.1"/><circle cx="12" cy="19" r="2.1"/><path d="M6.7 7.3L11 17.3M17.3 7.3L13 17.3M7.1 6h9.8"/>',
  "Adversarial ML": '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/>',
  PWA: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M9 6.5h6M9.5 12l2.5 2.5 2.5-2.5M12 10v4"/>',
  Stripe: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>',
  "Video editing": '<path d="M4 8l1.3-3.5h3L7 8M9.3 8l1.3-3.5h3L12.3 8M14.6 8l1.3-3.5h3L17.6 8"/><rect x="3" y="8" width="18" height="12" rx="1"/>',
  Photography: '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="14" r="3.4"/>',
  Marketing: '<path d="M3 10.5v3a1.7 1.7 0 001.7 1.7h1L9 20V5l-3.3 4.8h-1A1.7 1.7 0 003 10.5z"/><path d="M13 7.8a5 5 0 010 8.4M16 4.8a9 9 0 010 14.4"/>',
  ExternalLink: '<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><path d="M15 3h6v6M10 14L21 3"/>',
  Mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2.5 6.2l9.5 7 9.5-7"/>',
};

/** Fallback used only if a name isn't covered by either map above. */
const FALLBACK_CIRCLE = '<circle cx="12" cy="12" r="9"/>';

export function hasIcon(name: string): boolean {
  return Boolean(DEVICON_MAP[name] || CUSTOM_ICONS[name]);
}

export function TechIcon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const deviconClass = DEVICON_MAP[name];
  if (deviconClass) {
    return <i className={`${className} ${deviconClass}`} aria-hidden="true" />;
  }
  const customPath = CUSTOM_ICONS[name] ?? FALLBACK_CIRCLE;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: customPath }}
    />
  );
}
