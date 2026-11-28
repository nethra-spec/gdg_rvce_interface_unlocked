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
        layerMidRef.current.style.transform = `translate3d(0, ${-y * 0.2}px, 0)`;
      }
      if (layerFastRef.current) {
        layerFastRef.current.style.transform = `translate3d(0, ${-y * 0.34}px, 0)`;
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
      <style>{`
        @keyframes retroFloatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(6deg); }
        }
        @keyframes retroFloatReverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(12px) rotate(-7deg); }
        }
        @keyframes retroSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .bg-float-a { animation: retroFloatSlow 9s ease-in-out infinite; }
        .bg-float-b { animation: retroFloatReverse 11s ease-in-out infinite; }
        .bg-spin-slow { animation: retroSpin 36s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .bg-float-a, .bg-float-b, .bg-spin-slow { animation: none !important; }
        }
      `}</style>

      {/* LAYER 1: Slow Large Retro Hardware & Geometric Wireframes */}
      <div ref={layerSlowRef} style={{ position: "absolute", inset: "-20% 0", willChange: "transform" }}>
        {/* 1. Isometric Wireframe Cube (Top Left - Google Blue) */}
        <svg
          className="bg-float-a"
          width="68"
          height="68"
          viewBox="0 0 64 64"
          fill="none"
          style={{ position: "absolute", top: "12%", left: "3.5%", opacity: 0.32 }}
        >
          <polygon points="32,6 56,19 56,45 32,58 8,45 8,19" stroke="#4285F4" strokeWidth="2.5" fill="rgba(66,133,244,0.08)" />
          <polyline points="8,19 32,32 56,19" stroke="#4285F4" strokeWidth="2.5" />
          <line x1="32" y1="32" x2="32" y2="58" stroke="#4285F4" strokeWidth="2.5" />
        </svg>

        {/* 2. Retro 3.5" Floppy Disk (Mid Right - Google Red) */}
        <svg
          className="bg-float-b"
          width="62"
          height="62"
          viewBox="0 0 64 64"
          fill="none"
          style={{ position: "absolute", top: "40%", right: "4%", opacity: 0.3 }}
        >
          <path d="M10 8H46L54 16V54C54 55.1 53.1 56 52 56H12C10.9 56 10 55.1 10 54V8Z" stroke="#EA4335" strokeWidth="2.5" fill="rgba(234,67,53,0.08)" />
          <rect x="18" y="8" width="22" height="16" stroke="#EA4335" strokeWidth="2.2" fill="rgba(234,67,53,0.12)" />
          <rect x="18" y="34" width="28" height="22" rx="2" stroke="#EA4335" strokeWidth="2.2" />
          <line x1="23" y1="41" x2="41" y2="41" stroke="#EA4335" strokeWidth="2" />
          <line x1="23" y1="47" x2="36" y2="47" stroke="#EA4335" strokeWidth="2" />
        </svg>

        {/* 3. Mini Retro Terminal Window (Lower Left - Google Green) */}
        <svg
          className="bg-float-a"
          width="78"
          height="58"
          viewBox="0 0 80 60"
          fill="none"
          style={{ position: "absolute", top: "72%", left: "3%", opacity: 0.32 }}
        >
          <rect x="4" y="4" width="72" height="52" rx="8" stroke="#34A853" strokeWidth="2.5" fill="rgba(52,168,83,0.08)" />
          <line x1="4" y1="16" x2="76" y2="16" stroke="#34A853" strokeWidth="2" />
          <circle cx="12" cy="10" r="2" fill="#EA4335" />
          <circle cx="19" cy="10" r="2" fill="#FBBC04" />
          <circle cx="26" cy="10" r="2" fill="#34A853" />
          <polyline points="14,27 22,33 14,39" stroke="#34A853" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="27" y1="39" x2="42" y2="39" stroke="#34A853" strokeWidth="2.4" strokeLinecap="round" />
        </svg>

        {/* 4. Segmented Orbit Ring (Bottom Right - 4 Google Colours) */}
        <svg
          className="bg-spin-slow"
          width="76"
          height="76"
          viewBox="0 0 80 80"
          fill="none"
          style={{ position: "absolute", top: "102%", right: "4.5%", opacity: 0.34 }}
        >
          <path d="M40 8 A32 32 0 0 1 72 40" stroke="#4285F4" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M72 40 A32 32 0 0 1 40 72" stroke="#EA4335" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M40 72 A32 32 0 0 1 8 40" stroke="#FBBC04" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M8 40 A32 32 0 0 1 40 8" stroke="#34A853" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="40" r="6" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        </svg>
      </div>

      {/* LAYER 2: Medium-Speed Developer Brackets, Pixel Cursor & Circuit Nodes */}
      <div ref={layerMidRef} style={{ position: "absolute", inset: "-30% 0", willChange: "transform" }}>
        {/* 5. GDG Chevron Bracket Pair (Upper Right) */}
        <svg
          className="bg-float-b"
          width="66"
          height="44"
          viewBox="0 0 68 44"
          fill="none"
          style={{ position: "absolute", top: "24%", right: "6.5%", opacity: 0.35 }}
        >
          <polyline points="22,8 8,22 22,36" stroke="#EA4335" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="46,8 60,22 46,36" stroke="#4285F4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="38" y1="6" x2="30" y2="38" stroke="#34A853" strokeWidth="3" strokeLinecap="round" />
        </svg>

        {/* 6. Pixel Arrow Cursor (Mid Left - Google Yellow) */}
        <svg
          className="bg-float-a"
          width="46"
          height="46"
          viewBox="0 0 48 48"
          fill="none"
          style={{ position: "absolute", top: "53%", left: "5.5%", opacity: 0.36 }}
        >
          <polygon
            points="10,6 10,36 18,28 24,41 30,38 24,25 35,25"
            fill="rgba(251,188,4,0.22)"
            stroke="#D99B00"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* 7. Circuit Trace Nodes (Lower Right - Google Blue & Green) */}
        <svg
          className="bg-float-b"
          width="74"
          height="54"
          viewBox="0 0 74 54"
          fill="none"
          style={{ position: "absolute", top: "84%", right: "5.5%", opacity: 0.34 }}
        >
          <polyline points="10,14 32,14 44,26 62,26" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round" />
          <polyline points="16,40 36,40 46,30" stroke="#34A853" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="10" cy="14" r="4" fill="#4285F4" />
          <circle cx="62" cy="26" r="4" fill="#EA4335" />
          <circle cx="16" cy="40" r="4" fill="#34A853" />
        </svg>

        {/* 8. 8-Bit Pixel Heart / Gem (Bottom Left - Google Red) */}
        <svg
          className="bg-float-a"
          width="44"
          height="40"
          viewBox="0 0 36 32"
          fill="none"
          style={{ position: "absolute", top: "118%", left: "6.5%", opacity: 0.34 }}
        >
          <path
            d="M18 4L32 16L18 28L4 16L18 4Z"
            fill="rgba(251,188,4,0.2)"
            stroke="#D99B00"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="18,10 24,16 18,22 12,16" fill="#EA4335" />
        </svg>
      </div>

      {/* LAYER 3: Fast Foreground 4-Point Pixel Sparkles */}
      <div ref={layerFastRef} style={{ position: "absolute", inset: "-40% 0", willChange: "transform" }}>
        {[
          { top: "19%", left: "9%", color: "#FBBC04", size: 22 },
          { top: "36%", right: "10%", color: "#4285F4", size: 20 },
          { top: "63%", left: "8.5%", color: "#EA4335", size: 24 },
          { top: "92%", right: "9.5%", color: "#34A853", size: 22 },
          { top: "126%", left: "10%", color: "#4285F4", size: 20 },
        ].map((spark, idx) => (
          <svg
            key={idx}
            width={spark.size}
            height={spark.size}
            viewBox="0 0 24 24"
            fill={spark.color}
            style={{
              position: "absolute",
              top: spark.top,
              left: spark.left,
              right: spark.right,
              opacity: 0.34,
            }}
          >
            <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
          </svg>
        ))}
      </div>
    </div>
  );
}
