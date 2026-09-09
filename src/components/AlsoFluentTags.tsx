import { alsoFluentIn } from "@/data/skills";
import { TechIcon } from "./icons";

export function AlsoFluentTags() {
  return (
    <div className="also-fluent">
      <p className="af-label">ALSO IN THE TOOLBOX — LANGUAGES &amp; ADJACENT SKILLS</p>
      <div className="af-tags">
        {alsoFluentIn.map((name) => (
          <span key={name}>
            <TechIcon name={name} className="af-icon" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
