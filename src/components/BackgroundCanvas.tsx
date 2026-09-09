"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; plane: number };
type Plane = { count: number; speed: number; r: number; color: string; link: number };

const PLANES: Plane[] = [
  { count: 16, speed: 0.02, r: 1.6, color: "63,224,197", link: 120 },
  { count: 12, speed: 0.05, r: 1.2, color: "124,108,255", link: 100 },
  { count: 20, speed: 0.09, r: 0.9, color: "231,236,243", link: 80 },
];

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let particles: Particle[] = [];
    let raf = 0;

    function resize() {
      if (!canvas) return;
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      canvas.style.height = "100vh";
    }

    function seed() {
      particles = [];
      PLANES.forEach((p, pi) => {
        for (let i = 0; i < p.count; i++) {
          particles.push({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.15,
            vy: (Math.random() - 0.5) * 0.15,
            plane: pi,
          });
        }
      });
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      PLANES.forEach((p, pi) => {
        const pts = particles.filter((pt) => pt.plane === pi);
        pts.forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color},0.5)`;
          ctx.fill();
        });
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x;
            const dy = pts[i].y - pts[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < p.link) {
              ctx.beginPath();
              ctx.moveTo(pts[i].x, pts[i].y);
              ctx.lineTo(pts[j].x, pts[j].y);
              ctx.strokeStyle = `rgba(${p.color},${0.12 * (1 - d / p.link)})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      });
    }

    function tick() {
      particles.forEach((pt) => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (pt.x < 0 || pt.x > W) pt.vx *= -1;
        if (pt.y < 0 || pt.y > H) pt.vy *= -1;
      });
      draw();
      if (!reduceMotion) raf = requestAnimationFrame(tick);
    }

    resize();
    seed();
    draw();
    if (!reduceMotion) raf = requestAnimationFrame(tick);

    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" />;
}
