"use client";

import { useEffect, useState } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const bars = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

  return (
    <>
      {/* 4-Colour Staggered Page Wipe Curtains */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9990,
          pointerEvents: "none",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
      >
        {bars.map((color, idx) => (
          <div
            key={color}
            style={{
              background: color,
              transform: entered ? "translateY(-102%)" : "translateY(0%)",
              transition: `transform 0.55s cubic-bezier(0.76, 0, 0.24, 1) ${idx * 55}ms`,
            }}
          />
        ))}
      </div>

      {/* Page Content Entrance */}
      <div
        style={{
          opacity: entered ? 1 : 0,
          transform: entered ? "translateY(0px)" : "translateY(14px)",
          transition: "opacity 0.45s ease 0.18s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.18s",
        }}
      >
        {children}
      </div>
    </>
  );
}
