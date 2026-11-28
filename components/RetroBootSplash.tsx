"use client";

import { useEffect, useState, useCallback } from "react";

export function RetroBootSplash() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);

  const runBootSequence = useCallback(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const alreadyBooted = sessionStorage.getItem("gdg_rvce_booted");
    if (alreadyBooted) return;

    sessionStorage.setItem("gdg_rvce_booted", "1");
    setVisible(true);
    setFading(false);
    setProgress(0);

    const step1 = setTimeout(() => setProgress(38), 180);
    const step2 = setTimeout(() => setProgress(76), 520);
    const step3 = setTimeout(() => setProgress(100), 900);
    const fadeTimer = setTimeout(() => setFading(true), 1350);
    const hideTimer = setTimeout(() => setVisible(false), 1800);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    // 1. Trigger immediately when the user finishes the quiz and clicks "Go to Website"
    const handleQuizFinished = () => {
      runBootSequence();
    };
    window.addEventListener("gdg:quiz-completed", handleQuizFinished);

    // 2. Fallback: if no quiz modal opens within 350ms on initial load, boot normally
    const fallbackTimer = window.setTimeout(() => {
      const quizIsOpen = sessionStorage.getItem("gdg_quiz_active") === "true";
      if (!quizIsOpen) {
        runBootSequence();
      }
    }, 350);

    return () => {
      window.removeEventListener("gdg:quiz-completed", handleQuizFinished);
      clearTimeout(fallbackTimer);
    };
  }, [runBootSequence]);

  if (!visible) return null;

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "#111318",
        color: "#F8F9FA",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        opacity: fading ? 0 : 1,
        transform: fading ? "scale(1.03)" : "scale(1)",
        transition: "opacity 0.45s ease, transform 0.45s ease",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          borderRadius: "16px",
          border: "2px solid #F8F9FA",
          boxShadow: "0 6px 0 #4285F4",
          background: "#181B22",
          overflow: "hidden",
        }}
      >
        {/* Top OS Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.6rem 1rem",
            borderBottom: "1.5px solid rgba(255,255,255,0.2)",
            background: "#20242E",
          }}
        >
          <div style={{ display: "flex", gap: "6px" }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#EA4335" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FBBC04" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#34A853" }} />
          </div>
          <span style={{ ...mono, fontSize: "0.72rem", opacity: 0.75 }}>boot_sequence.exe</span>
          <button
            onClick={() => setVisible(false)}
            style={{
              ...mono,
              fontSize: "0.7rem",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.35)",
              color: "#fff",
              borderRadius: "4px",
              padding: "1px 6px",
              cursor: "pointer",
            }}
          >
            ESC
          </button>
        </div>

        {/* Boot Console Body */}
        <div style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.85rem" }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: "#4285F4" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#EA4335" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FBBC04" }} />
            <span style={{ width: 12, height: 12, borderRadius: 3, background: "#34A853" }} />
          </div>

          <p style={{ ...mono, fontSize: "0.82rem", color: "#8AB4F8", marginBottom: "0.35rem" }}>
            &gt; INITIALIZING GDG ON CAMPUS RVCE...
          </p>
          <p style={{ ...mono, fontSize: "0.78rem", opacity: 0.78, marginBottom: "0.35rem" }}>
            &gt; LOADING MODULES: /events /team /dino_runner
          </p>
          <p style={{ ...mono, fontSize: "0.78rem", color: "#81C995", marginBottom: "1.1rem" }}>
            {progress >= 100 ? "> SYSTEM READY. LAUNCHING INTERFACE_" : "> MOUNTING RETRO CANVAS..."}
          </p>

          {/* Segmented 4-Colour Progress Bar */}
          <div
            style={{
              height: "12px",
              borderRadius: "999px",
              border: "1.5px solid #F8F9FA",
              padding: "2px",
              background: "#111318",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                borderRadius: "999px",
                background: "linear-gradient(90deg, #4285F4 0%, #EA4335 35%, #FBBC04 70%, #34A853 100%)",
                transition: "width 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
