"use client";

import { useState } from "react";
import Image from "next/image";
import Artwork from "@/components/artwork";
import { Terminal } from "lucide-react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  symbol: string;
  size: number;
}

const COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];
const SYMBOLS = ["✦", "+", "★", "◆"];

export function InteractiveComputerStage() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const spawnBurst = (clientX: number, clientY: number, rect: DOMRect, count = 8) => {
    const relX = clientX - rect.left;
    const relY = clientY - rect.top;
    const batch: Sparkle[] = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 28 + Math.random() * 44;
      return {
        id: Date.now() + Math.random() + i,
        x: relX,
        y: relY,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 14,
        color: COLORS[i % COLORS.length],
        symbol: SYMBOLS[i % SYMBOLS.length],
        size: 13 + Math.floor(Math.random() * 7),
      };
    });

    setSparkles((prev) => [...prev.slice(-24), ...batch]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => !batch.some((b) => b.id === s.id)));
    }, 750);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 9, ry: nx * 11, hovered: true });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(e.clientX, e.clientY, rect, 7);
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(e.clientX, e.clientY, rect, 12);
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <figure
      className="machine"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      title="Hover or click to spark!"
      style={{
        position: "relative",
        cursor: "pointer",
        userSelect: "none",
        perspective: "900px",
      }}
    >
      <style>{`
        @keyframes computerBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes pixelSparklePop {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.4) rotate(0deg);
          }
          65% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.25) rotate(110deg);
          }
        }
        .computer-float-wrap {
          animation: computerBob 4.2s ease-in-out infinite;
          transition: transform 0.18s ease-out, filter 0.25s ease;
        }
        .computer-float-wrap:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .computer-float-wrap { animation: none !important; }
        }
      `}</style>

      {/* Ambient Corner Pixel Sparkles */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "8%",
          right: "10%",
          color: "#FBBC04",
          fontSize: "1.15rem",
          pointerEvents: "none",
          zIndex: 4,
          opacity: tilt.hovered ? 1 : 0.65,
          transform: tilt.hovered ? "scale(1.35) rotate(25deg)" : "scale(1)",
          transition: "all 0.25s ease",
        }}
      >
        ✦
      </span>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "22%",
          left: "7%",
          color: "#4285F4",
          fontSize: "1rem",
          pointerEvents: "none",
          zIndex: 4,
          opacity: tilt.hovered ? 1 : 0.6,
          transform: tilt.hovered ? "scale(1.3) rotate(-20deg)" : "scale(1)",
          transition: "all 0.25s ease",
        }}
      >
        ✦
      </span>

      {/* Interactive Sparkle Burst Particles */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          style={
            {
              position: "absolute",
              left: s.x,
              top: s.y,
              color: s.color,
              fontSize: `${s.size}px`,
              fontWeight: 800,
              pointerEvents: "none",
              zIndex: 20,
              textShadow: "0 1px 0 rgba(0,0,0,0.25)",
              "--dx": `${s.dx}px`,
              "--dy": `${s.dy}px`,
              animation: "pixelSparklePop 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            } as React.CSSProperties
          }
        >
          {s.symbol}
        </span>
      ))}

      {/* 3D Tilting + Gently Floating Computer */}
      <div
        className="computer-float-wrap"
        style={{
          transform: tilt.hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.025)`
            : undefined,
          filter: tilt.hovered
            ? "drop-shadow(0 12px 22px rgba(66, 133, 244, 0.22))"
            : undefined,
        }}
      >
        <Artwork label="campus-computer.png">
          <Image
            src="/campus-computer.png"
            width={700}
            height={467}
            alt="Pixel-art desktop computer with a blue code screen, keyboard, and mouse"
            priority
          />
        </Artwork>
      </div>

      <figcaption>
        <Terminal size={13} /> hello_world.exe <i />
      </figcaption>
    </figure>
  );
}
