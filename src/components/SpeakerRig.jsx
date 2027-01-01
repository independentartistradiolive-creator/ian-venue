import React from 'react';

export function Subwoofer({ side = 'left', active = false }) {
  const isFire = side === 'left';
  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Bass shockwave ring */}
      {active && (
        <span
          className={`pointer-events-none absolute h-28 w-28 animate-ping rounded-full opacity-30 ${
            isFire ? 'bg-red-500' : 'bg-cyan-400'
          }`}
          style={{ animationDuration: '1.15s' }}
        />
      )}
      {/* Speaker Cabinet */}
      <div
        className={`relative flex h-32 w-24 flex-col items-center justify-between rounded-2xl border bg-gradient-to-b from-[#161923] to-[#07090f] p-2.5 shadow-2xl sm:h-40 sm:w-28 ${
          isFire
            ? 'border-red-500/45 shadow-[0_0_30px_rgba(255,59,0,0.35)]'
            : 'border-cyan-400/45 shadow-[0_0_30px_rgba(0,210,255,0.35)]'
        }`}
      >
        {/* Tweeter */}
        <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black shadow-inner">
          <div className={`h-2.5 w-2.5 rounded-full ${isFire ? 'bg-orange-400' : 'bg-cyan-300'} ${active ? 'animate-pulse' : ''}`} />
        </div>

        {/* Main Bass Woofer Cone */}
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-full border-4 border-zinc-800 bg-gradient-to-br from-zinc-900 via-black to-zinc-800 shadow-inner transition-transform sm:h-24 sm:w-24 ${
            active ? 'animate-[bounce_0.55s_infinite]' : ''
          }`}
        >
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full border ${
              isFire ? 'border-red-500/60 bg-red-950/50' : 'border-cyan-400/60 bg-cyan-950/50'
            }`}
          >
            <div className={`h-5 w-5 rounded-full ${isFire ? 'bg-gradient-to-tr from-red-600 to-amber-400' : 'bg-gradient-to-tr from-cyan-500 to-white'}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LiveEqualizer({ active = false }) {
  const heights = ['45%', '90%', '60%', '100%', '75%', '95%', '50%', '85%', '65%', '92%', '55%', '80%'];
  return (
    <div className="flex h-9 items-end gap-1 px-1" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-full transition-all duration-300 ${
            i < 6
              ? 'bg-gradient-to-t from-red-600 via-orange-500 to-amber-300 shadow-[0_0_8px_rgba(255,80,0,0.8)]'
              : 'bg-gradient-to-t from-cyan-600 via-cyan-400 to-white shadow-[0_0_8px_rgba(0,210,255,0.8)]'
          } ${active ? 'animate-pulse' : 'opacity-35'}`}
          style={{
            height: active ? h : '22%',
            animationDelay: `${i * 90}ms`,
            animationDuration: `${420 + (i % 4) * 110}ms`,
          }}
        />
      ))}
    </div>
  );
}