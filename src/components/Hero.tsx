import { profile } from "@/data/profile";
import { TechIcon } from "./icons";

export function Hero() {
  const { hero } = profile;
  return (
    <section className="hero" id="hero" data-layer="SURFACE">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-portrait" id="heroPortrait" src="/images/hero-portrait.jpg" alt="" />
      <div className="hero-video-overlay" />

      <p className="eyebrow reveal-line">
        <span>{hero.eyebrow}</span>
      </p>
      <h1 className="hero-title">
        <div className="reveal-line">
          <span>
            {hero.titleLine1Plain}
            <span className="hl">{hero.titleLine1Highlight}</span>
          </span>
        </div>
        <div className="reveal-line">
          <span>
            {hero.titleLine2Plain}
            <span className="hl-alt">{hero.titleLine2Highlight}</span>
          </span>
        </div>
      </h1>
      <p className="hero-sub">{hero.sub}</p>

      <div className="hero-meta">
        <a href="https://github.com/AliMoradpour" target="_blank" rel="noopener noreferrer">
          <TechIcon name="GitHub" className="link-icon" />
          GITHUB<span className="fn">01</span>
        </a>
        <a href="https://alimoradpour.vercel.app" target="_blank" rel="noopener noreferrer">
          <TechIcon name="ExternalLink" className="link-icon" />
          CURRENT SITE<span className="fn">02</span>
        </a>
        <a href="#contact">
          <TechIcon name="Mail" className="link-icon" />
          CONTACT<span className="fn">03</span>
        </a>
      </div>

      <div className="scroll-cue">
        <div className="scroll-cue-line" />
        <span>SCROLL TO DESCEND</span>
      </div>
    </section>
  );
}
