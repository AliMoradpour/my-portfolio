"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundCanvas } from "./BackgroundCanvas";
import { CustomCursor } from "./CustomCursor";

const MAX_DEPTH = 280;

export function PortfolioChrome({ children }: { children: React.ReactNode }) {
  const layerNameRef = useRef<HTMLSpanElement>(null);
  const depthValRef = useRef<HTMLSpanElement>(null);
  const gaugeRef = useRef<HTMLDivElement>(null);
  const gaugeFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width:861px) and (pointer:fine)").matches;
    const gaugeEl = gaugeRef.current;

    // If anything below throws, fall back to a fully visible, fully
    // reachable static page rather than leaving content half-hidden.
    let ctx: gsap.Context | undefined;
    let gaugeRaf = 0;
    let refreshDebounce: ReturnType<typeof setTimeout> | undefined;
    let resizeObserver: ResizeObserver | undefined;
    const debouncedRefresh = () => {
      clearTimeout(refreshDebounce);
      refreshDebounce = setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    try {
      ctx = gsap.context(() => {
        // Capture this FIRST, before anything below can mutate the DOM.
        // Specifically: GSAP's pin:true (used later for the horizontal
        // project gallery) wraps the pinned element in a new spacer <div>,
        // which breaks its direct main > section relationship — so if this
        // query ran AFTER that pin was created, it would silently lose the
        // Projects section entirely from the gauge (this is exactly what
        // happened — verified by inspecting the DOM at the broken scroll
        // position). gsap.utils.toArray snapshots real element references
        // now, so later DOM restructuring around them doesn't matter.
        const sections = gsap.utils.toArray<HTMLElement>("main > section");

        // ---------- shared gauge state ----------
        // Declared here (before the pin below) so the pin's own trigger can
        // feed directly into sectionProgress — see the note on BUG 4 further
        // down for why that matters specifically for the Projects section.
        const sectionProgress = new Array(sections.length).fill(0);
        let targetProgress = 0;
        let shownProgress = 0;
        let activeIndex = 0;
        const nodes: HTMLButtonElement[] = [];
        const projectsIndex = sections.findIndex((s) => s.id === "projects");

        function setActive(newIndex: number) {
          if (newIndex === activeIndex && nodes[newIndex]?.classList.contains("active")) return;
          activeIndex = newIndex;
          nodes.forEach((n, i) => {
            n.classList.toggle("active", i === activeIndex);
            n.setAttribute("aria-current", i === activeIndex ? "true" : "false");
          });
          if (layerNameRef.current) layerNameRef.current.textContent = sections[activeIndex]?.dataset.layer || "";
        }

        function recompute() {
          const sum = sectionProgress.reduce((a, b) => a + b, 0);
          targetProgress = Math.min(1, sum / Math.max(1, sections.length - 1));

          // Active = whichever section is most clearly "mid-transition"
          // (progress strictly between 0 and 1, closest to its own midpoint).
          let bestIdx = -1;
          let bestDist = Infinity;
          sectionProgress.forEach((p, i) => {
            if (p > 0 && p < 1) {
              const d = Math.abs(p - 0.5);
              if (d < bestDist) {
                bestDist = d;
                bestIdx = i;
              }
            }
          });
          if (bestIdx === -1) {
            const firstUnfinished = sectionProgress.findIndex((p) => p < 1);
            bestIdx = firstUnfinished === -1 ? sections.length - 1 : firstUnfinished;
          }
          setActive(bestIdx);
        }

        // ---------- text reveal on load/scroll ----------
        document.querySelectorAll(".reveal-line > *").forEach((el) => {
          gsap.to(el, {
            y: "0%",
            duration: reduceMotion ? 0.01 : 1.3,
            ease: "expo.out",
            delay: 0.15,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // ---------- stats counter ----------
        document.querySelectorAll<HTMLElement>(".stat-num").forEach((el) => {
          const target = parseInt(el.dataset.count || "0", 10);
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter() {
              if (reduceMotion) {
                el.textContent = String(target);
                return;
              }
              const obj = { val: 0 };
              gsap.to(obj, {
                val: target,
                duration: 1.5,
                ease: "power2.out",
                onUpdate() {
                  el.textContent = String(Math.floor(obj.val));
                },
              });
            },
          });
        });

        // ---------- stratum reveal (icon + underline fill) ----------
        document.querySelectorAll(".stratum").forEach((el) => {
          if (reduceMotion) {
            el.classList.add("in-view");
          } else {
            ScrollTrigger.create({
              trigger: el,
              start: "top 87%",
              once: true,
              onEnter: () => el.classList.add("in-view"),
            });
          }
        });

        // ---------- security accent portrait reveal ----------
        const spWrap = document.getElementById("securityPortraitWrap");
        if (spWrap) {
          if (reduceMotion) {
            spWrap.classList.add("in-view");
          } else {
            ScrollTrigger.create({
              trigger: spWrap,
              start: "top 85%",
              once: true,
              onEnter: () => spWrap.classList.add("in-view"),
            });
          }
        }

        // ---------- hero portrait: scroll-reactive parallax ----------
        if (!reduceMotion) {
          gsap.to("#heroPortrait", {
            yPercent: 14,
            scale: 1.06,
            ease: "none",
            scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 },
          });
        }

        // ---------- horizontal project scroll (desktop only) ----------
        //
        // BUG 4 (found by measuring — a sustained ~20% range of scroll where
        // the gauge said "Roadmap" while the user was still looking at the
        // pinned Projects gallery, not a brief blip): a plain per-section
        // trigger measures a section's progress against its own "natural"
        // pre-pin height. But GSAP's pin wraps it in a spacer sized for the
        // FULL pin+scrub duration, which is usually much longer than that
        // natural height (it depends on how wide the gallery track is). So a
        // naive trigger for this section reports "fully passed" (progress=1)
        // long before the user has actually scrolled through the real,
        // pin-extended duration — handing the gauge to the next section too
        // early. Fixed by sourcing this section's progress from the pin's
        // OWN trigger below, which already knows the true duration (it's the
        // one that defines it), instead of a separately-measured guess.
        if (isDesktop && projectsIndex !== -1) {
          const track = document.getElementById("projectsTrack");
          const projectsSection = sections[projectsIndex];
          if (track && projectsSection) {
            gsap.to(track, {
              x: () => -(track.scrollWidth - projectsSection.clientWidth + 90),
              ease: "none",
              scrollTrigger: {
                trigger: projectsSection,
                pin: true,
                scrub: 1.4,
                end: () => "+=" + (track.scrollWidth - window.innerWidth + 400),
                invalidateOnRefresh: true,
                onUpdate(self) {
                  sectionProgress[projectsIndex] = self.progress;
                  recompute();
                },
              },
            });
          }
        }

        // ---------- depth gauge nodes ----------
        sections.forEach((sec, i) => {
          const label = sec.dataset.layer || "";
          if (!gaugeEl) return;
          const node = document.createElement("button");
          node.type = "button";
          node.className = "gauge-node";
          node.style.top = (i / (sections.length - 1)) * 100 + "%";
          node.setAttribute("aria-label", `Jump to ${label || "section " + (i + 1)}`);
          const labelEl = document.createElement("span");
          labelEl.className = "g-label";
          labelEl.textContent = label;
          node.appendChild(labelEl);
          node.addEventListener("click", () =>
            sec.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" })
          );
          gaugeEl.appendChild(node);
          nodes.push(node);
        });

        // ---------- per-section progress (everyone except the pinned
        // Projects section on desktop, which is fed by the pin above) ----------
        sections.forEach((sec, i) => {
          if (isDesktop && i === projectsIndex) return; // handled by the pin's own trigger
          ScrollTrigger.create({
            trigger: sec,
            start: "top bottom",
            end: "bottom top",
            onUpdate(self) {
              sectionProgress[i] = self.progress;
              recompute();
            },
          });
        });

        (function gaugeLoop() {
          shownProgress += (targetProgress - shownProgress) * (reduceMotion ? 1 : 0.12);
          if (gaugeFillRef.current) gaugeFillRef.current.style.height = shownProgress * 100 + "%";
          if (depthValRef.current) depthValRef.current.textContent = (shownProgress * MAX_DEPTH).toFixed(1) + "m";
          gaugeRaf = requestAnimationFrame(gaugeLoop);
        })();
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      // Section boundary measurements can go stale if layout shifts after
      // this first pass — web fonts swapping in, the three photos finishing
      // their download, or any future content change. A stale measurement
      // here reintroduces a milder version of the same "indicator doesn't
      // match where you actually are" symptom the fix above solves, just
      // from a different cause (wrong boundary position instead of wrong
      // units). Catch all three sources rather than guessing which applies:
      document.fonts?.ready?.then(debouncedRefresh);
      window.addEventListener("load", debouncedRefresh);
      resizeObserver = new ResizeObserver(debouncedRefresh);
      const scrollArea = document.getElementById("scrollArea");
      if (scrollArea) resizeObserver.observe(scrollArea);
    } catch (err) {
      // Defensive fallback: something above threw, so make sure the page is
      // still fully visible/scrollable rather than stuck half-hidden.
      console.error("Scroll experience failed to initialize, falling back to static view:", err);
      document.documentElement.classList.add("no-anim");
    }

    return () => {
      ctx?.revert();
      cancelAnimationFrame(gaugeRaf);
      clearTimeout(refreshDebounce);
      resizeObserver?.disconnect();
      window.removeEventListener("load", debouncedRefresh);
      gaugeEl?.querySelectorAll(".gauge-node").forEach((n) => n.remove());
    };
  }, []);

  return (
    <>
      <svg className="noise" width="100%" height="100%">
        <filter id="n">
          <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>

      <BackgroundCanvas />
      <CustomCursor />

      <nav className="topnav">
        <span className="logo">ALI MORADPOUR</span>
        <div className="depth-readout">
          <span className="dot" />
          <span className="layer-name" id="layerName" ref={layerNameRef}>
            SURFACE
          </span>
          <span id="depthVal" ref={depthValRef}>
            000.0m
          </span>
        </div>
      </nav>

      <div className="gauge" ref={gaugeRef}>
        <div className="gauge-fill" id="gaugeFill" ref={gaugeFillRef} />
      </div>

      <main id="scrollArea">{children}</main>
    </>
  );
}
