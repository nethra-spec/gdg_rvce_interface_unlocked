"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";

/**
 * Original Web Audio API chiptune synth + Real-Time Scroll-Driven Kinetic Choreography
 * (Makes every section & card glide, tilt, spin icons, and draw 4-colour scroll bars like the Roadmap).
 */
export function KineticMotionAndAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const playStep = useCallback((ctx: AudioContext, step: number) => {
    const now = ctx.currentTime;

    // 1. Heavy War-Drum / Bass Stomp
    const drumPattern = [1, 0, 0, 0.7, 1, 0, 0.85, 0, 1, 0, 0, 0.7, 1, 0, 0.9, 0.6];
    const drumVel = drumPattern[step % 16];
    if (drumVel > 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.22);

      gain.gain.setValueAtTime(0.28 * drumVel, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    }

    // 2. Driving D-Minor Pentatonic Plucked-String / Erhu Lead Riff
    const melody: (number | null)[] = [
      293.66, null, 293.66, 349.23,
      392.00, null, 440.00, 392.00,
      349.23, null, 293.66, 261.63,
      293.66, 440.00, 392.00, 349.23,
      293.66, null, 440.00, null,
      523.25, 440.00, 392.00, 349.23,
      392.00, null, 440.00, 523.25,
      587.33, null, 440.00, null,
    ];

    const freq = melody[step % melody.length];
    if (freq) {
      const lead = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      lead.type = "sawtooth";
      sub.type = "square";
      lead.frequency.setValueAtTime(freq, now);
      sub.frequency.setValueAtTime(freq * 0.5, now);
      lead.frequency.exponentialRampToValueAtTime(freq * 1.012, now + 0.08);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1650, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 0.24);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

      lead.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      lead.start(now);
      sub.start(now);
      lead.stop(now + 0.27);
      sub.stop(now + 0.27);
    }
  }, []);

  const startSynth = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      if (timerRef.current) window.clearInterval(timerRef.current);

      setIsPlaying(true);
      timerRef.current = window.setInterval(() => {
        if (audioCtxRef.current) {
          playStep(audioCtxRef.current, stepRef.current);
          stepRef.current += 1;
        }
      }, 115);
    } catch {
      // Ignore if blocked
    }
  }, [playStep]);

  const stopSynth = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    const unlockAudio = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        startSynth();
      }
    };
    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [hasInteracted, startSynth]);

  // REAL-TIME SCROLL-DRIVEN ENGINE (Same dramatic motion as Season Roadmap!)
  useEffect(() => {
    // Inject a 4-colour scroll progress bar under every section header
    const headers = document.querySelectorAll("#main .sectionhead");
    headers.forEach((h) => {
      if (!h.querySelector(".scroll-ribbon-track")) {
        const track = document.createElement("div");
        track.className = "scroll-ribbon-track";
        const fill = document.createElement("div");
        fill.className = "scroll-ribbon-fill";
        track.appendChild(fill);
        h.appendChild(track);
      }
    });

    const updateScrollKinematics = () => {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;

      // 1. Animate every section header icon + horizontal 4-colour progress ribbon
      document.querySelectorAll<HTMLElement>("#main .sectionhead").forEach((head) => {
        const rect = head.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.55)));
        const fill = head.querySelector<HTMLElement>(".scroll-ribbon-fill");
        if (fill) fill.style.width = `${progress * 100}%`;

        const icon = head.querySelector<SVGElement>("h2 svg");
        if (icon) {
          icon.style.transform = `rotate(${(1 - progress) * -140}deg) scale(${0.7 + progress * 0.35})`;
        }
      });

      // 2. Make EVERY card across the entire page physically glide in from left/right,
      //    rotate into place, and pop with spring physics just like the Roadmap!
      const cards = document.querySelectorAll<HTMLElement>(
        "#main .card, #main .board article, #main .board .card"
      );

      cards.forEach((card, idx) => {
        // Skip cards inside the Season Roadmap itself (it already has its own timeline transform)
        if (card.closest("[data-roadmap-timeline]")) return;

        const rect = card.getBoundingClientRect();
        // Progress goes 0 (below viewport) -> 1 (comfortably in view)
        const raw = (vh * 0.94 - rect.top) / (vh * 0.45);
        const p = Math.max(0, Math.min(1, raw));
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - p, 3);

        const dir = idx % 2 === 0 ? -1 : 1; // Alternate sliding from left and right
        const slideX = (1 - eased) * 44 * dir;
        const slideY = (1 - eased) * 28;
        const rot = (1 - eased) * 4.5 * dir;
        const scale = 0.9 + eased * 0.1;

        // Subtle continuous scroll-wave offset once entered so cards keep gliding as you scroll
        const waveY = eased > 0.95 ? Math.sin(scrollY * 0.008 + idx * 1.1) * 5 : 0;

        card.style.opacity = `${0.25 + eased * 0.75}`;
        card.style.transform = `translate3d(${slideX}px, ${slideY + waveY}px, 0) rotate(${rot}deg) scale(${scale})`;

        // Spin the icon inside each card in sync with scroll!
        const cardIcon = card.querySelector<SVGElement>("svg");
        if (cardIcon) {
          cardIcon.style.transform = `rotate(${(1 - eased) * -90 + waveY * 2.5}deg) scale(${0.85 + eased * 0.2})`;
        }
      });
    };

    window.addEventListener("scroll", updateScrollKinematics, { passive: true });
    window.addEventListener("resize", updateScrollKinematics, { passive: true });
    updateScrollKinematics();

    return () => {
      window.removeEventListener("scroll", updateScrollKinematics);
      window.removeEventListener("resize", updateScrollKinematics);
    };
  }, []);

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  };

  return (
    <>
      <style>{`
        /* 1. R-V-C-E Hero Letters Wave Bounce */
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

        /* 2. Blinking Terminal Underscore */
        @keyframes cursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hero h1 .underscore {
          animation: cursorBlink 0.85s steps(1) infinite;
        }

        /* 3. Smooth hardware-accelerated transitions for scroll-driven cards & icons */
        #main .card,
        #main .board article {
          will-change: transform, opacity;
          transition: box-shadow 0.25s ease;
        }
        #main .card:hover,
        #main .board article:hover {
          box-shadow: 0 8px 0 currentColor !important;
        }
        #main .sectionhead h2 svg,
        #main .card svg {
          transition: transform 0.12s ease-out;
          transform-origin: center;
        }

        /* 4. 4-Colour Scroll-Drawn Ribbon Under Every Section Header */
        #main .sectionhead {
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

        /* 5. Status Bar 4-Colour Bits Sequential Bounce */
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

        /* 6. Floating Ambient Pixel Shapes */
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

      {/* FLOATING BOSS-ENTRANCE CHIPTUNE SYNTH CONTROLLER */}
      <button
        type="button"
        onClick={() => {
          setHasInteracted(true);
          if (isPlaying) stopSynth();
          else startSynth();
        }}
        aria-label={isPlaying ? "Mute entrance synth theme" : "Play entrance synth theme"}
        style={{
          ...mono,
          position: "fixed",
          bottom: "1.15rem",
          right: "1.15rem",
          zIndex: 60,
          display: "inline-flex",
          alignItems: "center",
          gap: "0.45rem",
          padding: "0.5rem 0.95rem",
          borderRadius: "999px",
          border: "2px solid currentColor",
          boxShadow: "0 3px 0 currentColor",
          background: isPlaying ? "#34A853" : "var(--background)",
          color: isPlaying ? "#ffffff" : "inherit",
          fontSize: "0.73rem",
          fontWeight: 700,
          cursor: "pointer",
          transition: "transform 0.2s ease, background 0.2s ease",
        }}
      >
        {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span>{isPlaying ? "BOSS_THEME.MID // ON" : "PLAY ENTRANCE THEME"}</span>
        {isPlaying && <Sparkles size={13} />}
      </button>
    </>
  );
}
