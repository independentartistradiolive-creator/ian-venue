import React from "react";
import { Flame } from "lucide-react";

const CONTENDER_SLOTS = [
  {
    rank: 2,
    frame: { top: "66.8%", left: "3.1%", width: "22.1%", height: "22.8%" },
    badge: { top: "89.2%", left: "12.1%", width: "11.8%", height: "3.3%" },
  },
  {
    rank: 3,
    frame: { top: "66.8%", left: "27.1%", width: "21.8%", height: "22.8%" },
    badge: { top: "89.2%", left: "36.1%", width: "11.8%", height: "3.3%" },
  },
  {
    rank: 4,
    frame: { top: "66.8%", left: "51.1%", width: "21.8%", height: "22.8%" },
    badge: { top: "89.2%", left: "60.1%", width: "11.8%", height: "3.3%" },
  },
  {
    rank: 5,
    frame: { top: "66.8%", left: "75.1%", width: "22.1%", height: "22.8%" },
    badge: { top: "89.2%", left: "84.1%", width: "11.8%", height: "3.3%" },
  },
];

export default function ChampionStage({ topFive = [], onSelectTrack }) {
  const champion = topFive[0] || null;
  const contenders = CONTENDER_SLOTS.map((slot, index) => ({
    ...slot,
    track: topFive[index + 1] || null,
  }));

  return (
    <section className="relative mx-auto w-full max-w-[780px] select-none">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_0_50px_rgba(239,68,68,0.28)]">
        {/* Background Stage Shell */}
        <img
          src="/iar-champion-stage.jpg"
          alt="Team IAR Fire Vote Champion of the Month"
          className="pointer-events-none block w-full object-cover"
        />

        {/* #1 REIGNING CHAMPION FRAME */}
        <button
          type="button"
          onClick={() => champion && onSelectTrack?.(champion)}
          style={{
            top: "23.2%",
            left: "30.8%",
            width: "38.4%",
            height: "33.4%",
          }}
          className="group absolute z-10 flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-black/90 text-left transition duration-200 hover:scale-[1.015] focus:outline-none"
        >
          {champion ? (
            <>
              <div className="relative w-full flex-1 overflow-hidden">
                <img
                  src={champion.art || champion.cover_url || "/iar-logo.png"}
                  alt={champion.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black via-black/80 to-transparent" />
              </div>

              <div className="shrink-0 bg-black/95 px-2.5 py-1.5 text-center sm:px-3 sm:py-2">
                <div className="truncate text-xs font-black tracking-tight text-white sm:text-base md:text-lg">
                  {champion.title}
                </div>
                <div className="truncate text-[10px] font-bold text-amber-300 sm:text-xs md:text-sm">
                  {champion.artist}
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center">
              <img
                src="/iar-logo.png"
                alt="IAR"
                className="mb-1.5 h-10 w-10 rounded-full opacity-75 sm:h-14 sm:w-14"
              />
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-300 sm:text-xs">
                Crown Open
              </span>
            </div>
          )}
        </button>

        {/* #1 CHAMPION FIRE COUNT BADGE */}
        <div
          style={{
            top: "53.3%",
            left: "24.3%",
            width: "11.4%",
            height: "3.8%",
          }}
          className="pointer-events-none absolute z-20 flex items-center justify-center gap-0.5 px-1 text-[10px] font-black text-amber-300 sm:text-xs md:text-sm"
        >
          <Flame className="h-3 w-3 shrink-0 fill-orange-500 text-amber-300 sm:h-3.5 sm:w-3.5" />
          <span className="truncate">
            {champion ? Number(champion.fire_count ?? champion.votes ?? 0).toLocaleString() : "0"}
          </span>
        </div>

        {/* #2 - #5 CONTENDER FRAMES & BADGES */}
        {contenders.map(({ rank, frame, badge, track }) => (
          <React.Fragment key={rank}>
            <button
              type="button"
              onClick={() => track && onSelectTrack?.(track)}
              style={frame}
              className="group absolute z-10 flex cursor-pointer flex-col overflow-hidden rounded-xl bg-black/90 text-left transition duration-200 hover:scale-[1.02] focus:outline-none"
            >
              {track ? (
                <>
                  <div className="relative w-full flex-1 overflow-hidden">
                    <img
                      src={track.art || track.cover_url || "/iar-logo.png"}
                      alt={track.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black via-black/75 to-transparent" />
                  </div>

                  <div className="shrink-0 bg-black/95 px-1.5 py-1 text-center sm:px-2">
                    <div className="truncate text-[9px] font-black leading-tight text-white sm:text-xs">
                      {track.title}
                    </div>
                    <div className="truncate text-[8px] font-bold leading-tight text-cyan-300 sm:text-[11px]">
                      {track.artist}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center p-1 text-center">
                  <span className="text-[8px] font-black uppercase tracking-wider text-white/45 sm:text-[10px]">
                    #{rank} Open
                  </span>
                </div>
              )}
            </button>

            {/* CONTENDER FIRE COUNT BADGE */}
            <div
              style={badge}
              className="pointer-events-none absolute z-20 flex items-center justify-center gap-0.5 px-0.5 text-[9px] font-black text-white sm:text-[11px] md:text-xs"
            >
              <span className="truncate">
                {track ? Number(track.fire_count ?? track.votes ?? 0).toLocaleString() : "0"}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
