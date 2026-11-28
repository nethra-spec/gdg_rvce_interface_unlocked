"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, SkipForward, Radio, Volume2 } from "lucide-react";

const TECH_MOOD_TRACKS = [
  {
    id: "boss",
    code: "CH 01 // BOSS ENTRANCE",
    title: "Jade Spirit Arrival",
    bpm: 115, // ms per 16th note (~130 BPM)
    color: "#34A853",
    melody: [
      293.66, null, 293.66, 349.23,
      392.00, null, 440.00, 392.00,
      349.23, null, 293.66, 261.63,
      293.66, 440.00, 392.00, 349.23,
      293.66, null, 440.00, null,
      523.25, 440.00, 392.00, 349.23,
      392.00, null, 440.00, 523.25,
      587.33, null, 440.00, null,
    ],
    drums: [1, 0, 0, 0.7, 1, 0, 0.85, 0, 1, 0, 0, 0.7, 1, 0, 0.9, 0.6],
  },
  {
    id: "lofi",
    code: "CH 02 // LATE NIGHT BUILD",
    title: "Silicon Chiptune Drift",
    bpm: 145,
    color: "#4285F4",
    melody: [
      329.63, null, 392.00, null,
      493.88, null, 392.00, null,
      293.66, null, 349.23, null,
      440.00, null, 349.23, null,
    ],
    drums: [0.8, 0, 0, 0, 0.6, 0, 0.5, 0, 0.8, 0, 0, 0, 0.6, 0, 0, 0],
  },
  {
    id: "sprint",
    code: "CH 03 // HACKATHON SPRINT",
    title: "Overclocked 8-Bit",
    bpm: 105,
    color: "#EA4335",
    melody: [
      440.00, 523.25, 659.25, 523.25,
      587.33, 659.25, 783.99, 659.25,
      523.25, 587.33, 659.25, 440.00,
      392.00, 440.00, 523.25, null,
    ],
    drums: [1, 0, 0.6, 0, 1, 0, 0.6, 0.6, 1, 0, 0.6, 0, 1, 0.7, 0.8, 0.8],
  },
];

export function TechMoodPlayer() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true); // Starts active on page load
  const [stepVisual, setStepVisual] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const userPausedRef = useRef(false);

  const currentTrack = TECH_MOOD_TRACKS[trackIdx];

  const triggerStepSound = useCallback(
    (ctx: AudioContext, step: number, track: (typeof TECH_MOOD_TRACKS)[number]) => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;

      // Percussion / War-Drum Stomp
      const drumVel = track.drums[step % track.drums.length];
      if (drumVel > 0) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(115, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.22);

        gain.gain.setValueAtTime(0.26 * drumVel, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.26);
      }

      // Plucked Lead Synth
      const freq = track.melody[step % track.melody.length];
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
    },
    []
  );

  // Initialize AudioContext immediately on mount + unlock cleanly on first gesture if browser suspends autoplay
  useEffect(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (!audioCtxRef.current && AudioCtx) {
      audioCtxRef.current = new AudioCtx();
    }

    const tryResume = () => {
      if (!userPausedRef.current && audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
    };

    tryResume();
    window.addEventListener("pointerdown", tryResume);
    window.addEventListener("keydown", tryResume);
    window.addEventListener("touchstart", tryResume);

    return () => {
      window.removeEventListener("pointerdown", tryResume);
      window.removeEventListener("keydown", tryResume);
      window.removeEventListener("touchstart", tryResume);
    };
  }, []);

  // Sequencer loop
  useEffect(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (!isPlaying) return;

    timerRef.current = window.setInterval(() => {
      const s = stepRef.current;
      setStepVisual(s % 8);
      if (audioCtxRef.current) {
        triggerStepSound(audioCtxRef.current, s, currentTrack);
      }
      stepRef.current += 1;
    }, currentTrack.bpm);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPlaying, currentTrack, triggerStepSound]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    setIsPlaying((prev) => {
      const next = !prev;
      userPausedRef.current = !next;
      return next;
    });
  };

  const nextTrack = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    userPausedRef.current = false;
    stepRef.current = 0;
    setTrackIdx((i) => (i + 1) % TECH_MOOD_TRACKS.length);
    setIsPlaying(true);
  };

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  };

  return (
    <div
      className="card"
      style={{
        borderRadius: "16px",
        border: "2px solid currentColor",
        boxShadow: "0 4px 0 currentColor",
        padding: "1.15rem 1.25rem",
        background: "var(--background)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.55rem" }}>
        <span style={{ ...mono, fontSize: "0.7rem", fontWeight: 700, color: currentTrack.color, display: "inline-flex", alignItems: "center", gap: "5px" }}>
          <Radio size={13} /> TECH MOOD // {currentTrack.code}
        </span>
        <Volume2 size={15} color={currentTrack.color} />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: "1.05rem" }}>{currentTrack.title}</div>
          {/* Live Equalizer Bars */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: "3px", height: "16px", marginTop: "0.45rem" }}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => {
              const activeH = isPlaying ? 6 + ((stepVisual + bar * 3) % 5) * 2.5 : 4;
              return (
                <span
                  key={bar}
                  style={{
                    width: "4px",
                    height: `${activeH}px`,
                    borderRadius: "2px",
                    background: currentTrack.color,
                    transition: "height 0.1s ease",
                  }}
                />
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause Tech Mood synth" : "Play Tech Mood synth"}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              border: "2px solid currentColor",
              background: isPlaying ? currentTrack.color : "transparent",
              color: isPlaying ? "#ffffff" : "inherit",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>

          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next Tech Mood track"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              border: "2px solid currentColor",
              background: "transparent",
              color: "inherit",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <SkipForward size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
