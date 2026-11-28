"use client";

import { useEffect, useRef } from "react";

export function ScrollParallaxBg() {
  const layerSlowRef = useRef<HTMLDivElement>(null);
  const layerMidRef = useRef<HTMLDivElement>(null);
  const layerFastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ticking = false;

    const updateParallax = () => {
      const y = window.scrollY;
      if (layerSlowRef.current) {
        layerSlowRef.current.style.transform = `translate3d(0, ${-y * 0.08}px, 0)`;
      }
      if (layerMidRef.current) {
        layerMidRef.current.style.transform = `translate3d(0, ${-y * 0.18}px, 0)`;
      }
      if (layerFastRef.current) {
        layerFastRef.current.style.transform = `translate3d(0, ${-y * 0.3}px, 0)`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateParallax();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    userSelect: "none",
  };

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {/* LAYER 1: Slow Drifting Geometric Retro Blocks */}
      <div ref={layerSlowRef} style={{ position: "absolute", inset: "-15% 0", willChange: "transform" }}>
        {/* Blue Pixel Square (Top Left) */}
        <div
          style={{
            position: "absolute",
            top: "14%",
            left: "4%",
            width: 26,
            height: 26,
            borderRadius: 6,
            background: "rgba(66, 133, 244, 0.14)",
            border: "1.5px solid rgba(66, 133, 244, 0.35)",
            transform: "rotate(12deg)",
          }}
        />
        {/* Red Circle (Mid Right) */}
        <div
          style={{
            position: "absolute",
            top: "42%",
            right: "5%",
            width: 34,
            height: 34,
            borderRadius: "999px",
            background: "rgba(234, 67, 53, 0.12)",
            border: "1.5px solid rgba(234, 67, 53, 0.32)",
          }}
        />
        {/* Green Rounded Square (Lower Left) */}
        <div
          style={{
            position: "absolute",
            top: "74%",
            left: "6%",
            width: 30,
            height: 30,
            borderRadius: 8,
            background: "rgba(52, 168, 83, 0.12)",
            border: "1.5px solid rgba(52, 168, 83, 0.32)",
            transform: "rotate(-10deg)",
          }}
        />
        {/* Yellow Pill (Bottom Right) */}
        <div
          style={{
            position: "absolute",
            top: "98%",
            right: "8%",
            width: 44,
            height: 18,
            borderRadius: "999px",
            background: "rgba(251, 188, 4, 0.16)",
            border: "1.5px solid rgba(217, 155, 0, 0.35)",
            transform: "rotate(18deg)",
          }}
        />
      </div>

      {/* LAYER 2: Medium Speed Code Tokens & Pixel Crosshairs */}
      <div ref={layerMidRef} style={{ position: "absolute", inset: "-25% 0", willChange: "transform" }}>
        <span
          style={{
            ...mono,
            position: "absolute",
            top: "24%",
            right: "7%",
            fontSize: "0.95rem",
            fontWeight: 700,
            color: "rgba(66, 133, 244, 0.28)",
          }}
        >
          {"<GDG />"}
        </span>
        <span
          style={{
            ...mono,
            position: "absolute",
            top: "52%",
            left: "3.5%",
            fontSize: "0.9rem",
            fontWeight: 700,
            color: "rgba(234, 67, 53, 0.26)",
          }}
        >
          {"{ build }"}
        </span>
        <span
          style={{
            ...mono,
            position: "absolute",
            top: "82%",
            right: "4.5%",
            fontSize: "0.95rem",
            fontWeight: 700,
            color: "rgba(52, 168, 83, 0.28)",
          }}
        >
          {"0xRVCE"}
        </span>
        <span
          style={{
            ...mono,
            position: "absolute",
            top: "112%",
            left: "5%",
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "rgba(217, 155, 0, 0.3)",
          }}
        >
          {"// ship_it"}
        </span>
      </div>

      {/* LAYER 3: Fast Foreground Pixel Sparks */}
      <div ref={layerFastRef} style={{ position: "absolute", inset: "-35% 0", willChange: "transform" }}>
        <span
          style={{
            ...mono,
            position: "absolute",
            top: "33%",
            left: "8%",
            fontSize: "1.1rem",
            color: "rgba(217, 155, 0, 0.35)",
          }}
        >
          +
        </span>
        <span
          style={{
            ...mono,
            position: "absolute",
            top: "64%",
            right: "9%",
            fontSize: "1.15rem",
            color: "rgba(66, 133, 244, 0.32)",
          }}
        >
          +
        </span>
        <span
          style={{
            ...mono,
            position: "absolute",
            top: "95%",
            left: "9%",
            fontSize: "1.1rem",
            color: "rgba(234, 67, 53, 0.3)",
          }}
        >
          +
        </span>
      </div>
    </div>
  );
}
