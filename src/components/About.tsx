import { profile } from "@/data/profile";

export function About() {
  const { about } = profile;
  return (
    <section id="about" data-layer="01 · UI LAYER">
      <div className="portrait-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img id="portraitImg" src="/images/portrait.jpg" alt="Ali Moradpour" />
      </div>
      <div className="about-body">
        <p className="layer-eyebrow">
          {about.eyebrow} <span className="tag">{about.tag}</span>
        </p>
        <h2 className="section-title">{about.title}</h2>
        {about.paragraphs.map((p, i) => (
          <p key={i}>{renderWithGithubLink(p)}</p>
        ))}
        <div className="fact-row">
          {about.facts.map((f) => (
            <div key={f.label}>
              <span className="fk">{f.label}</span>
              <span className="fv">{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Edit the paragraph text in src/data/profile.ts, not here — this just makes
// sure the word "GitHub" (if present) always links out, wherever it appears.
function renderWithGithubLink(text: string) {
  const parts = text.split("GitHub");
  if (parts.length === 1) return text;
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <a
          href="https://github.com/AliMoradpour"
          target="_blank"
          rel="noopener noreferrer"
          style={{ borderBottom: "1px solid var(--muted-700)" }}
        >
          GitHub ↗
        </a>
      )}
    </span>
  ));
}
