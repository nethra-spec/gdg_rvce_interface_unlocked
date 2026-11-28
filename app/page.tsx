import { PixelDinoRunner } from "@/components/PixelDinoRunner";
import { AnimatedRecapWindow } from "@/components/AnimatedRecapWindow";
import Link from "next/link";
import Image from "next/image";
import Artwork from "@/components/artwork";
import {
  ArrowRight,
  CalendarDays,
  Users,
  Search,
  CornerDownLeft,
  Terminal,
  LayoutGrid,
  MapPin,
  Code2,
  Cpu,
  BookOpen,
  Mic,
} from "lucide-react";
import Highlights from "@/components/highlights";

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

export default function Home() {
  return (
    <main id="main">
      {/* Interactive Pixel Dino Runner */}
      <PixelDinoRunner />

      {/* 1. HERO SECTION */}
      <div className="heroarea">
        <div className="wrap hero">
          <section>
            <span className="eyebrow"><i /> STUDENT DEVELOPER COMMUNITY</span>
            <h1>
              GDG on Campus<br />
              <span className="letters"><em>R</em><em>V</em><em>C</em><em>E</em></span>
              <span className="underscore">_</span>
            </h1>
            <p>
              A space for curious minds at RV College of Engineering to
              <br className="wide" /> learn, build, and ship together.
            </p>
            <form action="/events" className="searchbox">
              <Search size={19} />
              <input
                name="q"
                aria-label="Search events and workshops"
                placeholder="Search events, workshops, and more..."
              />
              <button aria-label="Submit event search">
                <CornerDownLeft size={15} />
              </button>
            </form>
            <div className="actions">
              <Link className="btn primary" href="/events">
                <CalendarDays size={16} /> Explore Events <ArrowRight size={16} />
              </Link>
              <Link className="btn" href="/team">
                <Users size={16} /> Meet the Team
              </Link>
            </div>
          </section>

          <figure className="machine">
            <Artwork label="campus-computer.png">
              <Image
                src="/campus-computer.png"
                width={700}
                height={467}
                alt="Pixel-art desktop computer with a blue code screen, keyboard, and mouse"
                priority
              />
            </Artwork>
            <figcaption><Terminal size={13} /> hello_world.exe <i /></figcaption>
          </figure>
        </div>
      </div>

      {/* STATUS BAR */}
      <div className="statusbar">
        <div className="wrap flex items-center justify-between">
          <span><i /> SYSTEM ONLINE</span>
          <span><MapPin size={13} /> BENGALURU, IN</span>
          <span className="colorbits" aria-hidden="true"><b /><b /><b /><b /></span>
        </div>
      </div>

      {/* 2. COMMUNITY BOARD (EXISTING EVENTS, RECAP & SOCIALS) */}
      <section className="wrap board">
        <div className="sectionhead">
          <h2><LayoutGrid size={23} /> Community Board</h2>
          <span className="filetag">/home/highlights</span>
        </div>
        <Highlights />
      </section>

      {/* 3. WHAT WE RUN (2x2 RETRO OS WINDOW GRID) */}
      <section className="wrap" style={{ marginTop: "4rem" }}>
        <div className="sectionhead">
          <h2><Terminal size={22} /> What We Run</h2>
          <span className="filetag">/programs/formats.exe</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginTop: "1.25rem" }}>
          {[
            {
              tag: "FORMAT 01 · BUILD LABS",
              file: "workshop.sh",
              color: "#4285F4",
              icon: <Code2 size={18} color="#4285F4" />,
              title: "Hands-on Workshops",
              desc: "Three-hour, laptop-open build sessions. You walk out with a working app running locally on your own machine.",
            },
            {
              tag: "FORMAT 02 · SPRINTS",
              file: "hackathon.sh",
              color: "#EA4335",
              icon: <Cpu size={18} color="#EA4335" />,
              title: "Campus Hackathons",
              desc: "High-energy overnight build sprints in teams of up to four, with student mentors and live demo showcases.",
            },
            {
              tag: "FORMAT 03 · COHORTS",
              file: "study_jam.sh",
              color: "#FBBC04",
              icon: <BookOpen size={18} color="#D99B00" />,
              title: "Cloud & AI Study Jams",
              desc: "Guided multi-week peer learning cohorts covering Google Cloud, Gemini APIs, and modern web engineering.",
            },
            {
              tag: "FORMAT 04 · SESSIONS",
              file: "tech_talk.sh",
              color: "#34A853",
              icon: <Mic size={18} color="#34A853" />,
              title: "Tech Talks & Demos",
              desc: "Student builders and alumni break down real systems they shipped, architecture trade-offs, and debugging stories.",
            },
          ].map((item) => (
            <div key={item.file} className="card" style={retroWindow}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.5rem 1rem", borderBottom: "1.5px solid currentColor", background: "rgba(128,128,128,0.06)" }}>
                <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background:
