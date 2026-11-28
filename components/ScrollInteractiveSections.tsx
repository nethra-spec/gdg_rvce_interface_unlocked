"use client";

import { useEffect, useRef, useState } from "react";
import {
  Rocket,
  Code2,
  Cpu,
  Trophy,
  HelpCircle,
  ChevronDown,
  Terminal,
  Sparkles,
  CheckCircle2,
  Activity,
  Users,
  GitBranch,
  Layers,
} from "lucide-react";

const STATS = [
  {
    code: "METRIC 01 // BUILDERS",
    target: 450,
    suffix: "+",
    label: "Active Student Builders",
    sub: "Across CSE, ISE, ECE & AI",
    color: "#4285F4",
    icon: Users,
  },
  {
    code: "METRIC 02 // WORKSHOPS",
    target: 24,
    suffix: "+",
    label: "Hands-On Build Labs",
    sub: "Laptop-open coding sessions",
    color: "#EA4335",
    icon: Code2,
  },
  {
    code: "METRIC 03 // REPOS",
    target: 65,
    suffix: "+",
    label: "Open-Source Starters",
    sub: "Sample templates & demos",
    color: "#FBBC04",
    icon: GitBranch,
  },
  {
    code: "METRIC 04 // TRACKS",
    target: 4,
    suffix: "",
    label: "Core Tech Verticals",
    sub: "Web, AI, Mobile & Design",
    color: "#34A853",
    icon: Layers,
  },
];

const MILESTONES = [
  {
    phase: "PHASE 01 · SEPT",
    title: "Chapter Kickoff & Git Bootcamp",
    desc: "Freshman onboarding, open-source workflows, and shipping your first pull request live on campus.",
    color: "#4285F4",
    icon: Rocket,
  },
  {
    phase: "PHASE 02 · OCT",
    title: "Cloud & Gemini AI Study Jams",
    desc: "Four-week guided build labs covering serverless backends, vector search, and multimodal web apps.",
    color: "#EA4335",
    icon: Code2,
  },
  {
    phase: "PHASE 03 · NOV",
    title: "Interface Unlocked & Build Sprint",
    desc: "48-hour design-and-engineering sprint focused on tactile interfaces, accessibility, and rapid prototyping.",
    color: "#FBBC04",
    icon: Cpu,
  },
  {
    phase: "PHASE 04 · DEC",
    title: "Campus Demo Day Showcase",
    desc: "Student teams pitch working prototypes to peers and alumni builders—zero slide-only vapourware.",
    color: "#34A853",
    icon: Trophy,
  },
];

const FAQS = [
  {
    q: "Do I need prior coding experience to attend workshops?",
    a: "Not at all. Every beginner track starts from environment setup and walks step-by-step until you have a working project running locally.",
    color: "#4285F4",
  },
  {
    q: "Are GDG on Campus RVCE events free for students?",
    a: "Yes—all workshops, study jams, and campus hackathons are 100% free and open to curious student builders.",
    color: "#EA4335",
  },
  {
    q: "How do I find teammates for hackathons?",
    a: "Each sprint starts with a 20-minute idea pitch & team-mixer wall so solo builders can pair up with designers and backend devs.",
    color: "#FBBC04",
  },
  {
    q: "Can I propose a lightning talk or lead a session?",
    a: "Definitely! If you've built a cool project or debugged something wild, reach out via our Events page to grab a 15-minute demo slot.",
    color: "#34A853",
  },
];

export function ScrollInteractiveSections() {
  const statsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const [statsStarted, setStatsStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const [lineProgress, setLineProgress] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>([false, false, false, false]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollAngle, setScrollAngle] = useState(0);

  useEffect(() => {
    if (!statsRef.current || statsStarted) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [statsStarted]);

  useEffect(() => {
    if (!statsStarted) return;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCounts(STATS.map((s) => Math.round(s.target * eased)));
      if (t < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [statsStarted]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollAngle(window.scrollY * 0.15);

      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;
      const start = windowH * 0.78;
      const total = rect.height;
      const current = start - rect.top;
      const pct = Math.max(0, Math.min(1, current / total));
      setLineProgress(pct);

      setVisibleSteps([
        pct > 0.05,
        pct > 0.32,
        pct > 0.6,
        pct > 0.85,
      ]);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    letterSpacing: "0.04em",
  };

  const retroWindow: React.CSSProperties = {
    borderRadius: "16px",
    border: "2px solid currentColor",
    boxShadow: "0 4px 0 currentColor",
    overflow: "hidden",
    background: "var(--background)",
  };

  return (
    <>
      {/* SCROLL-LINKED FLYING EDGE ICONS */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "1.4%",
            transform: `translateY(${Math.sin(scrollAngle * 0.03) * 28}px) rotate(${Math.sin(scrollAngle * 0.02) * 18}deg)`,
            transition: "transform 0.1s linear",
            opacity: 0.45,
          }}
        >
          <div style={{ padding: "8px", borderRadius: "12px", border: "1.5px solid #4285F4", background: "rgba(66,133,244,0.1)" }}>
            <Rocket size={20} color="#4285F4" />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "58%",
            right: "1.4%",
            transform: `translateY(${Math.cos(scrollAngle * 0.03) * 32}px) rotate(${-Math.cos(scrollAngle * 0.02) * 16}deg)`,
            transition: "transform 0.1s linear",
            opacity: 0.45,
          }}
        >
          <div style={{ padding: "8px", borderRadius: "12px", border: "1.5px solid #EA4335", background: "rgba(234,67,53,0.1)" }}>
            <Terminal size={20} color="#EA4335" />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "82%",
            left: "1.6%",
            transform: `translateY(${Math.sin(scrollAngle * 0.025 + 1) * 24}px) scale(${1 + Math.sin(scrollAngle * 0.04) * 0.12})`,
            transition: "transform 0.1s linear",
            opacity: 0.48,
          }}
        >
          <div style={{ padding: "8px", borderRadius: "12px", border: "1.5px solid #34A853", background: "rgba(52,168,83,0.1)" }}>
            <Sparkles size={20} color="#34A853" />
          </div>
        </div>
      </div>

      {/* SECTION A: ANIMATED CHAPTER SNAPSHOT / STATISTICS (SAMPLE DATA) */}
      <section ref={statsRef} className="wrap" style={{ marginTop: "4.5rem" }}>
        <div className="sectionhead">
          <h2><Activity size={22} /> Chapter Snapshot</h2>
          <span className="filetag">/stats/sample_metrics.json</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "1.1rem",
            marginTop: "1.25rem",
          }}
        >
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.code}
                className="card"
                style={{
                  ...retroWindow,
                  opacity: statsStarted ? 1 : 0,
                  transform: statsStarted ? "translateY(0px) scale(1)" : "translateY(22px) scale(0.95)",
                  transition: `opacity 0.5s ease ${idx * 100}ms, transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 100}ms`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.45rem 0.9rem",
                    borderBottom: "1.5px solid currentColor",
                    background: "rgba(128,128,128,0.06)",
                  }}
                >
                  <span style={{ ...mono, fontSize: "0.66rem", opacity: 0.72 }}>{stat.code}</span>
                  <Icon size={15} color={stat.color} />
                </div>

                <div style={{ padding: "1.25rem" }}>
                  <div
                    style={{
                      fontSize: "2.35rem",
                      fontWeight: 700,
                      lineHeight: 1.05,
                      letterSpacing: "-0.03em",
                      color: stat.color,
                      marginBottom: "0.4rem",
                    }}
                  >
                    {counts[idx]}
                    {stat.suffix}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "1.02rem", marginBottom: "0.2rem" }}>
                    {stat.label}
                  </div>
                  <div style={{ ...mono, fontSize: "0.74rem", opacity: 0.72 }}>
                    {stat.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION B: SCROLL-DRAWN CHAPTER TIMELINE */}
      <section className="wrap" style={{ marginTop: "4.5rem" }}>
        <div className="sectionhead">
          <h2><Rocket size={22} /> Season Roadmap</h2>
          <span className="filetag">/timeline/2026.log</span>
        </div>

        <div ref={timelineRef} style={{ position: "relative", marginTop: "1.75rem", paddingLeft: "2.5rem" }}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "15px",
              top: "8px",
              bottom: "8px",
              width: "4px",
              borderRadius: "999px",
              background: "rgba(128,128,128,0.22)",
            }}
          />

          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "15px",
              top: "8px",
              width: "4px",
              height: `${lineProgress * 100}%`,
              maxHeight: "calc(100% - 16px)",
              borderRadius: "999px",
              background: "linear-gradient(180deg, #4285F4 0%, #EA4335 35%, #FBBC04 70%, #34A853 100%)",
              transition: "height 0.12s ease-out",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              const isRevealed = visibleSteps[idx];
              return (
                <div
                  key={item.phase}
                  style={{
                    position: "relative",
                    opacity: isRevealed ? 1 : 0.28,
                    transform: isRevealed ? "translateX(0px)" : "translateX(26px)",
                    transition: "opacity 0.5s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: "-2.5rem",
                      top: "1.1rem",
                      width: "34px",
                      height: "34px",
                      borderRadius: "10px",
                      background: isRevealed ? item.color : "var(--background)",
                      color: isRevealed ? "#ffffff" : "inherit",
                      border: "2px solid currentColor",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: isRevealed ? "scale(1) rotate(0deg)" : "scale(0.65) rotate(-25deg)",
                      transition: "all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
                      zIndex: 2,
                    }}
                  >
                    <Icon size={17} />
                  </div>

                  <div className="card" style={{ ...retroWindow, padding: "1.25rem 1.4rem" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.35rem" }}>
                      <span style={{ ...mono, fontSize: "0.72rem", fontWeight: 600, color: item.color }}>
                        {item.phase}
                      </span>
                      {isRevealed && (
                        <span style={{ ...mono, fontSize: "0.68rem", opacity: 0.65, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                          <CheckCircle2 size={12} color="#34A853" /> UNLOCKED
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontWeight: 600, fontSize: "1.18rem", letterSpacing: "-0.01em", marginBottom: "0.35rem" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.91rem", opacity: 0.82, lineHeight: 1.55 }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION C: INTERACTIVE RETRO FAQ ACCORDION */}
      <section className="wrap" style={{ marginTop: "4.5rem" }}>
        <div className="sectionhead">
          <h2><HelpCircle size={22} /> Quick FAQ</h2>
          <span className="filetag">/docs/readme_faq.sh</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", marginTop: "1.25rem" }}>
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="card" style={retroWindow}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    padding: "1.1rem 1.35rem",
                    background: "transparent",
                    border: "none",
                    color: "inherit",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span
                      style={{
                        ...mono,
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: "6px",
                        background: faq.color,
                        color: "#ffffff",
                        border: "1.5px solid #1a1a1a",
                        flexShrink: 0,
                      }}
                    >
                      Q0{idx + 1}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: "1.02rem" }}>{faq.q}</span>
                  </div>

                  <ChevronDown
                    size={18}
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />
                </button>

                <div
                  style={{
                    maxHeight: isOpen ? "180px" : "0px",
                    opacity: isOpen ? 1 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.35s ease, opacity 0.25s ease",
                  }}
                >
                  <div
                    style={{
                      padding: "0 1.35rem 1.2rem 1.35rem",
                      borderTop: "1px dashed rgba(128,128,128,0.35)",
                      paddingTop: "0.85rem",
                      fontSize: "0.92rem",
                      opacity: 0.85,
                      lineHeight: 1.6,
                    }}
                  >
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
