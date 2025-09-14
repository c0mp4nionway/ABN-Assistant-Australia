"use client";

import React from "react";

export default function BackgroundCC() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [perspective:1200px]"
    >
      {/* softly moving gradient disc */}
      <div className="absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.08] blur-3xl will-change-transform animate-slow-spin"
           style={{
             background:
               "conic-gradient(from 0deg at 50% 50%, rgba(0,0,0,.35), rgba(0,0,0,0) 30%, rgba(0,0,0,.35) 60%, rgba(0,0,0,0) 90%, rgba(0,0,0,.35) 100%)",
           }}
      />

      {/* big 3D watermark text */}
      <div className="absolute inset-0 flex items-center justify-center will-change-transform animate-float-tilt">
        <div className="select-none text-[14vw] font-black tracking-tight text-black/5 drop-shadow-sm [transform-style:preserve-3d]">
          CC
          <span className="ml-6 text-[3vw] align-super font-semibold tracking-widest">CIRCLE CONTRACTING</span>
        </div>
      </div>
    </div>
  );
}
