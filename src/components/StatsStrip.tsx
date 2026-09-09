import { profile } from "@/data/profile";

export function StatsStrip() {
  return (
    <div className="stats-strip">
      {profile.stats.map((s) => (
        <div className="stat" key={s.label}>
          <div className="stat-num" data-count={s.count}>
            {s.count}
          </div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
