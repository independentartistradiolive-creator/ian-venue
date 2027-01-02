import React, { useState } from "react";
import { Play, Pause, Volume2, VolumeX, Music, Share2, Check, PhoneCall, CloudUpload, X, Copy } from "lucide-react";
import { useRadio } from "../context/RadioContext";
import IarWaveCanvas from "./IarWaveCanvas";

const TALLY_URL = "https://" + "tally.so/r/q5GkGG";

export default function ArenaConsole({ onOpenRequest }) {
    const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, hasVotedFire, addFire, shoutouts, bassLevel } = useRadio();
  const [copied, setCopied] = useState(false);
  const [numCopied, setNumCopied] = useState(false);
  const [hotlineOpen, setHotlineOpen] = useState(false);
  const volSteps = [0, 0.25, 0.5, 0.75, 1];
  const cycleVol = () => { const idx = volSteps.findIndex((s) => Math.abs(s - volume) < 0.05); setVolume(volSteps[(idx + 1) % volSteps.length]); };
  const handleShare = async () => { const d = { title: "Independent Artist Radio", text: "Tune in 24/7!", url: window.location.origin }; if (navigator.share) { try { await navigator.share(d); } catch {} } else { navigator.clipboard?.writeText(window.location.origin); setCopied(true); setTimeout(() => setCopied(false), 2000); } };
  const handleHotlineClick = () => { if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) { window.location.href = "sms:+16513173966"; } else { setHotlineOpen(true); } };
  const realItems = shoutouts.map((r) => (typeof r === "string" ? r : r.message || "")).filter(Boolean);
  if (nowPlaying.nextTitle) realItems.unshift(`⏭️ UP NEXT: ${nowPlaying.nextTitle.toUpperCase()}`);
  const ticker = realItems.length > 0 ? realItems.join("   •   ") : "👑 VOTE FOR ARTIST OF THE MONTH • TAP ♫ TO REQUEST A TRACK OR DROP A SHOUTOUT • #IARLIVE";
  const recentThree = nowPlaying.history.slice(0, 3);
  return (
    <div className="relative mx-auto w-full max-w-[1380px]">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <img src="/Iar-main-stage-shell.png" alt="Main Stage" className="pointer-events-none hidden w-full select-none object-cover md:block" />
                <div
          style={{ opacity: 0.25 + bassLevel * 0.75, transform: `scale(${1 + bassLevel * 0.045})` }}
          className="pointer-events-none hidden md:block md:absolute md:left-[1.5%] md:top-[35%] md:h-[48%] md:w-[10.5%] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.85)_0%,rgba(249,115,22,0.45)_45%,transparent_75%)] mix-blend-screen blur-xl transition-transform duration-75"
        />
        <div
          style={{ opacity: 0.25 + bassLevel * 0.75, transform: `scale(${1 + bassLevel * 0.045})` }}
          className="pointer-events-none hidden md:block md:absolute md:right-[1.5%] md:top-[35%] md:h-[48%] md:w-[10.5%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.85)_0%,rgba(59,130,246,0.45)_45%,transparent_75%)] mix-blend-screen blur-xl transition-transform duration-75"
        />
        <div className="hidden md:flex md:flex-col md:justify-between md:absolute md:left-[12.2%] md:right-[12.2%] md:top-[38.6%] md:bottom-[12.6%] md:gap-2 md:z-20">
          <div className="flex flex-1 items-center gap-5 overflow-hidden rounded-2xl border border-white/15 bg-black/80 px-5 py-3 backdrop-blur-md">
            <button type="button" onClick={() => onOpenRequest("")} className="aspect-square h-full max-h-[196px] w-auto shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-white/30 shadow-2xl transition hover:scale-[1.03] hover:border-cyan-400">
              <img src={nowPlaying.art || "/iar-logo.png"} alt={nowPlaying.title} className="h-full w-full object-cover" />
            </button>
            <div className="flex h-full min-w-0 flex-1 flex-col justify-between">
              <div className="iar-ticker-mask shrink-0 overflow-hidden rounded-full border border-amber-400/50 bg-black/95 px-4 py-1 shadow-inner">
                <div className="animate-marquee text-xs font-extrabold tracking-wide text-amber-300"><span className="pr-14">{ticker}</span><span className="pr-14">{ticker}</span></div>
              </div>
              <div className="relative z-20 flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-5">
                  <div className="min-w-0">
                    <div className="text-[10px] font-black uppercase tracking-[0.22em] text-white/65">NOW PLAYING</div>
                    <h1 className="truncate text-2xl font-black tracking-tight text-white xl:text-3xl">{nowPlaying.title}</h1>
                    <div className="truncate text-sm font-bold text-white/85">{nowPlaying.artist}</div>
                    <IarWaveCanvas />
                  </div>
                  <button type="button" onClick={addFire} className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-1.5 text-base font-black text-white transition hover:scale-105 ${hasVotedFire ? "border-amber-400 bg-gradient-to-r from-red-900 via-orange-950 to-red-900 shadow-[0_0_28px_rgba(251,191,36,0.85)]" : "border-red-500 bg-gradient-to-r from-red-950 via-black to-red-950 shadow-[0_0_24px_rgba(239,68,68,0.85)]"}`}>
                    <img src="/iar-fire-mascot.gif" alt="" className="h-8 w-8 rounded-full object-cover" /><span>{fireCount}</span>
                  </button>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <div className="h-14 w-px bg-white/20" />
                  <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="group flex cursor-pointer flex-col items-center justify-center px-1 text-center transition hover:scale-105">
                    <CloudUpload className="mb-0.5 h-7 w-7 text-white group-hover:text-cyan-300" />
                    <span className="text-[11px] font-black leading-tight text-white">SUBMIT<br/>YOUR MUSIC</span>
                  </a>
                </div>
              </div>
              <div className="relative z-20 flex items-center justify-between rounded-full border-2 border-red-500/80 bg-gradient-to-r from-red-950/70 via-[#070910] to-cyan-950/70 px-6 py-2 shadow-[0_0_26px_rgba(239,68,68,0.35)]">
                <button type="button" onClick={() => onOpenRequest("")} className="inline-flex cursor-pointer items-center gap-2 text-left text-[11px] font-black leading-tight text-white hover:text-cyan-300"><Music className="h-5 w-5 shrink-0" /><span>REQUEST /<br/>SHOUTOUT</span></button>
                <button type="button" onClick={cycleVol} className="inline-flex cursor-pointer items-center gap-1.5 border-l border-white/20 pl-4 text-xs font-black text-white hover:text-cyan-300">{volume === 0 ? <VolumeX className="h-5 w-5 text-red-400" /> : <Volume2 className="h-5 w-5" />}<span>{Math.round(volume * 100)}%</span></button>
                <button type="button" onClick={togglePlay} className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_28px_rgba(239,68,68,1)] hover:scale-105">{isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="ml-0.5 h-6 w-6 fill-current" />}</button>
                <button type="button" onClick={handleHotlineClick} className="inline-flex cursor-pointer items-center gap-2 border-l border-white/20 pl-4 text-left text-[11px] font-black leading-tight text-white hover:text-amber-300"><PhoneCall className="h-5 w-5 shrink-0" /><span>CALL / TEXT<br/>SHOUTOUT</span></button>
                <button type="button" onClick={handleShare} className="inline-flex cursor-pointer items-center gap-2 border-l border-white/20 pl-4 text-left text-[11px] font-black leading-tight text-white hover:text-cyan-300">{copied ? <Check className="h-5 w-5 text-green-400" /> : <Share2 className="h-5 w-5 shrink-0" />}<span>{copied ? "LINK COPIED" : "SHARE STATION"}</span></button>
              </div>
            </div>
          </div>
          <div className="px-2 pt-0.5">
            <div className="mb-1.5 flex items-center justify-center gap-3 text-xs font-black italic uppercase tracking-[0.28em] text-white"><span className="h-0.5 w-16 bg-gradient-to-r from-transparent to-red-500" /><span>Recently Played</span><span className="h-0.5 w-16 bg-gradient-to-l from-transparent to-cyan-400" /></div>
            <div className="grid grid-cols-3 gap-3">{recentThree.map((item, idx) => (<button key={idx} type="button" onClick={() => onOpenRequest(item?.song?.title || "")} className={`flex cursor-pointer items-center gap-3.5 rounded-2xl border-2 bg-black/90 px-3.5 py-2.5 text-left shadow-xl transition hover:scale-[1.01] ${idx === 0 ? "border-red-500" : idx === 1 ? "border-amber-400" : "border-cyan-400"}`}><img src={item?.song?.art || "/iar-logo.png"} alt="" className="h-12 w-12 shrink-0 rounded-xl border border-white/25 object-cover" /><div className="min-w-0 flex-1"><div className="truncate text-sm font-black text-white">{item?.song?.title}</div><div className="truncate text-xs font-bold text-white/80">{item?.song?.artist}</div></div></button>))}</div>
          </div>
        </div>
                <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,1)] md:hidden">
          <img src="/iar-mobile-shell.png" alt="IAR Mobile Main Stage" className="pointer-events-none block w-full select-none object-cover" />
          <div style={{ opacity: 0.25 + bassLevel * 0.75, transform: `scale(${1 + bassLevel * 0.05})` }} className="pointer-events-none absolute left-[1%] top-[4%] h-[24%] w-[24%] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.85)_0%,transparent_72%)] mix-blend-screen blur-lg" />
          <div style={{ opacity: 0.25 + bassLevel * 0.75, transform: `scale(${1 + bassLevel * 0.05})` }} className="pointer-events-none absolute right-[1%] top-[4%] h-[24%] w-[24%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.85)_0%,transparent_72%)] mix-blend-screen blur-lg" />
          <div className="absolute inset-x-[11.5%] top-[25.5%] bottom-[8.5%] z-20 flex flex-col justify-between py-2">
            <div className="iar-ticker-mask shrink-0 overflow-hidden rounded-full border border-amber-400/50 bg-black/95 px-3 py-1">
              <div className="animate-marquee text-[11px] font-extrabold text-amber-300"><span className="pr-12">{ticker}</span><span className="pr-12">{ticker}</span></div>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => onOpenRequest("")} className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-white/30 shadow-2xl"><img src={nowPlaying.art || "/iar-logo.png"} alt="" className="h-full w-full object-cover" /></button>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="text-[9px] font-black uppercase tracking-[0.2em] text-red-400">● ON AIR • LIVE</div>
                <div className="truncate text-base font-black text-white">{nowPlaying.title}</div>
                <div className="truncate text-xs font-bold text-cyan-300">{nowPlaying.artist}</div>
                <div className="flex items-center gap-2 pt-1">
                  <button type="button" onClick={addFire} className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-black text-white ${hasVotedFire ? "border-amber-400 bg-red-900/90" : "border-red-500 bg-black/85"}`}><img src="/iar-fire-mascot.gif" alt="" className="h-4 w-4 rounded-full" /><span>{fireCount}</span></button>
                                    <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-cyan-400/50 bg-black/90 px-2.5 py-1 text-[10px] font-black tracking-wide text-white"><CloudUpload className="h-3.5 w-3.5 text-cyan-300" /><span>SUBMIT MUSIC</span></a>
                </div>
              </div>
            </div>
            <div className="flex justify-center"><IarWaveCanvas /></div>
            <div className="flex items-center justify-between rounded-full border-2 border-red-500/80 bg-gradient-to-r from-red-950/70 via-black to-cyan-950/70 px-4 py-2 shadow-lg">
              <button type="button" onClick={() => onOpenRequest("")} className="text-white" title="Request / Shoutout"><Music className="h-5 w-5" /></button>
              <button type="button" onClick={cycleVol} className="inline-flex items-center gap-1.5 text-xs font-black text-white">{volume === 0 ? <VolumeX className="h-5 w-5 text-red-400" /> : <Volume2 className="h-5 w-5" />}<span>{Math.round(volume * 100)}%</span></button>
              <button type="button" onClick={togglePlay} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_24px_rgba(239,68,68,1)]">{isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}</button>
              <button type="button" onClick={handleHotlineClick} className="text-white" title="Call / Text Shoutout"><PhoneCall className="h-5 w-5" /></button>
              <button type="button" onClick={handleShare} className="text-white" title="Share Station">{copied ? <Check className="h-5 w-5 text-green-400" /> : <Share2 className="h-5 w-5" />}</button>
            </div>
          </div>
            <div className="space-y-1.5">
              <div className="text-center text-[9px] font-black italic uppercase tracking-[0.25em] text-white/85">Recently Played</div>
              <div className="space-y-1.5">
                {recentThree.map((item, idx) => (
                  <button key={idx} type="button" onClick={() => onOpenRequest(item?.song?.title || "")} className={`flex w-full items-center gap-2.5 rounded-xl border-2 bg-black/90 px-2.5 py-1.5 text-left ${idx === 0 ? "border-red-500/80" : idx === 1 ? "border-amber-400/80" : "border-cyan-400/80"}`}>
                    <img src={item?.song?.art || "/iar-logo.png"} alt="" className="h-9 w-9 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1"><div className="truncate text-xs font-black text-white">{item?.song?.title}</div><div className="truncate text-[10px] text-white/75">{item?.song?.artist}</div></div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
      {hotlineOpen && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"><div className="w-full max-w-sm rounded-3xl border border-amber-400/50 bg-[#090c14] p-6 text-center shadow-2xl"><div className="flex items-center justify-between"><span className="text-xs font-black uppercase tracking-widest text-amber-300">Studio Shoutout Line</span><button type="button" onClick={() => setHotlineOpen(false)} className="rounded-full bg-white/10 p-1 text-white"><X className="h-4 w-4" /></button></div><div className="mt-4 text-2xl font-black text-white">651-317-3966</div><p className="mt-1 text-xs text-white/65">Call or text our Google Voice studio line.</p><div className="mt-4 flex flex-col gap-2"><button type="button" onClick={() => { navigator.clipboard?.writeText("651-317-3966"); setNumCopied(true); setTimeout(() => setNumCopied(false), 2000); }} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-amber-500 py-2.5 text-xs font-black text-black"><Copy className="h-4 w-4" /><span>{numCopied ? "COPIED 651-317-3966!" : "COPY NUMBER"}</span></button><button type="button" onClick={() => { window.location.href = "sms:+16513173966"; }} className="w-full rounded-full border border-cyan-400/50 bg-cyan-950/30 py-2 text-xs font-black text-cyan-200">OPEN SMS APP</button></div></div></div>)}
    </div>
  );
}
