import { PortfolioChrome } from "@/components/PortfolioChrome";
import { Hero } from "@/components/Hero";
import { MarqueeBand } from "@/components/MarqueeBand";
import { About } from "@/components/About";
import { StatsStrip } from "@/components/StatsStrip";
import { SkillSection } from "@/components/SkillSection";
import { AlsoFluentTags } from "@/components/AlsoFluentTags";
import { Statement } from "@/components/Statement";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { Roadmap } from "@/components/Roadmap";
import { Contact } from "@/components/Contact";
import { frontendSkills, backendSkills, securitySkills } from "@/data/skills";

export default function Home() {
  return (
    <PortfolioChrome>
      <Hero />
      <MarqueeBand />
      <About />
      <StatsStrip />

      <SkillSection
        id="frontend"
        dataLayer="02 · APPLICATION LAYER"
        eyebrowNumber="02"
        eyebrowLabel="APPLICATION LAYER"
        tag="SHIPPED"
        title="What I build with today"
        lede="The layer clients and users actually touch — interfaces, state, and the plumbing that keeps them fast and correct."
        skills={frontendSkills}
      />

      <SkillSection
        id="backend"
        dataLayer="03 · DATA LAYER"
        eyebrowNumber="03"
        eyebrowLabel="DATA LAYER"
        tag="IN PROGRESS"
        title="What I'm building underneath"
        lede="Going deeper on purpose — the layer that stores, relates, and protects the data the interface only shows."
        skills={backendSkills}
      />

      <SkillSection
        id="security"
        dataLayer="04 · SECURITY LAYER"
        eyebrowNumber="04"
        eyebrowLabel="SECURITY LAYER"
        tag="DESCENDING"
        title="Where I'm headed next"
        lede="The layer I was curious about before I ever shipped a UI — now the direction, not just a side interest."
        skills={securitySkills}
      >
        <div className="security-portrait-wrap" id="securityPortraitWrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/security-portrait.jpg" alt="" />
          {/* eslint-disable-next-line react/jsx-no-comment-textnodes -- intentional "// caption" design text, not a stray comment */}
          <div className="sp-cap">// layer 04, in progress</div>
        </div>
        <AlsoFluentTags />
      </SkillSection>

      <Statement />
      <ProjectsGallery />
      <Roadmap />
      <Contact />
    </PortfolioChrome>
  );
}
