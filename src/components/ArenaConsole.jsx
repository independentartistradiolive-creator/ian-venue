import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Upload, MessageSquare, Music, Share2, Check } from 'lucide-react';
import { useRadio } from '../context/RadioContext';

export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, addFire, shoutouts, spectrum } = useRadio();
  const liveShoutoutBanner = shoutouts.map((s) => s.message || s.shoutout || s.text || '').filter(Boolean).join('   •   ');
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const data = { title: 'Independent Artist Radio', text: 'Tune in 24/7 to Independent Artist Radio!', url: 'https://independentartistradio.com' };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { navigator.clipboard?.writeText('https://independentartistradio.com'); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  return (
    <div className="relative mx-auto w-full max-w-[1380px]">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <img src="/Iar-main-stage-shell.png" alt="Independent Artist Radio Main Stage" className="hidden w-full select-none object-cover md:block" />
        <div className="hidden md:grid md:absolute md:left-[12.5%] md:right-[12.5%] md:top-[38.5%] md:bottom-[15.5%] md:grid-cols-12 md:items-center md:gap-3 md:px-3">
          <div className="col-span-2 flex flex-col gap-2.5">
            <Link to="/studio" className="flex flex-col items-center justify-center rounded-xl border border-red-500/50 bg-black/65 px-2 py-2.5 text-center transition hover:border-orange-400 hover:bg-red-950/40">
              <Upload className="mb-1 h-4 w-4 text-orange-400" /><span className="text-[10px] font-black tracking-wider text-white">SUBMIT MUSIC</span>
            </Link>
            <a href="tel:6513173966" className="flex flex-col items-center justify-center rounded-xl border border-red-500/50 bg-black/65 px-2 py-2 text-center transition hover:border-orange-400 hover:bg-red-950/40">
              <MessageSquare className="mb-1 h-4 w-4 text-red-400" /><span className="text-[9px] font-black leading-tight text-white">SHOUTOUT</span><span className="text-[9px] font-bold text-amber-300">651-317-3966</span>
            </a>
          </div>
          <div className="col-span-8 flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-black/55 px-4 py-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <img src={nowPlaying.art || '/iar-logo.png'} alt={nowPlaying.title} className="h-24 w-24 shrink-0 rounded-xl border border-white/25 object-cover shadow-xl xl:h-28 xl:w-28" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/60 bg-red-600/25 px-2.5 py-0.5 text-[9px] font-black tracking-wider text-red-200">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-red-500" /> LIVE ON IAR
                  </span>
                  <button onClick={addFire} className="rounded-full border border-amber-400/60 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-black text-amber-200 active:scale-95">🔥 FIRE: {fireCount}</button>
                </div>
                <h1 className="truncate text-lg font-black text-white xl:text-2xl">{nowPlaying.title}</h1>
                <div className="truncate text-xs font-extrabold text-orange-400 xl:text-sm">{nowPlaying.artist}</div>
                <div className="flex h-6 items-end justify-between gap-0.5 pt-1">
                  {spectrum.map((val, i) => (
                    <span key={i} style={{ height: `${val}%` }} className={`w-1 rounded-full transition-all duration-75 ${i < 16 ? 'bg-gradient-to-t from-red-600 via-orange-500 to-amber-300' : 'bg-gradient-to-t from-cyan-600 via-cyan-400 to-white'}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-1.5">
              <div className="flex flex-1 items-center gap-2 text-[9px] font-bold text-white/60">
                <span>LIVE</span><div className="h-1 flex-1 rounded-full bg-zinc-800"><div className="h-full w-3/5 rounded-full bg-gradient-to-r from-red-500 to-cyan-400" /></div><span>24/7</span>
              </div>
              <button onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'} className="flex h-10 w-10 items-center justify-center rounded-full border border-red-300 bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_18px_rgba(239,68,68,0.9)] transition hover:scale-105">
                {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
              </button>
              <div className="flex items-center gap-1.5">
                <button onClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-white/80 hover:text-white">{volume === 0 ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}</button>
                <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1 w-16 accent-cyan-400" />
              </div>
            </div>
          </div>
          <div className="col-span-2 flex flex-col gap-2.5">
            <button onClick={() => onOpenRequest('')} className="flex flex-col items-center justify-center rounded-xl border border-cyan-400/50 bg-black/65 px-2 py-2.5 text-center transition hover:border-cyan-300 hover:bg-cyan-950/40">
              <Music className="mb-1 h-4 w-4 text-cyan-300" /><span className="text-[10px] font-black tracking-wider text-white">REQUEST TRACK</span>
            </button>
            <button onClick={handleShare} className="flex flex-col items-center justify-center rounded-xl border border-cyan-400/50 bg-black/65 px-2 py-2.5 text-center transition hover:border-cyan-300 hover:bg-cyan-950/40">
              {copied ? <Check className="mb-1 h-4 w-4 text-green-400" /> : <Share2 className="mb-1 h-4 w-4 text-white" />}<span className="text-[10px] font-black tracking-wider text-white">{copied ? 'COPIED' : 'SHARE'}</span>
            </button>
          </div>
        </div>
        <div className="space-y-4 border border-white/15 bg-[#060811] p-4 md:hidden">
          <div className="flex items-center gap-3.5">
            <img src={nowPlaying.art || '/iar-logo.png'} alt={nowPlaying.title} className="h-24 w-24 shrink-0 rounded-xl border border-white/20 object-cover" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2"><span className="rounded-full bg-red-600/25 px-2 py-0.5 text-[9px] font-black text-red-200">LIVE ON IAR</span><button onClick={addFire} className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-black text-amber-200">🔥 {fireCount}</button></div>
              <div className="truncate text-lg font-black text-white">{nowPlaying.title}</div><div className="truncate text-xs font-bold text-orange-400">{nowPlaying.artist}</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <button onClick={() => onOpenRequest('')} className="rounded-full border border-cyan-400/50 px-3 py-1.5 text-xs font-black text-cyan-200">Request</button>
            <button onClick={togglePlay} className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">{isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}</button>
            <a href="tel:6513173966" className="rounded-full border border-red-500/50 px-3 py-1.5 text-xs font-black text-amber-300">651-317-3966</a>
          </div>
        </div>
      </div>
    </div>
  );
}