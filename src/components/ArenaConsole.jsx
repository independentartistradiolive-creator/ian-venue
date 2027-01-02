import React, { useState } from "react";
import { Play, Pause, Volume2, VolumeX, Music, Share2, Check, PhoneCall, CloudUpload, X, Copy } from "lucide-react";
import { useRadio } from "../context/RadioContext";
const TALLY_URL = "https://" + "tally.so/r/q5GkGG";
export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, hasVotedFire, addFire, shoutouts, spectrum } = useRadio();
  const [copied, setCopied] = useState(false);
  const [numCopied, setNumCopied] = useState(false);
  const volSteps = [0, 0.25, 0.5, 0.75, 1]; const cycleVol = () => { const idx = volSteps.findIndex((s) => Math.abs(s - volume) < 0.05); const next = volSteps[(idx + 1) % volSteps.length]; setVolume(next); };
  const [hotlineOpen, setHotlineOpen] = useState(false);
  const handleShare = async () => { const d = { title: "Independent Artist Radio", text: "Tune in 24/7 to Independent Artist Radio!", url: window.location.origin }; if (navigator.share) { try { await navigator.share(d); } catch {} } else { navigator.clipboard?.writeText(window.location.origin); setCopied(true); setTimeout(() => setCopied(false), 2000); } };
  const handleHotlineClick = () => { const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent); if (isMobile) { window.location.href = "sms:+16513173966"; } else { setHotlineOpen(true); } };
  const liveFeed = shoutouts.map((r) => r.message || "").filter(Boolean).join("   •   ");
  const ticker = `${liveFeed ? "💬 " + liveFeed + "   •   " : ""}♫ SUBMIT YOUR MUSIC • REQUEST A SONG • SEND A SHOUTOUT • SUPPORT INDIE ARTISTS   •   ${nowPlaying.nextTitle ? "UP NEXT: " + nowPlaying.nextTitle.toUpperCase() + "   •   " : ""}`;
  const recentThree = nowPlaying.history.slice(0, 3);
  const wavePointsTop = spectrum.map((v, i) => `${(i / (spectrum.length - 1)) * 600},${24 - (v / 100) * 21}`).join(" ");
  const wavePointsBot = spectrum.map((v, i) => `${(i / (spectrum.length - 1)) * 600},${24 + (v / 100) * 21}`).join(" ");
  return (
    <div className="relative mx-auto w-full max-w-[1380px]">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <img src="/Iar-main-stage-shell.png" alt="Main Stage" className="hidden w-full select-none object-cover md:block" />
        <div className="hidden md:flex md:flex-col md:justify-between md:absolute md:left-[12.2%] md:right-[12.2%] md:top-[38.6%] md:bottom-[12.6%] md:gap-2">
          <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-black/80 px-4 py-2.5 backdrop-blur-md">
            <div className="overflow-hidden rounded-full border border-amber-400/50 bg-black/90 px-4 py-1 shadow-inner"><div className="animate-marquee text-xs font-black tracking-wider text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]"><span className="pr-8">{ticker}</span><span className="pr-8">{ticker}</span></div></div>
            <div className="flex flex-1 items-center gap-4 py-1">
              <img src={nowPlaying.art || "/iar-logo.png"} alt={nowPlaying.title} className="aspect-square h-full max-h-[172px] w-auto shrink-0 rounded-2xl border-2 border-white/30 object-cover shadow-2xl" />
              <div className="flex h-full min-w-0 flex-1 flex-col justify-between">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="min-w-0">
                      <div className="text-[10px] font-black uppercase tracking-[0.22em] text-white/65">NOW PLAYING</div>
                      <h1 className="truncate text-2xl font-black tracking-tight text-white xl:text-3xl">{nowPlaying.title}</h1>
                      <div className="truncate text-sm font-bold text-white/85">{nowPlaying.artist}</div>
                    </div>
                    <button onClick={addFire} title={hasVotedFire ? "You voted Fire on this track!" : "Vote Fire for this track"} className={`inline-flex shrink-0 items-center gap-2 rounded-full border-2 px-4 py-1 text-base font-black tracking-wider text-white transition hover:scale-105 active:scale-95 ${hasVotedFire ? "border-amber-400 bg-gradient-to-r from-red-900 via-orange-950 to-red-900 shadow-[0_0_28px_rgba(251,191,36,0.85)]" : "border-red-500 bg-gradient-to-r from-red-950 via-black to-red-950 shadow-[0_0_24px_rgba(239,68,68,0.85)]"}`}>
                      <img src="/iar-fire-mascot.gif" alt="Fire" className="h-8 w-8 rounded-full object-cover" /><span>{fireCount}</span>
                    </button>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <div className="h-14 w-px bg-white/20" />
                    <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center justify-center px-1 text-center transition hover:scale-105">
                      <CloudUpload className="mb-0.5 h-7 w-7 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.65)] transition group-hover:text-cyan-300" />
                      <span className="text-[11px] font-black leading-tight tracking-wider text-white">SUBMIT<br/>YOUR MUSIC</span>
                    </a>
                  </div>
                </div>
                <div className="relative h-11 w-full px-1">
                  <svg viewBox="0 0 600 48" className="pointer-events-none h-full w-full" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                    <defs>
                      <linearGradient id="iarLaser" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#ff2a00" /><stop offset="42%" stopColor="#ff5500" /><stop offset="50%" stopColor="#ff00d4" /><stop offset="60%" stopColor="#00e5ff" /><stop offset="100%" stopColor="#00b8ff" /></linearGradient>
                      <filter id="iarGlow" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="2.8" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    </defs>
                    <line x1="0" y1="24" x2="600" y2="24" stroke="url(#iarLaser)" strokeWidth="2.5" filter="url(#iarGlow)" />
                    <polyline fill="none" stroke="url(#iarLaser)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" filter="url(#iarGlow)" points={wavePointsTop} />
                    <polyline fill="none" stroke="url(#iarLaser)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" filter="url(#iarGlow)" points={wavePointsBot} />
                  </svg>
                </div>
                <div className="relative flex items-center justify-between rounded-full border-2 border-red-500/80 bg-gradient-to-r from-red-950/70 via-[#070910] to-cyan-950/70 px-5 py-1.5 shadow-[0_0_26px_rgba(239,68,68,0.35)]">
                  <button onClick={() => onOpenRequest("")} className="inline-flex items-center gap-2 text-left text-[11px] font-black leading-tight tracking-wider text-white transition hover:text-cyan-300"><Music className="h-5 w-5 shrink-0 text-white" /><span>REQUEST /<br/>SHOUTOUT</span></button>
                  <div className="relative flex items-center gap-2 border-l border-white/20 pl-4"><button onClick={() => setShowVol(!showVol)} onDoubleClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-white hover:text-cyan-300" title="Volume">{volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}</button>{showVol && <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1.5 w-16 accent-cyan-400" />}</div>
                  <button onClick={togglePlay} aria-label="Play or Pause" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_28px_rgba(239,68,68,1)] transition hover:scale-105">{isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="ml-0.5 h-6 w-6 fill-current" />}</button>
                  <button type="button" onClick={handleHotlineClick} className="inline-flex items-center gap-2 border-l border-white/20 pl-4 text-left text-[11px] font-black leading-tight tracking-wider text-white transition hover:text-amber-300"><PhoneCall className="h-5 w-5 shrink-0 text-white" /><span>CALL / TEXT<br/>SHOUTOUT</span></button>
                  <button onClick={handleShare} className="inline-flex items-center gap-2 border-l border-white/20 pl-4 text-left text-[11px] font-black leading-tight tracking-wider text-white transition hover:text-cyan-300">{copied ? <Check className="h-5 w-5 text-green-400" /> : <Share2 className="h-5 w-5 shrink-0 text-white" />}<span>{copied ? "LINK COPIED" : "SHARE STATION"}</span></button>
                </div>
              </div>
            </div>
          </div>
          <div className="px-2 pt-0.5">
            <div className="mb-1.5 flex items-center justify-center gap-3 text-xs font-black italic uppercase tracking-[0.28em] text-white drop-shadow"><span className="h-0.5 w-16 bg-gradient-to-r from-transparent to-red-500" /><span>Recently Played</span><span className="h-0.5 w-16 bg-gradient-to-l from-transparent to-cyan-400" /></div>
            <div className="grid grid-cols-3 gap-3">
              {recentThree.map((item, idx) => {
                const rim = idx === 0 ? "border-red-500 shadow-[0_0_18px_rgba(239,68,68,0.45)]" : idx === 1 ? "border-amber-400 shadow-[0_0_18px_rgba(245,158,11,0.45)]" : "border-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.45)]";
                return (
                  <button key={idx} onClick={() => onOpenRequest(item?.song?.title || "")} className={`flex items-center gap-3.5 rounded-2xl border-2 bg-black/90 px-3.5 py-2.5 text-left shadow-xl transition hover:scale-[1.01] ${rim}`}>
                    <img src={item?.song?.art || "/iar-logo.png"} alt="" className="h-12 w-12 shrink-0 rounded-xl border border-white/25 object-cover" />
                    <div className="min-w-0 flex-1"><div className="truncate text-sm font-black text-white">{item?.song?.title}</div><div className="truncate text-xs font-bold text-white/80">{item?.song?.artist}</div></div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-black p-4 md:hidden">
          <img src="/iar-player-shell.jpg" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="relative z-10 space-y-3">
            <div className="overflow-hidden rounded-full border border-amber-400/50 bg-black/85 py-1"><div className="animate-marquee text-xs font-black text-amber-300"><span className="pr-8">{ticker}</span><span className="pr-8">{ticker}</span></div></div>
            <div className="flex items-center gap-3"><img src={nowPlaying.art || "/iar-logo.png"} alt="" className="h-20 w-20 shrink-0 rounded-xl border border-white/25 object-cover" /><div className="min-w-0 flex-1"><span className="rounded-full bg-red-600/30 px-2 py-0.5 text-[9px] font-black text-red-200">NOW PLAYING</span><div className="truncate text-base font-black text-white">{nowPlaying.title}</div><div className="truncate text-xs font-bold text-orange-400">{nowPlaying.artist}</div></div></div>
            <div className="flex items-center justify-between rounded-full border border-red-500/50 bg-black/85 px-3 py-1.5">
              <button onClick={() => onOpenRequest("")} className="text-white" title="Request / Shoutout"><Music className="h-4 w-4" /></button>
              <button onClick={togglePlay} className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white">{isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}</button>
              <button type="button" onClick={handleHotlineClick} className="text-white" title="Call / Text Shoutout"><PhoneCall className="h-4 w-4" /></button>
              <button onClick={addFire} className="inline-flex items-center gap-1 text-xs font-black text-amber-200"><img src="/iar-fire-mascot.gif" alt="" className="h-5 w-5 rounded-full" /><span>{fireCount}</span></button>
            </div>
            <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="block rounded-full border border-white/25 bg-zinc-900 py-2 text-center text-xs font-black text-white">☁️ SUBMIT YOUR MUSIC</a>
          </div>
        </div>
      </div>
      {hotlineOpen && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"><div className="w-full max-w-sm rounded-3xl border border-amber-400/50 bg-[#090c14] p-6 text-center shadow-2xl"><div className="flex items-center justify-between"><span className="text-xs font-black uppercase tracking-widest text-amber-300">Studio Shoutout Line</span><button onClick={() => setHotlineOpen(false)} className="rounded-full bg-white/10 p-1 text-white/70 hover:text-white"><X className="h-4 w-4" /></button></div><div className="mt-4 text-2xl font-black tracking-wider text-white">651-317-3966</div><p className="mt-1 text-xs text-white/65">Call or text our Google Voice studio line to shout out your favorite artist on air.</p><div className="mt-4 flex flex-col gap-2"><button type="button" onClick={() => { navigator.clipboard?.writeText("651-317-3966"); setNumCopied(true); setTimeout(() => setNumCopied(false), 2000); }} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-amber-500 py-2.5 text-xs font-black text-black"><Copy className="h-4 w-4" /><span>{numCopied ? "COPIED 651-317-3966!" : "COPY NUMBER"}</span></button><button type="button" onClick={() => { window.location.href = "sms:+16513173966"; }} className="w-full rounded-full border border-cyan-400/50 bg-cyan-950/30 py-2 text-xs font-black text-cyan-200">OPEN SMS APP</button></div></div></div>)}
    </div>
  );
}
