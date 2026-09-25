import { Fragment } from "react";

const WORDS = ["JAVASCRIPT", "REACT", "NEXT.JS", "TYPESCRIPT", "NESTJS", "EXPRESS", "POSTGRESQL", "MYSQL", "PRISMA", "TYPEORM", "DOCKER", "NETWORK", "SECURITY"];
export function MarqueeBand() {
  // rendered twice back to back so the -50% translateX loop is seamless
  const track = [...WORDS, ...WORDS];
  return (
    <div className="marquee-band">
      <div className="m-track">
        {track.map((w, i) => (
          <Fragment key={i}>
            <span>{w}</span>
            <span className="msep">/</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
