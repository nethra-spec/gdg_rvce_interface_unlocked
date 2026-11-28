"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Terminal } from "lucide-react";

const TRACKS = [
  {
    id: "ai",
    label: "On-Device AI",
    color: "#4285F4",
    badge: "TRACK 01 · GEMINI & EDGE",
    cmd: "$ run demo --model=gemini-nano --latency=18ms",
    summary: "Live browser-side inference demos and hands-on prompt-chaining labs led by student builders.",
  },
  {
    id: "cloud",
    label: "Cloud Deployments",
    color: "#EA4335",
    badge: "TRACK 02 · SERVERLESS",
    cmd: "$ gcloud run deploy campus-api --region=asia-south1",
    summary: "Zero-to-production container walkthroughs, CI/CD pipelines, and real-time telemetry dashboards.",
  },
  {
    id: "ui",
    label: "Accessible UI",
    color: "#34A853",
    badge: "TRACK 03 · DESIGN SYSTEMS",
    cmd: "$ npm run audit:a11y --contrast=AAA --motion=safe",
    summary: "Keyboard-first navigation, high-contrast theme tokens, and tactile micro-interactions.",
  },
];

export function AnimatedRecapWindow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TRACKS[activeIdx];

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    letterSpacing: "0.04em",
  };

  return (
    <section className="wrap" style={{ marginTop: "4rem" }}>
      <style>{`
        @keyframes recapOrbit {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-6px) scale(1.04); }
        }
        @keyframes recapPulseRing {
          0% { transform: scale(0.95); opacity: 0.7; }
          50% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.7; }
        }
        .recap-shape-1 { animation: recapOrbit 3.6s ease-in-out infinite; }
        .recap-shape-2 { animation: recapOrbit 4.2s ease-in-out infinite 0.5s; }
        .recap-shape-3 { animation: recapPulseRing 3.8s ease-in-out infinite 0.2s; }
        .recap-shape-4 { animation: recapOrbit 4s ease-in-out infinite 0.8s; }
      `}</style>

      <div className="sectionhead">
        <h2><Sparkles size={22} /> Featured Recap</h2>
        <span className="filetag">/recap/campus-edition.log</span>
      </div>

      <div
        className="card"
        style={{
          marginTop: "1.25rem",
          borderRadius: "16px",
          border: "2px solid currentColor",
          boxShadow: "0 4px 0 currentColor",
          overflow: "hidden",
          background: "var(--background)",
        }}
      >
        {/* Window Title Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.55rem 1.1rem",
            borderBottom: "1.5px solid currentColor",
            background: "rgba(128,128,128,0.06)",
          }}
        >
          <div style={{ display: "flex", gap: "6px" }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#EA4335", border: "1px solid #1a1a1a" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FBBC04", border: "1px solid #1a1a1a" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#34A853", border: "1px solid #1a1a1a" }} />
          </div>
          <span style={{ ...mono, fontSize: "0.72rem", opacity: 0.7 }}>devfest_campus_recap.md — interactive</span>
        </div>

        <div
          style={{
            padding: "1.75rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.75rem",
            alignItems: "center",
          }}
        >
          {/* Animated 4-Shape Kinetic Stage + Live Terminal Line */}
          <div
            style={{
              padding: "1.1rem",
              borderRadius: "12px",
              border: "1.5px dashed currentColor",
              display: "flex",
              flexDirection: "column",
              gap: "0.9rem",
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }} aria-hidden="true">
              <div
                className="recap-shape-1"
                style={{
                  height: "66px",
                  borderRadius: "12px",
                  background: "#4285F4",
                  border: "2px solid #1a1a1a",
                  boxShadow: activeIdx === 0 ? "0 0 0 3px rgba(66,133,244,0.45)" : "none",
                  transition: "box-shadow 0.3s ease",
                }}
              />
              <div
                className="recap-shape-2"
                style={{
                  height: "66px",
                  borderRadius: "999px",
                  background: "#EA4335",
                  border: "2px solid #1a1a1a",
                  boxShadow: activeIdx === 1 ? "0 0 0 3px rgba(234,67,53,0.45)" : "none",
                  transition: "box-shadow 0.3s ease",
                }}
              />
              <div
                className="recap-shape-3"
                style={{
                  height: "66px",
                  borderRadius: "999px",
                  background: "#FBBC04",
                  border: "2px solid #1a1a1a",
                }}
              />
              <div
                className="recap-shape-4"
                style={{
                  height: "66px",
                  borderRadius: "12px",
                  background: "#34A853",
                  border: "2px solid #1a1a1a",
                  boxShadow: activeIdx === 2 ? "0 0 0 3px rgba(52,168,83,0.45)" : "none",
                  transition: "box-shadow 0.3s ease",
                }}
              />
            </div>

            {/* Live Interactive Terminal Strip */}
            <div
              style={{
                ...mono,
                fontSize: "0.72rem",
                padding: "0.55rem 0.75rem",
                borderRadius: "8px",
                background: "#14171F",
                color: "#E8EAED",
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                overflowX: "auto",
              }}
            >
              <Terminal size={13} color={current.color} style={{ flexShrink: 0 }} />
              <span style={{ whiteSpace: "nowrap" }}>{current.cmd}</span>
            </div>
          </div>

          {/* Interactive Track Switcher + Recap Story */}
          <div>
            <span style={{ ...mono, fontSize: "0.72rem", opacity: 0.72, display: "block", marginBottom: "0.4rem" }}>
              {current.badge} &middot; SAMPLE ARCHIVE
            </span>
            <h3 style={{ fontSize: "1.45rem", fontWeight: 600, letterSpacing: "-0.015em", marginBottom: "0.5rem" }}>
              DevFest Campus Edition 2026
            </h3>
            <p style={{ fontSize: "0.93rem", opacity: 0.84, lineHeight: 1.6, marginBottom: "1rem", minHeight: "3.1rem" }}>
              {current.summary}
            </p>

            {/* Clickable Pill Tabs */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
              {TRACKS.map((t, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      ...mono,
                      fontSize: "0.74rem",
                      fontWeight: 600,
                      padding: "4px 11px",
                      borderRadius: "6px",
                      border: "1.5px solid currentColor",
                      background: isActive ? t.color : "transparent",
                      color: isActive ? "#ffffff" : "inherit",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <Link
              href="/events"
              style={{
                ...mono,
                fontSize: "0.84rem",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              Explore all events <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
