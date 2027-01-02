import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, Pause, Volume2, VolumeX, Music, Share2, Check, PhoneCall, Flame } from "lucide-react";
import { useRadio } from "../context/RadioContext";
const TALLY_URL = 'https://tally.so';
const fmt = (s) => (!s || s <= 0 ? "0:00" : `${Math.floor(s / 60)}:${Math.floor(s % 60) < 10 ? "0" : ""}${Math.floor(s % 60)}`);
export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, addFire, shoutouts, spectrum } = useRadio();
  const [copied, setCopied] = useState(false);
  const [phoneNotice, setPhoneNotice] = useState(false);
  const [tickSec, setTickSec] = useState(0);
  useEffect(() => { setTickSec(0); }, [nowPlaying.songId, nowPlaying.elapsed]);
  useEffect(() => { const id = setInterval(() => setTickSec((s) => s + 1), 1000); return () => clearInterval(id); }, []);
  const curElapsed = nowPlaying.duration > 0 ? Math.min(nowPlaying.duration, nowPlaying.elapsed + tickSec) : 0;
  const pct = nowPlaying.duration > 0 ? Math.min(100, Math.round((curElapsed / nowPlaying.duration) * 100)) : 60;
  const handleShare = async () => { const d = { title: "Independent Artist Radio", text: "Tune in 24/7 to Independent Artist Radio!", url: window.location.origin }; if (navigator.share) { try { await navigator.share(d); } catch {} } else { navigator.clipboard?.writeText(window.location.origin); setCopied(true); setTimeout(() => setCopied(false), 2200); } };
  const handleHotline = () => { const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent); navigator.clipboard?.writeText("651-317-3966"); setPhoneNotice(true); setTimeout(() => setPhoneNotice(false), 3200); if (isMobile) { window.location.href = "sms:+16513173966"; } };
  const liveFeed = shoutouts.map((r) => `${r.name ? r.name + ": " : ""}${r.message || r.shoutout || r.text || r.content || r.body || ""}`).filter(Boolean).join("   •   ");
  const ticker = `${liveFeed ? "💬 " + liveFeed + "   •   " : ""}👑 FOR INDEPENDENT ARTISTS, BY INDEPENDENT ARTISTS   •   📞 SHOUTOUT HOTLINE: 651-317-3966   •   ${nowPlaying.nextTitle ? "⏭️ UP NEXT: " + nowPlaying.nextTitle.toUpperCase() + "   •   " : ""}#IARLIVE   •   `;
  const iconBtn = "flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-[#2f3542] via-[#171a22] to-[#0a0c10] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_rgba(0,0,0,0.85)] transition hover:scale-110 hover:border-white/60";
  const pillBtn = "inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-gradient-to-b from-[#2f3542] via-[#171a22] to-[#0a0c10] px-6 py-2.5 text-xs font-black tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_22px_rgba(0,0,0,0.85)] transition hover:scale-[1.03] hover:border-white/55";
  return (
    <div className="relative mx-auto w-full max-w-[1380px] space-y-5">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <img src="/Iar-main-stage-shell.png" alt="Main Stage" className="hidden w-full select-none object-cover md:block" />
        <div className="hidden md:flex md:items-stretch md:gap-5 md:absolute md:left-[12.4%] md:right-[12.4%] md:top-[39.2%] md:bottom-[14.2%] md:rounded-2xl md:border md:border-white/15 md:bg-black/75 md:p-4 md:backdrop-blur-md">
          <img src={nowPlaying.art || "/iar-logo.png"} alt={nowPlaying.title} className="aspect-square h-full w-auto shrink-0 rounded-2xl border-2 border-white/25 object-cover shadow-2xl" />
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/70 bg-red-600/25 px-3 py-0.5 text-[10px] font-black tracking-widest text-red-200"><span className="h-1.5 w-1.5 animate-ping rounded-full bg-red-500" /> ON AIR • LIVE</span>
              {phoneNotice ? (<span className="rounded-full border border-amber-400/60 bg-amber-500/20 px-3 py-0.5 text-[10px] font-black text-amber-200">📞 Copied 651-317-3966 — Text or Call Your Shoutout!</span>) : (<span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/50">Now Playing</span>)}
            </div>
            <div>
              <h1 className="truncate text-2xl font-black tracking-tight text-white xl:text-4xl">{nowPlaying.title}</h1>
              <div className="truncate text-sm font-extrabold text-orange-400 xl:text-lg">{nowPlaying.artist}</div>
            </div>
            <div className="overflow-hidden rounded-full border border-amber-400/50 bg-gradient-to-r from-red-950/80 via-black to-cyan-950/80 py-1.5 shadow-inner"><div className="animate-marquee text-xs font-black tracking-widest text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]"><span>{ticker}</span><span>{ticker}</span></div></div>
            <div className="flex h-8 items-center justify-between gap-1 xl:h-11">{spectrum.map((v, i) => (<span key={i} style={{ height: `${v}%` }} className={`w-1.5 rounded-full transition-all duration-75 ${i < 16 ? "bg-gradient-to-t from-red-600 via-orange-500 to-amber-300" : "bg-gradient-to-t from-cyan-600 via-cyan-400 to-white"}`} />))}</div>
            <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2">
              <div className="flex items-center gap-2"><button onClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-white/85 hover:text-white">{volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button><input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1.5 w-20 accent-cyan-400" /></div>
              <div className="flex flex-1 items-center gap-2 text-[10px] font-extrabold text-white/75"><span>{nowPlaying.duration > 0 ? fmt(curElapsed) : "LIVE"}</span><div className="relative h-1.5 flex-1 rounded-full bg-zinc-800"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-gradient-to-r from-red-500 via-orange-400 to-cyan-400" /></div><span>{nowPlaying.duration > 0 ? fmt(nowPlaying.duration) : "24/7"}</span></div>
              <button onClick={togglePlay} aria-label="Play or Pause" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/70 bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_20px_rgba(239,68,68,0.95)] transition hover:scale-105">{isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}</button>
              <button onClick={addFire} title="Vote Fire" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-gradient-to-b from-[#2f3542] to-[#0a0c10] px-3 py-1 text-xs font-black text-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:scale-105 active:scale-95"><img src="/iar-fire-mascot.gif" alt="Fire" className="h-5 w-5 rounded-full object-cover" /><span>{fireCount} FIRE</span></button>
              <button onClick={() => onOpenRequest("")} title="Request Track & Live Ticker Shoutout" className={`${iconBtn} border-cyan-400/60 text-cyan-300`}><Music className="h-4 w-4" /></button>
              <button onClick={handleHotline} title="Text / Call Shoutout Line: 651-317-3966" className={`${iconBtn} border-amber-400/60 text-amber-300`}><PhoneCall className="h-4 w-4" /></button>
              <button onClick={handleShare} title="Share Station" className={iconBtn}>{copied ? <Check className="h-4 w-4 text-green-400" /> : <Share2 className="h-4 w-4 text-white" />}</button>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-black p-4 md:hidden">
          <img src="/iar-player-shell.jpg" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="relative z-10 space-y-3">
            <div className="overflow-hidden rounded-full border border-amber-400/50 bg-black/85 py-1"><div className="animate-marquee text-xs font-black text-amber-300"><span>{ticker}</span><span>{ticker}</span></div></div>
            <div className="flex items-center gap-3"><img src={nowPlaying.art || "/iar-logo.png"} alt="" className="h-20 w-20 shrink-0 rounded-xl border border-white/25 object-cover" /><div className="min-w-0 flex-1"><span className="rounded-full bg-red-600/30 px-2 py-0.5 text-[9px] font-black text-red-200">● ON AIR • LIVE</span><div className="truncate text-base font-black text-white">{nowPlaying.title}</div><div className="truncate text-xs font-bold text-orange-400">{nowPlaying.artist}</div></div></div>
            <div className="flex items-center justify-between rounded-full border border-white/20 bg-black/80 px-3 py-1.5"><button onClick={togglePlay} className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white">{isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}</button><button onClick={addFire} className="inline-flex items-center gap-1 text-xs font-black text-amber-200"><img src="/iar-fire-mascot.gif" alt="" className="h-5 w-5 rounded-full" /><span>{fireCount} FIRE</span></button><button onClick={() => onOpenRequest("")} className={iconBtn}><Music className="h-4 w-4 text-cyan-300" /></button><button onClick={handleHotline} className={iconBtn}><PhoneCall className="h-4 w-4 text-amber-300" /></button><button onClick={handleShare} className={iconBtn}><Share2 className="h-4 w-4" /></button></div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button onClick={handleShare} className={pillBtn}>{copied ? <Check className="h-4 w-4 text-green-400" /> : <Share2 className="h-4 w-4 text-cyan-300" />}<span>{copied ? "LINK COPIED" : "SHARE STATION"}</span></button>
        <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className={pillBtn}><Music className="h-4 w-4 text-cyan-300" /><span>SUBMIT YOUR MUSIC</span></a>
        <Link to="/uncensored" className={`${pillBtn} border-red-500/60 text-red-200`}><Flame className="h-4 w-4 text-red-500" /><span>WATCH IAR UNCENSORED (18+)</span></Link>
      </div>
      <button type="button" onClick={handleHotline} className="group relative mx-auto block w-full max-w-2xl overflow-hidden rounded-2xl border border-white/20 bg-black shadow-[0_15px_45px_rgba(0,0,0,0.9)] transition hover:scale-[1.01] hover:border-amber-400/60">
        <img src="/hotline-frame.jpg" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="relative z-10 bg-black/55 px-4 py-3 text-center backdrop-blur-[2px]">
          <div className="text-[11px] font-black uppercase tracking-[0.18em] text-white">Drop a Voicemail or Text to Shout Out Your Favorite Artist on Air</div>
          <div className="mt-1 inline-flex items-center gap-2 text-lg font-black tracking-wider text-amber-300 drop-shadow sm:text-xl"><PhoneCall className="h-5 w-5 text-amber-400" /><span>{phoneNotice ? "COPIED: 651-317-3966" : "651-317-3966"}</span></div>
        </div>
      </button>
    </div>
  );
}
