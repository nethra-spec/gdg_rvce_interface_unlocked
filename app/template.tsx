"use client";
import React from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-page-enter">
      <style>{`
        @keyframes page-enter {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-page-enter {
          animation: page-enter 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>
      {children}
    </div>
  );
}
