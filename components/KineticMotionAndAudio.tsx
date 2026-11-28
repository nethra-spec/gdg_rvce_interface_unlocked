"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function KineticMotionAndAudio() {
  const pathname = usePathname();

  // REAL-TIME SCROLL-DRIVEN ENGINE ACROSS ALL PAGES (/, /events, /team)
  useEffect(() => {
    const injectRibbons = () => {
      document.querySelectorAll("main .sectionhead").forEach((h) => {
        if (!h.querySelector(".scroll-ribbon-track")) {
          const track = document.createElement("div");
          track.className = "scroll-ribbon-track";
          const fill = document.createElement("div");
          fill.className = "scroll-ribbon-fill";
          track.appendChild(fill);
          h.appendChild(track);
        }
      });
    };

    injectRibbons();

    const updateScrollKinematics = () => {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;

      // 1. Animate every section header icon + horizontal 4-colour progress ribbon
      document.querySelectorAll<HTMLElement>("main .sectionhead").forEach((head) => {
        const rect = head.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.55)));
        const fill = head.querySelector<HTMLElement>(".scroll-ribbon-fill");
        if (fill) fill.style.width = `${progress * 100}%`;

        const icon = head.querySelector<SVGElement>("h2 svg");
        if (icon) {
          icon.style.transform = `rotate(${(1 - progress) * -140}deg) scale(${0.7 + progress * 0.35})`;
        }
      });

      // 2. Animate EVERY card, event tile, and team member card across ALL pages
      const cards = document.querySelectorAll<HTMLElement>(
        "main .card, main article, main [class*='card'], main [class*='member'], main [class*='event']"
      );

      cards.forEach((card, idx) => {
        if (card.closest("[data-roadmap-timeline]")) return;
        if (card.parentElement?.closest("main .card, main article")) return;

        const rect = card.getBoundingClientRect();
        if (rect.height < 40) return;

        const raw = (vh * 0.94 - rect.top) / (vh * 0.45);
        const p = Math.max(0, Math.min(1, raw));
        const eased = 1 - Math.pow(1 - p, 3);

        const dir = idx % 2 === 0 ? -1 : 1;
        const slideX = (1 - eased) * 42 * dir;
        const slideY = (1 - eased) * 26;
        const rot = (1 - eased) * 4 * dir;
        const scale = 0.91 + eased * 0.09;
        const waveY = eased > 0.95 ? Math.sin(scrollY * 0.008 + idx * 1.1) * 4.5 : 0;

        card.style.opacity = `${0.25 + eased * 0.75}`;
        card.style.transform = `translate3d(${slideX}px, ${slideY + waveY}px, 0) rotate(${rot}deg) scale(${scale})`;

        const cardIcon = card.querySelector<SVGElement>("svg");
        if (cardIcon) {
          cardIcon.style.transform = `rotate(${(1 - eased) * -90 + waveY * 2.5}deg) scale(${0.85 + eased * 0.2})`;
        }
      });
    };

    const rafId = requestAnimationFrame(updateScrollKinematics);
    const timeoutId = window.setTimeout(() => {
      injectRibbons();
      updateScrollKinematics();
    }, 150);

    window.addEventListener("scroll", updateScrollKinematics, { passive: true });
    window.addEventListener("resize", updateScrollKinematics, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", updateScrollKinematics);
      window.removeEventListener("resize", updateScrollKinematics);
    };
  }, [pathname]);

  return (
    <>
      <style>{`
        @keyframes rvceLetterWave {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-8px) rotate(-4deg); }
          50% { transform: translateY(0px) rotate(0deg); }
          75% { transform: translateY(-4px) rotate(3deg); }
        }
        .hero h1 .letters em {
          display: inline-block;
          animation: rvceLetterWave 2.4s ease-in-out infinite;
        }
        .hero h1 .letters em:nth-child(1) { animation-delay: 0s; }
        .hero h1 .letters em:nth-child(2) { animation-delay: 0.16s; }
        .hero h1 .letters em:nth-child(3) { animation-delay: 0.32s; }
        .hero h1 .letters em:nth-child(4) { animation-delay: 0.48s; }

        @keyframes cursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hero h1 .underscore {
          animation: cursorBlink 0.85s steps(1) infinite;
        }

        main .card,
        main article {
          will-change: transform, opacity;
          transition: box-shadow 0.25s ease;
        }
        main .card:hover,
        main article:hover {
          box-shadow: 0 8px 0 currentColor !important;
        }
        main .sectionhead h2 svg,
        main .card svg,
        main article svg {
          transition: transform 0.12s ease-out;
          transform-origin: center;
        }

        main .sectionhead {
          position: relative;
          padding-bottom: 0.65rem;
          flex-wrap: wrap;
        }
        .scroll-ribbon-track {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          border-radius: 999px;
          background: rgba(128, 128, 128, 0.2);
          overflow: hidden;
        }
        .scroll-ribbon-fill {
          height: 100%;
          width: 0%;
          border-radius: 999px;
          background: linear-gradient(90deg, #4285F4 0%, #EA4335 35%, #FBBC04 70%, #34A853 100%);
          transition: width 0.1s ease-out;
        }

        @keyframes bitBounce {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.75); }
        }
        .statusbar .colorbits b {
          display: inline-block;
          animation: bitBounce 1.3s ease-in-out infinite;
        }
        .statusbar .colorbits b:nth-child(1) { animation-delay: 0s; }
        .statusbar .colorbits b:nth-child(2) { animation-delay: 0.18s; }
        .statusbar .colorbits b:nth-child(3) { animation-delay: 0.36s; }
        .statusbar .colorbits b:nth-child(4) { animation-delay: 0.54s; }

        @keyframes orbitSpin {
          0% { transform: translateY(0px) rotate(0deg) scale(1); }
          50% { transform: translateY(-22px) rotate(180deg) scale(1.2); }
          100% { transform: translateY(0px) rotate(360deg) scale(1); }
        }
        .ambient-orbit-shape {
          animation: orbitSpin 8s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero h1 .letters em,
          .statusbar .colorbits b,
          .ambient-orbit-shape {
            animation: none !important;
          }
        }
      `}</style>

      {/* FLOATING CONTINUOUSLY ANIMATED RETRO SHAPES */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          overflow: "hidden",
        }}
      >
        <div
          className="ambient-orbit-shape"
          style={{
            position: "absolute",
            top: "18%",
            right: "3.2%",
            width: "15px",
            height: "15px",
            border: "2.5px solid #FBBC04",
            borderRadius: "4px",
            opacity: 0.65,
          }}
        />
        <div
          className="ambient-orbit-shape"
          style={{
            position: "absolute",
            top: "44%",
            left: "2.5%",
            width: "13px",
            height: "13px",
            background: "#4285F4",
            borderRadius: "50%",
            opacity: 0.55,
            animationDuration: "6.5s",
          }}
        />
        <div
          className="ambient-orbit-shape"
          style={{
            position: "absolute",
            top: "72%",
            right: "2.5%",
            fontSize: "18px",
            color: "#EA4335",
            fontWeight: 800,
            opacity: 0.65,
            animationDuration: "7.5s",
          }}
        >
          ✦
        </div>
      </div>
    </>
  );
}
