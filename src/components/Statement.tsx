import { profile } from "@/data/profile";

// Renders profile.statement.text, turning {hl}...{/hl} into a highlighted span.
export function Statement() {
  const parts = profile.statement.text.split(/(\{hl\}.*?\{\/hl\})/g);
  return (
    <div className="statement">
      <p>
        {parts.map((part, i) => {
          const m = part.match(/^\{hl\}(.*)\{\/hl\}$/);
          return m ? (
            <span className="hl" key={i}>
              {m[1]}
            </span>
          ) : (
            <span key={i}>{part}</span>
          );
        })}
      </p>
    </div>
  );
}
