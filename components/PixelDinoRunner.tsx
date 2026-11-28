"use client";
import React, { useState } from "react";

export function PixelDinoRunner() {
  const [jumping, setJumping] = useState(false);
  const triggerJump = () => {
    if (jumping) return;
    setJumping(true);
    setTimeout(() => setJumping(false), 500);
  };

  return (
    <div onClick={triggerJump} title="Click Dino to Jump!" className="relative w-full h-9 overflow-hidden border-b-2 border-foreground/20 bg-background/80 cursor-pointer select-none">
      <style>{`
        @keyframes dino-run-across { 0% { transform: translateX(-40px); } 100% { transform: translateX(100vw); } }
        @keyframes dino-leg-step { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .animate-dino-track { animation: dino-run-across 14s linear infinite; }
        .animate-leg-a { animation: dino-leg-step 0.24s steps(1) infinite; }
        .animate-leg-b { animation: dino-leg-step 0.24s steps(1) infinite reverse; }
      `}</style>
      <div className={`absolute bottom-0.5 left-0 animate-dino-track transition-transform duration-300 ${jumping ? "-translate-y-4" : "translate-y-0"}`}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-foreground" aria-label="Pixel T-Rex runner">
          <rect x="12" y="2" width="9" height="6" />
          <rect x="14" y="4" width="1.5" height="1.5" fill="var(--background, #fff)" />
          <rect x="17" y="8" width="4" height="1.5" />
          <rect x="10" y="7" width="5" height="8" />
          <rect x="7" y="10" width="5" height="6" />
          <rect x="15" y="10" width="2.5" height="1.5" />
          <rect x="16.5" y="11" width="1" height="1.5" />
          <rect x="3" y="11" width="4" height="3" />
          <rect x="1" y="9" width="2" height="3" />
          <g className="animate-leg-a"><rect x="8" y="16" width="2" height="5" /><rect x="8" y="20" width="3.5" height="1.5" /></g>
          <g className="animate-leg-b"><rect x="12" y="16" width="2" height="5" /><rect x="12" y="20" width="3.5" height="1.5" /></g>
        </svg>
      </div>
    </div>
  );
}
