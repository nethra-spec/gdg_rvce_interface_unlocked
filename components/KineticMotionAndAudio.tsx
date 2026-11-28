"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";

/**
 * Original Web Audio API chiptune synth:
 * Heavy war-drum bass stomps + driving minor-pentatonic plucked-string motif
 * inspired by dramatic boss-entrance themes (100% original procedural synthesis, copyright-safe).
 */
export function KineticMotionAndAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const playStep = useCallback((ctx: AudioContext, step: number) => {
    const now = ctx.currentTime;

    // 1. Heavy War-Drum / Bass Stomp on beats 0, 3, 4, 6 (16-step bar)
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
    // Frequencies (Hz): D4=293.66, F4=349.23, G4=392.00, A4=440.00, C5=523.25, D5=587.33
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

      // Slight pitch slide for expressive string-bend bite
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
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      if (timerRef.current) window.clearInterval(timerRef.current);

      setIsPlaying(true);
      // 132 BPM 16th-note pulse (~113ms per step)
      timerRef.current = window.setInterval(() => {
        if (audioCtxRef.current) {
          playStep(audioCtxRef.current, stepRef.current);
          stepRef.current += 1;
        }
      }, 115);
    } catch {
      // Ignore if browser blocks audio context
    }
  }, [playStep]);

  const stopSynth = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  // Auto-start dramatic entrance theme on first user gesture (browser policy compliant)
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

  // Scroll-reveal observer for every section on the homepage
  useEffect(() => {
    const sections = document.querySelectorAll("#main section");
    sections.forEach((sec) => sec.classList.add("kinetic-reveal"));

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("kinetic-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((sec) => obs.observe(sec));
    return () => obs.disconnect();
  }, []);

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  };

  return (
    <>
      {/* GLOBAL CONTINUOUS MOTION STYLES FOR THE HOMEPAGE */}
      <style>{`
        /* 1. R-V-C-E Hero Letters Wave Bounce */
        @keyframes rvceLetterWave {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-7px) rotate(-3deg); }
          50% { transform: translateY(0px) rotate(0deg); }
          75% { transform: translateY(-3px) rotate(2deg); }
        }
        .hero h1 .letters em {
          display: inline-block;
          animation: rvceLetterWave 2.6s ease-in-out infinite;
        }
        .hero h1 .letters em:nth-child(1) { animation-delay: 0s; }
        .hero h1 .letters em:nth-child(2) { animation-delay: 0.18s; }
        .hero h1 .letters em:nth-child(3) { animation-delay: 0.36s; }
        .hero h1 .letters em:nth-child(4) { animation-delay: 0.54s; }

        /* 2. Blinking Terminal Underscore & Eyebrow Pulse */
        @keyframes cursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hero h1 .underscore {
          animation: cursorBlink 0.9s steps(1) infinite;
        }

        /* 3. Continuous Subtle Staggered Breathing on All Retro OS Cards */
        @keyframes retroCardFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        #main .card {
          animation: retroCardFloat 4.4s ease-in-out infinite;
          will-change: transform;
        }
        #main .card:nth-child(2n) { animation-delay: 0.7s; }
        #main .card:nth-child(3n) { animation-delay: 1.4s; }
        #main .card:nth-child(4n) { animation-delay: 2.1s; }
        #main .card:hover {
          animation-play-state: paused;
          transform: translateY(-8px) scale(1.015) !important;
        }

        /* 4. Status Bar 4-Colour Bits Sequential Pulse */
        @keyframes bitBounce {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.65); }
        }
        .statusbar .colorbits b {
          display: inline-block;
          animation: bitBounce 1.4s ease-in-out infinite;
        }
        .statusbar .colorbits b:nth-child(1) { animation-delay: 0s; }
        .statusbar .colorbits b:nth-child(2) { animation-delay: 0.2s; }
        .statusbar .colorbits b:nth-child(3) { animation-delay: 0.4s; }
        .statusbar .colorbits b:nth-child(4) { animation-delay: 0.6s; }

        /* 5. Smooth Scroll-In Choreography for Sections */
        .kinetic-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .kinetic-reveal.kinetic-visible {
          opacity: 1;
          transform: translateY(0px);
        }

        /* 6. Floating Ambient Pixel Shapes */
        @keyframes orbitSpin {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(180deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }
        .ambient-orbit-shape {
          animation: orbitSpin 9s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero h1 .letters em,
          #main .card,
          .statusbar .colorbits b,
          .ambient-orbit-shape {
            animation: none !important;
          }
          .kinetic-reveal {
            opacity: 1 !important;
            transform: none !important;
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
            right: "3.5%",
            width: "14px",
            height: "14px",
            border: "2px solid #FBBC04",
            borderRadius: "3px",
            opacity: 0.55,
          }}
        />
        <div
          className="ambient-orbit-shape"
          style={{
            position: "absolute",
            top: "44%",
            left: "2.8%",
            width: "12px",
            height: "12px",
            background: "#4285F4",
            borderRadius: "50%",
            opacity: 0.45,
            animationDuration: "7s",
          }}
        />
        <div
          className="ambient-orbit-shape"
          style={{
            position: "absolute",
            top: "72%",
            right: "2.8%",
            fontSize: "16px",
            color: "#EA4335",
            fontWeight: 800,
            opacity: 0.55,
            animationDuration: "8s",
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
