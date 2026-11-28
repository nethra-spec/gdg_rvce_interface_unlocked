
import { PixelDinoRunner } from "@/components/PixelDinoRunner";
import Link from "next/link";
import Image from "next/image";
import Artwork from "@/components/artwork";
import { ArrowRight, CalendarDays, Users, Search, CornerDownLeft, Terminal, LayoutGrid, MapPin } from "lucide-react";
import Highlights from "@/components/highlights";

export default function Home() {
  return (
    <main id="main">
      <PixelDinoRunner />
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
              <input name="q" aria-label="Search events and workshops" placeholder="Search events, workshops, and more..." />
              <button aria-label="Submit event search"><CornerDownLeft size={15} /></button>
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

      <div className="statusbar">
        <div className="wrap flex items-center justify-between">
          <span><i /> SYSTEM ONLINE</span>
          <span><MapPin size={13} /> BENGALURU, IN</span>
          <span className="colorbits" aria-hidden="true"><b /><b /><b /><b /></span>
        </div>
      </div>

      <section className="wrap board">
        <div className="sectionhead">
          <h2><LayoutGrid size={23} /> Community Board</h2>
          <span className="filetag">/home/highlights</span>
        </div>
        <Highlights />
      </section>

      <section className="wrap" style={{ marginTop: "3rem", marginBottom: "3rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <span style={{ padding: "4px 14px", borderRadius: "999px", border: "2px solid #1a1a1a", background: "#DCE8FC", color: "#174EA6", fontWeight: 700, fontSize: "0.85rem" }}>Learn</span>
          <span style={{ padding: "4px 14px", borderRadius: "999px", border: "2px solid #1a1a1a", background: "#FADAD8", color: "#A50E0E", fontWeight: 700, fontSize: "0.85rem" }}>Build</span>
          <span style={{ padding: "4px 14px", borderRadius: "999px", border: "2px solid #1a1a1a", background: "#FEF0C3", color: "#8D5B00", fontWeight: 700, fontSize: "0.85rem" }}>Share</span>
          <span style={{ padding: "4px 14px", borderRadius: "999px", border: "2px solid #1a1a1a", background: "#D4F1DC", color: "#0D652D", fontWeight: 700, fontSize: "0.85rem" }}>Repeat</span>
        </div>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.5rem" }}>Explore Our Developer Verticals</h2>
        <p style={{ opacity: 0.8, marginBottom: "1.5rem" }}>Hands-on tracks led by student builders across RVCE.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
          <div className="card" style={{ padding: "1.25rem", border: "2px solid currentColor", borderLeft: "6px solid #4285F4" }}>
            <h3 style={{ fontWeight: 800, marginBottom: "0.35rem" }}>Web & Cloud</h3>
            <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>Full-stack engineering, Next.js, and scalable cloud architecture.</p>
          </div>
          <div className="card" style={{ padding: "1.25rem", border: "2px solid currentColor", borderLeft: "6px solid #EA4335" }}>
            <h3 style={{ fontWeight: 800, marginBottom: "0.35rem" }}>AI & Machine Learning</h3>
            <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>Applied computer vision, LLMs, and hands-on model workshops.</p>
          </div>
          <div className="card" style={{ padding: "1.25rem", border: "2px solid currentColor", borderLeft: "6px solid #FBBC04" }}>
            <h3 style={{ fontWeight: 800, marginBottom: "0.35rem" }}>Android & Flutter</h3>
            <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>Cross-platform mobile apps built from zero to Play Store.</p>
          </div>
          <div className="card" style={{ padding: "1.25rem", border: "2px solid currentColor", borderLeft: "6px solid #34A853" }}>
            <h3 style={{ fontWeight: 800, marginBottom: "0.35rem" }}>UI/UX & Open Source</h3>
            <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>Design systems, accessibility, and community open-source sprints.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
