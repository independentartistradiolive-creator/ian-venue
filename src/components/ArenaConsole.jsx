import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Upload, MessageSquare, Music, Share2, Crown, History, Check } from 'lucide-react';
import { useRadio } from '../context/RadioContext';

function GoldMonitor({ side = 'left', bass = 0 }) {
  const isLeft = side === 'left';
  return (
    <div className={`hidden lg:flex flex-col items-center justify-center ${isLeft ? '-rotate-6' : 'rotate-6'}`}>
      <div className={`relative flex h-64 w-36 flex-col items-center justify-between rounded-3xl border-2 bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3.5 shadow-2xl ${isLeft ? 'border-amber-400/60 shadow-[0_0_50px_rgba(220,38,38,0.4)]' : 'border-amber-400/60 shadow-[0_0_50px_rgba(37,99,235,0.4)]'}`}>
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-amber-400/70 bg-black">
          <div style={{ transform: `scale(${1 + bass * 0.14})` }} className="h-5 w-5 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
        </div>
        <div className="flex h-36 w-28 items-center justify-center rounded-full border-4 border-zinc-600 bg-gradient-to-br from-zinc-900 via-black to-zinc-800 ring-2 ring-amber-400/50">
          <div style={{ transform: `scale(${1 + bass * 0.09})` }} className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300 bg-gradient-to-tr from-amber-700 via-amber-500 to-yellow-200 shadow-[0_0_30px_rgba(245,158,11,0.75)] transition-transform duration-75">
            <div className="h-8 w-8 rounded-full border border-black/40 bg-zinc-950" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, addFire, bassLevel, spectrum } = useRadio();
  const [showHistory, setShowHistory] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const data = { title: 'Independent Artist Radio', text: 'Dropping Nothing But Indie Music — 24/7 Live!', url: 'https://independentartistradio.com' };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { navigator.clipboard?.writeText('https://independentartistradio.com'); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  return (
    <div className="relative mx-auto max-w-6xl pt-2">
      <div className="pointer-events-none absolute -top-10 left-1/4 h-72 w-44 -rotate-12 bg-gradient-to-b from-red-600/25 via-amber-500/10 to-transparent blur-2xl" />
      <div className="pointer-events-none absolute -top-10 right-1/4 h-72 w-44 rotate-12 bg-gradient-to-b from-blue-600/25 via-amber-500/10 to-transparent blur-2xl" />

      <div className="relative z-20 mx-auto -mb-5 flex max-w-lg flex-col items-center text-center">
        <Crown className="h-10 w-10 text-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,1)]" />
        <div className="bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-600 bg-clip-text text-5xl font-black tracking-tighter text-transparent drop-shadow-[0_4px_24px_rgba(245,158,11,0.55)] sm:text-6xl">IAR</div>
        <div className="rounded-full border border-amber-400/50 bg-gradient-to-b from-zinc-800 via-zinc-950 to-black px-6 py-1 text-[10px] font-black tracking-[0.28em] text-amber-100 shadow-2xl">DROPPING NOTHING BUT INDIE MUSIC</div>
        <div className="mt-1 text-xs font-black tracking-[0.4em] text-red-500 drop-shadow-[0_0_14px_rgba(220,38,38,1)]">MAIN STAGE</div>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-3">
        <GoldMonitor side="left" bass={bassLevel} />
        <div className="relative w-full max-w-4xl rounded-[2.2rem] bg-gradient-to-b from-zinc-200 via-zinc-500 to-zinc-900 p-[3px] shadow-[0_30px_90px_rgba(0,0,0,1)]">
          <div className="pointer-events-none absolute -left-1.5 top-12 bottom-12 w-2 rounded-l-full bg-gradient-to-b from-amber-400 via-red-600 to-amber-400 shadow-[0_0_22px_rgba(220,38,38,1)]" />
          <div className="pointer-events-none absolute -right-1.5 top-12 bottom-12 w-2 rounded-r-full bg-gradient-to-b from-amber-400 via-blue-600 to-amber-400 shadow-[0_0_22px_rgba(37,99,235,1)]" />
          <div className="rounded-[2.05rem] bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3 sm:p-4">
            <div className="grid items-stretch gap-3 rounded-[1.6rem] border border-amber-400/20 bg-[#030408] p-3 shadow-inner sm:grid-cols-12 sm:p-4">
              <div className="grid grid-cols-2 gap-2.5 sm:col-span-3 sm:grid-cols-1">
                <Link to="/studio" className="group flex flex-col items-center justify-center rounded-2xl border-2 border-red-600/70 bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:border-amber-400 hover:shadow-[0_0_25px_rgba(220,38,38,0.55)]">
                  <Upload className="mb-1 h-5 w-5 text-amber-400" /><span className="text-[11px] font-black tracking-wider text-white">SUBMIT MUSIC</span>
                </Link>
                <a href="tel:6513173966" className="group flex flex-col items-center justify-center rounded-2xl border-2 border-red-600/70 bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:border-amber-400 hover:shadow-[0_0_25px_rgba(220,38,38,0.55)]">
                  <MessageSquare className="mb-1 h-5 w-5 text-red-500" /><span className="text-[10px] font-black leading-tight tracking-wider text-white">TEXT / VOICEMAIL SHOUTOUT</span><span className="mt-0.5 text-[10px] font-extrabold text-amber-300">651-317-3966</span>
                </a>
              </div>
              <div className="flex flex-col justify-between rounded-2xl border border-amber-400/25 bg-gradient-to-b from-[#090b12] to-black p-3.5 shadow-[inset_0_4px_20px_rgba(0,0,0,0.95)] sm:col-span-6">
                <div className="flex items-center gap-3.5">
                  <img src={nowPlaying.art || '/iar-logo.png'} alt={nowPlaying.title} className="h-24 w-24 shrink-0 rounded-xl border-2 border-amber-400/50 object-cover shadow-[0_0_30px_rgba(245,158,11,0.3)] sm:h-28 sm:w-28" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/70 bg-red-600/25 px-2.5 py-0.5 text-[10px] font-black tracking-wider text-red-200">
                        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-red-500" /> LIVE ON IAR
                      </span>
                      <button onClick={addFire} className="inline-flex items-center gap-1 rounded-full border border-amber-400/70 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-black text-amber-200 active:scale-95">
                        <span>🔥 FIRE: {fireCount}</span>
                      </button>
                    </div>
                    <h1 className="truncate text-lg font-black text-white sm:text-xl">{nowPlaying.title}</h1>
                    <div className="truncate text-xs font-extrabold text-amber-400">{nowPlaying.artist}</div>
                  </div>
                </div>
                <div className="my-3 flex h-11 items-end justify-between gap-0.5 px-1">
                  {spectrum.map((val, i) => (
                    <span key={i} style={{ height: `${val}%` }} className={`w-1 rounded-full transition-all duration-75 ${i < 16 ? 'bg-gradient-to-t from-red-700 via-red-500 to-amber-300 shadow-[0_0_8px_rgba(220,38,38,0.85)]' : 'bg-gradient-to-t from-blue-700 via-blue-500 to-zinc-100 shadow-[0_0_8px_rgba(37,99,235,0.85)]'}`} />
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-zinc-800 pt-2.5">
                  <button onClick={() => setShowHistory(!showHistory)} className="inline-flex items-center gap-1 rounded-full border border-zinc-600 bg-zinc-900 px-3 py-1.5 text-[11px] font-bold text-zinc-100 hover:border-amber-400">
                    <History className="h-3.5 w-3.5 text-amber-400" /><span>{showHistory ? 'Hide' : 'Recently Played'}</span>
                  </button>
                  <button onClick={togglePlay} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-amber-300 bg-gradient-to-b from-red-600 via-red-700 to-red-950 text-white shadow-[0_0_28px_rgba(220,38,38,0.95)] transition hover:scale-105">
                    {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-zinc-300 hover:text-white">{volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button>
                    <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1 w-16 accent-amber-400" />
                  </div>
                </div>
                {showHistory && (
                  <div className="mt-2.5 max-h-32 space-y-1.5 overflow-y-auto border-t border-zinc-800 pt-2">
                    {nowPlaying.history.map((item, idx) => (
                      <button key={idx} onClick={() => onOpenRequest(item?.song?.title || '')} className="flex w-full items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5 text-left text-[11px] hover:bg-white/10">
                        <span className="truncate font-bold text-white">{item?.song?.title}</span><span className="ml-2 shrink-0 text-amber-300">Re-Request</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:col-span-3 sm:grid-cols-1">
                <button onClick={() => onOpenRequest('')} className="group flex flex-col items-center justify-center rounded-2xl border-2 border-blue-500/70 bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:border-amber-400 hover:shadow-[0_0_25px_rgba(37,99,235,0.55)]">
                  <Music className="mb-1 h-5 w-5 text-blue-400" /><span className="text-[11px] font-black tracking-wider text-white">REQUEST TRACK</span>
                </button>
                <button onClick={handleShare} className="group flex flex-col items-center justify-center rounded-2xl border-2 border-zinc-500/70 bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.45)]">
                  {copied ? <Check className="mb-1 h-5 w-5 text-green-400" /> : <Share2 className="mb-1 h-5 w-5 text-zinc-200" />}<span className="text-[11px] font-black tracking-wider text-white">{copied ? 'LINK COPIED' : 'SHARE'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <GoldMonitor side="right" bass={bassLevel} />
      </div>
    </div>
  );
}