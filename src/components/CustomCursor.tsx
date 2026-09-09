"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width:861px) and (pointer:fine)").matches;
    if (!isDesktop) return;

    document.body.classList.add("has-cursor");
    const cur = cursorRef.current;
    if (!cur) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    function loop() {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      if (cur) {
        cur.style.left = curX + "px";
        cur.style.top = curY + "px";
      }
      raf = requestAnimationFrame(loop);
    }
    loop();

    // re-bind hover targets periodically since sections mount/change; a live
    // event-delegation listener avoids needing to know every hoverable node
    const onEnter = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, .gauge-node, .p-card")) cur.classList.add("is-active");
    };
    const onLeave = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, .gauge-node, .p-card")) cur.classList.remove("is-active");
    };
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return <div className="cursor" ref={cursorRef} id="cursor" />;
}
