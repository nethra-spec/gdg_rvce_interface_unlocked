import { PixelDinoRunner } from "@/components/PixelDinoRunner";
import Link from "next/link";
import Image from "next/image";
import Artwork from "@/components/artwork";
import {
  ArrowRight,
  ArrowUpRight,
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
  Sparkles,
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
              {/* Retro OS Window Title Bar */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.5rem 1rem", borderBottom: "1.5px solid currentColor", background: "rgba(128,128,128,0.06)" }}>
                <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: item.color, border: "1px solid #1a1a1a" }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", border: "1px solid currentColor", opacity: 0.45 }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", border: "1px solid currentColor", opacity: 0.45 }} />
                </div>
                <span style={{ ...mono, fontSize: "0.72rem", opacity: 0.7 }}>{item.file}</span>
              </div>

              <div style={{ padding: "1.35rem" }}>
                <span style={{ ...mono, fontSize: "0.7rem", opacity: 0.68, display: "block", marginBottom: "0.45rem" }}>
                  {item.tag}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  {item.icon}
                  <h3 style={{ fontWeight: 600, fontSize: "1.2rem", letterSpacing: "-0.01em" }}>{item.title}</h3>
                </div>
                <p style={{ fontSize: "0.92rem", opacity: 0.8, lineHeight: 1.55 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DEVELOPER VERTICALS (LEARN · BUILD · SHARE · REPEAT) */}
      <section className="wrap" style={{ marginTop: "4rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.9rem" }}>
          <span style={{ ...mono, padding: "4px 14px", borderRadius: "999px", border: "1.5px solid #1a1a1a", background: "#DCE8FC", color: "#174EA6", fontWeight: 600, fontSize: "0.78rem" }}>Learn</span>
          <span style={{ ...mono, padding: "4px 14px", borderRadius: "999px", border: "1.5px solid #1a1a1a", background: "#FADAD8", color: "#A50E0E", fontWeight: 600, fontSize: "0.78rem" }}>Build</span>
          <span style={{ ...mono, padding: "4px 14px", borderRadius: "999px", border: "1.5px solid #1a1a1a", background: "#FEF0C3", color: "#8D5B00", fontWeight: 600, fontSize: "0.78rem" }}>Share</span>
          <span style={{ ...mono, padding: "4px 14px", borderRadius: "999px", border: "1.5px solid #1a1a1a", background: "#D4F1DC", color: "#0D652D", fontWeight: 600, fontSize: "0.78rem" }}>Repeat</span>
        </div>
        <div className="sectionhead">
          <h2>Developer Verticals</h2>
          <span className="filetag">/tracks/4-pillars</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1.25rem" }}>
          {[
            { num: "TRACK 01 · WEB & CLOUD", color: "#4285F4", title: "Web & Cloud", desc: "Full-stack engineering, Next.js, and scalable cloud architecture." },
            { num: "TRACK 02 · AI & ML", color: "#EA4335", title: "AI & Machine Learning", desc: "Applied computer vision, LLMs, and hands-on model workshops." },
            { num: "TRACK 03 · MOBILE", color: "#FBBC04", title: "Android & Flutter", desc: "Cross-platform mobile apps built from zero to Play Store." },
            { num: "TRACK 04 · OPEN SOURCE", color: "#34A853", title: "UI/UX & Open Source", desc: "Design systems, accessibility, and community open-source sprints." },
          ].map((track) => (
            <div key={track.num} className="card" style={{ ...retroWindow, padding: "1.35rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.55rem" }}>
                <span style={{ ...mono, fontSize: "0.7rem", opacity: 0.7 }}>{track.num}</span>
                <span style={{ width: 11, height: 11, borderRadius: "3px", background: track.color, border: "1.5px solid #1a1a1a" }} />
              </div>
              <h3 style={{ fontWeight: 600, fontSize: "1.18rem", letterSpacing: "-0.01em", marginBottom: "0.4rem" }}>{track.title}</h3>
              <p style={{ fontSize: "0.9rem", opacity: 0.8, lineHeight: 1.5 }}>{track.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED RECAP RETRO WINDOW */}
      <section className="wrap" style={{ marginTop: "4rem" }}>
        <div className="sectionhead">
          <h2><Sparkles size={22} /> Featured Recap</h2>
          <span className="filetag">/recap/campus-edition.log</span>
        </div>
        <div className="card" style={{ ...retroWindow, marginTop: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.55rem 1.1rem", borderBottom: "1.5px solid currentColor", background: "rgba(128,128,128,0.06)" }}>
            <div style={{ display: "flex", gap: "6px" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#EA4335", border: "1px solid #1a1a1a" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FBBC04", border: "1px solid #1a1a1a" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#34A853", border: "1px solid #1a1a1a" }} />
            </div>
            <span style={{ ...mono, fontSize: "0.72rem", opacity: 0.7 }}>devfest_campus_recap.md</span>
          </div>

          <div style={{ padding: "1.75rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.75rem", alignItems: "center" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem", padding: "1rem", borderRadius: "12px", border: "1.5px dashed currentColor" }} aria-hidden="true">
              <div style={{ height: "68px", borderRadius: "10px", background: "#4285F4", border: "1.5px solid #1a1a1a" }} />
              <div style={{ height: "68px", borderRadius: "999px", background: "#EA4335", border: "1.5px solid #1a1a1a" }} />
              <div style={{ height: "68px", borderRadius: "999px", background: "#FBBC04", border: "1.5px solid #1a1a1a" }} />
              <div style={{ height: "68px", borderRadius: "10px", background: "#34A853", border: "1.5px solid #1a1a1a" }} />
            </div>

            <div>
              <span style={{ ...mono, fontSize: "0.72rem", opacity: 0.7, display: "block", marginBottom: "0.45rem" }}>
                CAMPUS EDITION &middot; SAMPLE ARCHIVE
              </span>
              <h3 style={{ fontSize: "1.45rem", fontWeight: 600, letterSpacing: "-0.015em", marginBottom: "0.5rem" }}>
                DevFest Campus Edition 2026
              </h3>
              <p style={{ fontSize: "0.93rem", opacity: 0.82, lineHeight: 1.6, marginBottom: "1rem" }}>
                A full Saturday of student tech talks, live architecture walkthroughs, and hands-on coding labs across web, cloud, and on-device AI.
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
                <span style={{ ...mono, fontSize: "0.74rem", padding: "3px 10px", borderRadius: "6px", border: "1.5px solid currentColor" }}>On-Device AI</span>
                <span style={{ ...mono, fontSize: "0.74rem", padding: "3px 10px", borderRadius: "6px", border: "1.5px solid currentColor" }}>Cloud Deployments</span>
                <span style={{ ...mono, fontSize: "0.74rem", padding: "3px 10px", borderRadius: "6px", border: "1.5px solid currentColor" }}>Accessible UI</span>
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

      {/* 6. RULE-COMPLIANT FOOTER & CREDITS */}
      <footer style={{ marginTop: "4.5rem", borderTop: "2px solid currentColor", padding: "2.5rem 0" }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
          <div>
            <h3 style={{ fontWeight: 600, fontSize: "1.05rem", marginBottom: "0.5rem" }}>GDG on Campus &bull; RVCE</h3>
            <p style={{ fontSize: "0.86rem", opacity: 0.8, lineHeight: 1.6 }}>
              Student developer chapter at RV College of Engineering, Bengaluru. Independent community group; not an official Google product.
            </p>
          </div>

          <div>
            <h4 style={{ ...mono, fontWeight: 600, fontSize: "0.76rem", textTransform: "uppercase", marginBottom: "0.6rem" }}>
              /navigation
            </h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.9rem" }}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/events">Events</Link></li>
              <li><Link href="/team">Team</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ ...mono, fontWeight: 600, fontSize: "0.76rem", textTransform: "uppercase", marginBottom: "0.6rem" }}>
              /credits &amp; compliance
            </h4>
            <p style={{ fontSize: "0.82rem", opacity: 0.78, lineHeight: 1.55 }}>
              Built with Next.js &amp; Tailwind CSS. Icons by Lucide React; fonts via Google Fonts. All events, handles, and member profiles shown are sample mock data.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
