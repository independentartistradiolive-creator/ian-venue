import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, Pause, Volume2, VolumeX, Upload, PhoneCall, Music, Share2, Check, Flame, X, Send } from "lucide-react";
import { useRadio } from "../context/RadioContext";
const fmt = (s) => (!s || s <= 0 ? "0:00" : `${Math.floor(s / 60)}:${Math.floor(s % 60) < 10 ? "0" : ""}${Math.floor(s % 60)}`);
export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, addFire, shoutouts, submitShoutout, spectrum } = useRadio();
  const [copied, setCopied] = useState(false);
  const [tickSec, setTickSec] = useState(0);
  const [shoutOpen, setShoutOpen] = useState(false);
  const [shoutName, setShoutName] = useState("");
  const [shoutMsg, setShoutMsg] = useState("");
  const [shoutSent, setShoutSent] = useState("");
  useEffect(() => { setTickSec(0); }, [nowPlaying.songId, nowPlaying.elapsed]);
  useEffect(() => { const id = setInterval(() => setTickSec((s) => s + 1), 1000); return () => clearInterval(id); }, []);
  const curElapsed = nowPlaying.duration > 0 ? Math.min(nowPlaying.duration, nowPlaying.elapsed + tickSec) : 0;
  const pct = nowPlaying.duration > 0 ? Math.min(100, Math.round((curElapsed / nowPlaying.duration) * 100)) : 60;
  const handleShare = async () => { const d = { title: "Independent Artist Radio", text: "Tune in 24/7!", url: window.location.origin }; if (navigator.share) { try { await navigator.share(d); } catch {} } else { navigator.clipboard?.writeText(window.location.origin); setCopied(true); setTimeout(() => setCopied(false), 2000); } };
  const handlePostShoutout = async (e) => { e.preventDefault(); if (!shoutMsg.trim()) return; setShoutSent("Posting..."); const ok = await submitShoutout(shoutName, shoutMsg); setShoutSent(ok ? "Live on ticker!" : "Sent! Call/Text 651-317-3966"); if (ok) { setShoutMsg(""); setTimeout(() => { setShoutOpen(false); setShoutSent(""); }, 1100); } };
  const liveFeed = shoutouts.map((r) => `${r.name ? r.name + ": " : ""}${r.message || r.shoutout || r.text || ""}`).filter(Boolean).join("   •   ");
  const ticker = `${liveFeed ? "💬 " + liveFeed + "   •   " : ""}👑 FOR INDEPENDENT ARTISTS, BY INDEPENDENT ARTISTS   •   📞 SHOUTOUT HOTLINE: 651-317-3966   •   ${nowPlaying.nextTitle ? "⏭️ UP NEXT: " + nowPlaying.nextTitle.toUpperCase() + "   •   " : ""}#IARLIVE   •   `;
  const chromeBtn = "group flex items-center justify-center gap-2 rounded-full border border-white/25 bg-gradient-to-b from-[#2f3542] via-[#171a22] to-[#0a0c10] px-3 py-2.5 text-[11px] font-black tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_18px_rgba(0,0,0,0.85)] transition hover:scale-[1.03] hover:border-white/50";
  return (
    <div className="relative mx-auto w-full max-w-[1380px]">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <img src="/Iar-main-stage-shell.png" alt="Main Stage" className="hidden w-full select-none object-cover md:block" />
        <div className="hidden md:grid md:absolute md:left-[12.2%] md:right-[12.2%] md:top-[39.6%] md:bottom-[15.2%] md:grid-cols-12 md:items-center md:gap-3 md:px-2">
          <div className="col-span-2 flex flex-col justify-center gap-3.5">
            <Link to="/studio" className={chromeBtn}><Upload className="h-4 w-4 shrink-0 text-orange-400" /><span>SUBMIT MUSIC</span></Link>
            <button onClick={() => setShoutOpen(true)} className={`${chromeBtn} flex-col gap-0.5 py-2`}><span className="inline-flex items-center gap-1.5"><PhoneCall className="h-3.5 w-3.5 text-red-400" /><span>SHOUTOUT</span></span><span className="text-[9px] font-extrabold text-amber-300">651-317-3966</span></button>
          </div>
          <div className="col-span-8 flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-black/75 px-4 py-2 backdrop-blur-md">
            <div className="overflow-hidden rounded-full border border-amber-400/25 bg-black/90 py-1"><div className="animate-marquee text-[10px] font-black tracking-wider text-amber-300"><span>{ticker}</span><span>{ticker}</span></div></div>
            <div className="flex items-center gap-4">
              <img src={nowPlaying.art || "/iar-logo.png"} alt={nowPlaying.title} className="h-24 w-24 shrink-0 rounded-xl border-2 border-white/25 object-cover shadow-2xl xl:h-28 xl:w-28" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/70 bg-red-600/25 px-2.5 py-0.5 text-[9px] font-black tracking-widest text-red-200"><span className="h-1.5 w-1.5 animate-ping rounded-full bg-red-500" /> ON AIR • LIVE</span>
                  <button onClick={addFire} className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-gradient-to-b from-[#2f3542] to-[#0a0c10] px-3 py-0.5 text-[11px] font-black text-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:scale-105 active:scale-95"><img src="/iar-fire-mascot.gif" alt="Fire" className="h-5 w-5 rounded-full object-cover" /><span>{fireCount} FIRE</span></button>
                </div>
                <h1 className="truncate text-lg font-black tracking-tight text-white xl:text-2xl">{nowPlaying.title}</h1>
                <div className="truncate text-xs font-extrabold text-orange-400 xl:text-sm">{nowPlaying.artist}</div>
                <div className="flex h-6 items-end justify-between gap-0.5 xl:h-8">{spectrum.map((v, i) => (<span key={i} style={{ height: `${v}%` }} className={`w-1.5 rounded-full transition-all duration-75 ${i < 16 ? "bg-gradient-to-t from-red-600 via-orange-500 to-amber-300" : "bg-gradient-to-t from-cyan-600 via-cyan-400 to-white"}`} />))}</div>
              </div>
            </div>
            {nowPlaying.history.length > 0 && (<div className="flex items-center gap-2 border-t border-white/10 pt-1"><span className="shrink-0 text-[9px] font-black uppercase tracking-widest text-cyan-300">Recently Played:</span>{nowPlaying.history.slice(0, 3).map((item, idx) => (<button key={idx} onClick={() => onOpenRequest(item?.song?.title || "")} className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-white/15 bg-gradient-to-b from-zinc-800/80 to-black px-2 py-0.5 text-left transition hover:border-cyan-400/60"><img src={item?.song?.art || "/iar-logo.png"} alt="" className="h-5 w-5 shrink-0 rounded-full object-cover" /><span className="truncate text-[10px] font-bold text-white">{item?.song?.title}</span></button>))}</div>)}
            <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-1">
              <div className="flex flex-1 items-center gap-2 text-[10px] font-extrabold text-white/75"><span>{nowPlaying.duration > 0 ? fmt(curElapsed) : "LIVE"}</span><div className="relative h-1.5 flex-1 rounded-full bg-zinc-800"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-gradient-to-r from-red-500 via-orange-400 to-cyan-400" /></div><span>{nowPlaying.duration > 0 ? fmt(nowPlaying.duration) : "24/7"}</span></div>
              <button onClick={togglePlay} aria-label="Play or Pause" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_18px_rgba(239,68,68,0.95)] transition hover:scale-105">{isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}</button>
              <div className="flex items-center gap-1.5"><button onClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-white/85 hover:text-white">{volume === 0 ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}</button><input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1 w-16 accent-cyan-400" /></div>
            </div>
          </div>
          <div className="col-span-2 flex flex-col justify-center gap-3.5">
            <button onClick={() => onOpenRequest("")} className={chromeBtn}><Music className="h-4 w-4 shrink-0 text-cyan-300" /><span>REQUEST TRACK</span></button>
            <button onClick={handleShare} className={chromeBtn}>{copied ? <Check className="h-4 w-4 text-green-400" /> : <Share2 className="h-4 w-4 text-white" />}<span>{copied ? "COPIED" : "SHARE"}</span></button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-black p-4 md:hidden">
          <img src="/iar-player-shell.jpg" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="relative z-10 space-y-3">
            <div className="overflow-hidden rounded-full border border-amber-400/25 bg-black/85 py-1"><div className="animate-marquee text-[10px] font-black text-amber-300"><span>{ticker}</span><span>{ticker}</span></div></div>
            <div className="flex items-center gap-3"><img src={nowPlaying.art || "/iar-logo.png"} alt="" className="h-20 w-20 shrink-0 rounded-xl border border-white/25 object-cover" /><div className="min-w-0 flex-1"><span className="rounded-full bg-red-600/30 px-2 py-0.5 text-[9px] font-black text-red-200">● ON AIR • LIVE</span><div className="truncate text-base font-black text-white">{nowPlaying.title}</div><div className="truncate text-xs font-bold text-orange-400">{nowPlaying.artist}</div></div></div>
            <div className="flex items-center justify-between rounded-full border border-white/20 bg-black/80 px-3 py-1.5"><button onClick={() => onOpenRequest("")} className="text-xs font-black text-cyan-200">♫ Request</button><button onClick={togglePlay} className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white">{isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}</button><button onClick={addFire} className="inline-flex items-center gap-1 text-xs font-black text-amber-200"><img src="/iar-fire-mascot.gif" alt="" className="h-5 w-5 rounded-full" /><span>{fireCount}</span></button></div>
            <div className="grid grid-cols-2 gap-2"><Link to="/studio" className={`${chromeBtn} py-2`}>SUBMIT MUSIC</Link><Link to="/uncensored" className={`${chromeBtn} py-2 text-red-200`}><Flame className="h-3.5 w-3.5 text-red-400" />UNCENSORED</Link></div>
            <button onClick={() => setShoutOpen(true)} className={`${chromeBtn} w-full py-2 text-amber-300`}>📞 SHOUTOUT: 651-317-3966</button>
          </div>
        </div>
      </div>
      {shoutOpen && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"><div className="w-full max-w-md rounded-3xl border border-white/20 bg-[#080b14] p-6 shadow-2xl"><div className="flex items-center justify-between"><h3 className="text-lg font-black text-white">📞 Drop an On-Air Shoutout</h3><button onClick={() => setShoutOpen(false)} className="rounded-full bg-white/10 p-1.5 text-white/70 hover:text-white"><X className="h-4 w-4" /></button></div><form onSubmit={handlePostShoutout} className="mt-4 space-y-3"><input type="text" placeholder="Your Name / City (optional)" value={shoutName} onChange={(e) => setShoutName(e.target.value)} className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none" /><input type="text" required maxLength={140} placeholder="Shoutout an artist or drop a message..." value={shoutMsg} onChange={(e) => setShoutMsg(e.target.value)} className="w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none" />{shoutSent && <div className="text-xs font-bold text-amber-300">{shoutSent}</div>}<button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-amber-500 py-2.5 text-xs font-black uppercase tracking-wider text-black"><Send className="h-3.5 w-3.5" /><span>Post to Live Ticker</span></button></form><div className="mt-4 border-t border-white/10 pt-3 text-center"><button type="button" onClick={() => { window.location.href = "tel:6513173966"; }} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-950/30 px-4 py-2 text-xs font-black text-cyan-200"><PhoneCall className="h-3.5 w-3.5" /><span>Call / Text Voicemail: 651-317-3966</span></button></div></div></div>)}
    </div>
  );
}
