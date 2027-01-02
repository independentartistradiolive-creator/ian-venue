import React from "react";
import { Flame } from "lucide-react";

const SLOTS = [
  { rank: 2, f: { top: "66.8%", left: "3.1%", width: "22.1%", height: "22.8%" }, b: { top: "91.6%", left: "10.3%", width: "12.0%", height: "3.4%" } },
  { rank: 3, f: { top: "66.8%", left: "27.1%", width: "21.8%", height: "22.8%" }, b: { top: "91.6%", left: "34.3%", width: "12.0%", height: "3.4%" } },
  { rank: 4, f: { top: "66.8%", left: "51.1%", width: "21.8%", height: "22.8%" }, b: { top: "91.6%", left: "58.3%", width: "12.0%", height: "3.4%" } },
  { rank: 5, f: { top: "66.8%", left: "75.1%", width: "22.1%", height: "22.8%" }, b: { top: "91.6%", left: "82.3%", width: "12.0%", height: "3.4%" } },
];

export default function ChampionStage({ topFive = [], onSelectTrack }) {
  const champ = topFive[0] || null;

  return (
    <section className="relative mx-auto w-full max-w-[780px] select-none">
      <div className="relative w-full overflow-hidden rounded-3xl border-2 border-amber-400/50 shadow-[0_0_50px_rgba(245,158,11,0.28)]">
        <img src="/iar-champion-stage.jpg" alt="Team IAR Champion" className="pointer-events-none block w-full object-cover" />

        <button
          type="button"
          onClick={() => champ && onSelectTrack?.(champ)}
          style={{ top: "23.2%", left: "30.8%", width: "38.4%", height: "33.4%" }}
          className="group absolute z-10 flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-black/95 transition hover:scale-[1.015]"
        >
          {champ ? (
            <>
              <div className="min-h-0 w-full flex-1 overflow-hidden">
                <img src={champ.art || "/iar-logo.png"} alt={champ.title} onError={(e) => { e.currentTarget.src = "/iar-logo.png"; }} className="h-full w-full object-cover" />
              </div>
              <div className="shrink-0 border-t border-amber-400/40 bg-black/95 px-2 py-1 text-center">
                <div className="truncate text-[11px] font-black leading-tight text-white sm:text-base">{champ.title}</div>
                <div className="truncate text-[9px] font-bold leading-tight text-amber-300 sm:text-xs">{champ.artist}</div>
              </div>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center">
              <img src="/iar-logo.png" alt="IAR" className="mb-1 h-10 w-10 rounded-full opacity-75" />
              <span className="text-[10px] font-black uppercase text-amber-300">Crown Open</span>
            </div>
          )}
        </button>

        <div style={{ top: "53.5%", left: "22.3%", width: "12.0%", height: "3.7%" }} className="pointer-events-none absolute z-20 flex items-center justify-center gap-0.5 text-[10px] font-black text-orange-400 sm:text-xs">
          <Flame className="h-3 w-3 shrink-0 fill-orange-500 text-amber-300" />
          <span className="truncate">{champ ? Number(champ.votes || 0).toLocaleString() : "0"}</span>
        </div>

        {SLOTS.map(({ rank, f, b }, i) => {
          const t = topFive[i + 1] || null;
          return (
            <React.Fragment key={rank}>
              <button
                type="button"
                onClick={() => t && onSelectTrack?.(t)}
                style={f}
                className="group absolute z-10 flex cursor-pointer flex-col overflow-hidden rounded-xl bg-black/95 transition hover:scale-[1.02]"
              >
                {t ? (
                  <>
                    <div className="min-h-0 w-full flex-1 overflow-hidden">
                      <img src={t.art || "/iar-logo.png"} alt={t.title} onError={(e) => { e.currentTarget.src = "/iar-logo.png"; }} className="h-full w-full object-cover" />
                    </div>
                    <div className="shrink-0 border-t border-white/15 bg-black/95 px-1 py-0.5 text-center">
                      <div className="truncate text-[9px] font-black leading-tight text-white sm:text-xs">{t.title}</div>
                      <div className="truncate text-[8px] font-bold leading-tight text-amber-300 sm:text-[10px]">{t.artist}</div>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[8px] font-black text-white/45 sm:text-[10px]">#{rank} OPEN</div>
                )}
              </button>
              <div style={b} className="pointer-events-none absolute z-20 flex items-center justify-center gap-0.5 text-[9px] font-black text-orange-400 sm:text-[11px]">
                <Flame className="h-2.5 w-2.5 shrink-0 fill-orange-500 text-amber-300" />
                <span className="truncate">{t ? Number(t.votes || 0).toLocaleString() : "0"}</span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
