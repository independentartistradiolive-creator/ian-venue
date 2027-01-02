import React from "react";
export default function ArenaConsole() {
  return (
    <div className="relative mx-auto w-full max-w-[1380px]">
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-red-950/30 via-black/90 to-cyan-950/30 shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(239,68,68,0.22),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(34,211,238,0.22),transparent_45%)]" />
        <div className="relative z-10 mx-auto flex justify-center px-2 py-4 sm:py-6">
          <iframe src="/iar-player.html" title="Independent Artist Radio Live Console" className="h-[920px] w-full max-w-[540px] rounded-3xl border-0 bg-transparent sm:h-[960px]" allow="autoplay; clipboard-write" />
        </div>
      </div>
    </div>
  );
}
