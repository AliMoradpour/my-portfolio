import { projects } from "@/data/projects";
import { TechIcon, hasIcon } from "./icons";

export function ProjectsGallery() {
  return (
    <section id="projects" data-layer="ARTIFACTS">
      <p className="layer-eyebrow">
        ARTIFACTS RECOVERED <span className="tag">FROM EVERY LAYER</span>
      </p>
      <h2 className="section-title">Selected projects</h2>
      <p className="section-lede">
        Scroll to explore frontend, backend, and full-stack work.
      </p>
      <div className="projects-viewport">
        <div className="projects-track" id="projectsTrack">
          {projects.map((p) => (
            <article
              className="p-card"
              key={p.name}
              style={
                {
                  "--f1": p.colorFrom,
                  "--f2": p.colorTo,
                  ...(p.badgeVariant === "accent"
                    ? { borderColor: "rgba(124,108,255,0.35)" }
                    : {}),
                } as React.CSSProperties
              }
            >
              <div className="p-frame">
                <div className="dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="commit">
                  {p.commit ? `${p.commit} · ` : ""}{p.year}
                </span>
              </div>
              <span
                className="p-badge"
                style={
                  p.badgeVariant === "accent"
                    ? { color: "var(--pulse-300)", borderColor: "var(--pulse-500)" }
                    : undefined
                }
              >
                {p.badge}
              </span>
              <h3 className="p-name">
                {p.faName ? (
                  <>
                    <span className="fa">{p.faName}</span>{" "}
                    <span style={{ color: "var(--muted-500)", fontSize: 14 }}>/ {p.name}</span>
                  </>
                ) : /[\u0600-\u06FF]/.test(p.name) ? (
                  <span className="fa">{p.name}</span>
                ) : (
                  p.name
                )}
              </h3>
              <p className="p-desc">{p.desc}</p>
              <div className="p-stack">
                {p.stack.map((t) => (
                  <span key={t}>
                    {hasIcon(t) && <TechIcon name={t} className="p-stack-icon" />}
                    {t}
                  </span>
                ))}
              </div>
              {p.href && (
                <a className="p-link" href={p.href} target="_blank" rel="noopener noreferrer">
                  <span>View source</span>
                  <span>↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
