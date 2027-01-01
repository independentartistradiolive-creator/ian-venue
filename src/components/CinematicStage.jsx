import React from 'react';

export default function CinematicStage() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030408]">
      <div className="absolute -left-24 top-0 h-[560px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,65,0,0.34)_0%,rgba(220,38,38,0.14)_45%,transparent_72%)] blur-2xl" />
      <div className="absolute -right-24 top-0 h-[560px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,210,255,0.32)_0%,rgba(37,99,235,0.14)_45%,transparent_72%)] blur-2xl" />
      <div className="absolute top-0 left-1/4 h-[480px] w-64 -rotate-12 bg-gradient-to-b from-orange-500/15 via-red-600/5 to-transparent blur-2xl" />
      <div className="absolute top-0 right-1/4 h-[480px] w-64 rotate-12 bg-gradient-to-b from-cyan-400/15 via-sky-500/5 to-transparent blur-2xl" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-[linear-gradient(180deg,transparent_0%,rgba(255,55,0,0.08)_55%,rgba(0,210,255,0.08)_100%)]" />
    </div>
  );
}