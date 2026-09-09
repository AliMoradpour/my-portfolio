import { Skill } from "@/data/skills";
import { TechIcon } from "./icons";

export function SkillSection({
  id,
  dataLayer,
  eyebrowNumber,
  eyebrowLabel,
  tag,
  title,
  lede,
  skills,
  children,
}: {
  id: string;
  dataLayer: string;
  eyebrowNumber: string;
  eyebrowLabel: string;
  tag: string;
  title: string;
  lede: string;
  skills: Skill[];
  children?: React.ReactNode;
}) {
  return (
    <section id={id} data-layer={dataLayer}>
      <p className="layer-eyebrow">
        {eyebrowNumber} / {eyebrowLabel} <span className="tag">{tag}</span>
      </p>
      <h2 className="section-title">{title}</h2>
      <p className="section-lede">{lede}</p>
      <div className="strata">
        {skills.map((s) => (
          <div className="stratum" key={s.name}>
            <div className="s-row">
              <TechIcon name={s.icon} className="s-glyph-icon" />
              <span className="s-name">{s.name}</span>
            </div>
            <span className="s-desc">{s.desc}</span>
          </div>
        ))}
      </div>
      {children}
    </section>
  );
}
