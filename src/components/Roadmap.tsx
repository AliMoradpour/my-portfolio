import { roadmap } from "@/data/roadmap";

const PHASE_ICON_PATHS: Record<string, string> = {
  frontend: '<path d="M8 6 3 12l5 6M16 6l5 6-5 6"/>',
  backend:
    '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"/>',
  security: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/>',
  ml: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/>',
};

export function Roadmap() {
  return (
    <section id="roadmap" data-layer="THE DIVE PLAN">
      <p className="layer-eyebrow">
        THE DIVE PLAN <span className="tag">FROM نقشه‌ی عمق</span>
      </p>
      <h2 className="section-title">Four phases, one direction</h2>
      <p className="section-lede">The route this site is narrating, phase by phase.</p>
      <div className="roadmap-list">
        {roadmap.map((phase, i) => (
          <div className={`r-node ${phase.status}`} key={phase.title}>
            <span className="r-index">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <div className="r-title">
                <svg
                  className="r-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  dangerouslySetInnerHTML={{ __html: PHASE_ICON_PATHS[phase.icon] }}
                />
                {phase.title}
                {phase.statusLabel && <span className="r-status">{phase.statusLabel}</span>}
              </div>
              <p className="r-desc">{phase.desc}</p>
            </div>
          </div>
        ))}
      </div>
      {/* eslint-disable-next-line react/jsx-no-comment-textnodes -- intentional "// caption" design text, not a stray comment */}
      <p className="roadmap-note">// phases mapped from نقشه‌ی عمق — swap in your real wording if it differs.</p>
    </section>
  );
}
