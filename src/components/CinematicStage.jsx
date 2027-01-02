import React from "react";

export default function CinematicStage() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070d]">
      <div className="absolute -left-24 top-0 h-[520px] w-[520px] rounded-full bg-red-600/15 blur-[140px]" />
      <div className="absolute -right-24 top-10 h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-[140px]" />
      <div className="absolute bottom-0 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[150px]" />
    </div>
  );
}
