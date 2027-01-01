import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Upload, MessageSquare, Music, Share2, Crown, History, Check } from 'lucide-react';
import { useRadio } from '../context/RadioContext';

function ArenaSpeaker({ side = 'left', bass = 0 }) {
  const isFire = side === 'left';
  return (
    <div className={`hidden lg:flex flex-col items-center justify-center ${isFire ? '-rotate-6' : 'rotate-6'}`}>
      <div className={`relative flex h-64 w-36 flex-col items-center justify-between rounded-3xl border-2 bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3.5 shadow-2xl ${isFire ? 'border-red-500/60 shadow-[0_0_50px_rgba(255,59,0,0.45)]' : 'border-cyan-400/60 shadow-[0_0_50px_rgba(0,210,255,0.45)]'}`}>
        <div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 bg-black ${isFire ? 'border-orange-400/70' : 'border-cyan-300/70'}`}>
          <div style={{ transform: `scale(${1 + bass * 0.14})` }} className={`h-5 w-5 rounded-full ${isFire ? 'bg-gradient-to-tr from-red-600 to-amber-300' : 'bg-gradient-to-tr from-cyan-500 to-white'}`} />
        </div>
        <div className={`flex h-36 w-28 items-center justify-center rounded-full border-4 border-zinc-700 bg-gradient-to-br from-zinc-900 via-black to-zinc-800 ${isFire ? 'ring-2 ring-red-500/50' : 'ring-2 ring-cyan-400/50'}`}>
          <div style={{ transform: `scale(${1 + bass * 0.09})` }} className={`flex h-20 w-20 items-center justify-center rounded-full border-2 transition-transform duration-75 ${isFire ? 'border-red-500 bg-red-950/60 shadow-[0_0_25px_rgba(255,59,0,0.7)]' : 'border-cyan-400 bg-cyan-950/60 shadow-[0_0_25px_rgba(0,210,255,0.7)]'}`}>
            <div className={`h-9 w-9 rounded-full ${isFire ? 'bg-gradient-to-tr from-red-600 via-orange-500 to-amber-300' : 'bg-gradient-to-tr from-cyan-600 via-cyan-400 to-white'}`} />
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
    const data = { title: 'Independent Artist Radio', text: 'Step into the Fire & Ice Main Stage!', url: 'https://independentartistradio.com' };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { navigator.clipboard?.writeText('https://independentartistradio.com'); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  return (
    <div className="relative mx-auto max-w-6xl pt-2">
      <div className="relative z-20 mx-auto -mb-4 flex max-w-md flex-col items-center text-center">
        <Crown className="h-9 w-9 text-amber-400 drop-shadow-[0_0_16px_rgba(251,191,36,0.9)]" />
        <div className="bg-gradient-to-r from-orange-400 via-white to-cyan-300 bg-clip-text text-4xl font-black tracking-tighter text-transparent sm:text-5xl">IAR</div>
        <div className="rounded-full border border-white/25 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-5 py-1 text-[10px] font-black tracking-[0.25em] text-white shadow-xl">INDEPENDENT ARTIST RADIO</div>
        <div className="mt-0.5 text-xs font-black tracking-[0.35em] text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.9)]">MAIN STAGE</div>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-3">
        <ArenaSpeaker side="left" bass={bassLevel} />
        <div className="w-full max-w-4xl rounded-[2rem] border-2 border-zinc-400/40 bg-gradient-to-b from-zinc-300/20 via-zinc-800/90 to-zinc-950 p-2.5 shadow-[0_25px_70px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-4">
          <div className="grid items-stretch gap-3 rounded-[1.5rem] border border-white/15 bg-[#06080f]/95 p-3 sm:grid-cols-12 sm:p-4">
            <div className="grid grid-cols-2 gap-2.5 sm:col-span-3 sm:grid-cols-1">
              <Link to="/studio" className="group flex flex-col items-center justify-center rounded-2xl border border-red-500/45 bg-gradient-to-b from-zinc-900 to-black p-3 text-center transition hover:border-orange-400 hover:shadow-[0_0_20px_rgba(255,80,0,0.4)]">
                <Upload className="mb-1 h-5 w-5 text-orange-400" /><span className="text-[11px] font-black tracking-wider text-white">SUBMIT MUSIC</span>
              </Link>
              <a href="tel:6513173966" className="group flex flex-col items-center justify-center rounded-2xl border border-red-500/45 bg-gradient-to-b from-zinc-900 to-black p-3 text-center transition hover:border-orange-400 hover:shadow-[0_0_20px_rgba(255,80,0,0.4)]">
                <MessageSquare className="mb-1 h-5 w-5 text-red-400" /><span className="text-[10px] font-black leading-tight tracking-wider text-white">TEXT / VOICEMAIL SHOUTOUT</span><span className="mt-0.5 text-[10px] font-bold text-amber-300">651-317-3966</span>
              </a>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-black/90 p-3.5 shadow-inner sm:col-span-6">
              <div className="flex items-center gap-3.5">
                <img src={nowPlaying.art || '/iar-logo.png'} alt={nowPlaying.title} className="h-24 w-24 shrink-0 rounded-xl border border-red-500/40 object-cover shadow-[0_0_25px_rgba(239,68,68,0.35)] sm:h-28 sm:w-28" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/50 bg-red-600/20 px-2.5 py-0.5 text-[10px] font-black tracking-wider text-red-300">
                      <span className="h-1.5 w-1.5 animate-ping rounded-full bg-red-500" /> LIVE ON IAR
                    </span>
                    <button onClick={addFire} className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-black text-amber-200 active:scale-95">
                      <span>🔥 FIRE: {fireCount}</span>
                    </button>
                  </div>
                  <h1 className="truncate text-lg font-black text-white sm:text-xl">{nowPlaying.title}</h1>
                  <div className="truncate text-xs font-bold text-red-400">{nowPlaying.artist}</div>
                </div>
              </div>
              <div className="my-3 flex h-10 items-end justify-between gap-0.5 px-1">
                {spectrum.map((val, i) => (
                  <span key={i} style={{ height: `${val}%` }} className={`w-1 rounded-full transition-all duration-75 ${i < 16 ? 'bg-gradient-to-t from-red-600 via-orange-500 to-amber-300 shadow-[0_0_6px_rgba(255,80,0,0.8)]' : 'bg-gradient-to-t from-cyan-600 via-cyan-400 to-white shadow-[0_0_6px_rgba(0,210,255,0.8)]'}`} />
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                <button onClick={() => setShowHistory(!showHistory)} className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-white/80 hover:bg-white/10">
                  <History className="h-3.5 w-3.5 text-cyan-400" /><span>{showHistory ? 'Hide' : 'Recently Played'}</span>
                </button>
                <button onClick={togglePlay} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-red-400 bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_24px_rgba(239,68,68,0.85)] transition hover:scale-105">
                  {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
                </button>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-white/70 hover:text-white">{volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button>
                  <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1 w-16 accent-cyan-400" />
                </div>
              </div>
              {showHistory && (
                <div className="mt-2.5 max-h-32 space-y-1.5 overflow-y-auto border-t border-white/10 pt-2">
                  {nowPlaying.history.map((item, idx) => (
                    <button key={idx} onClick={() => onOpenRequest(item?.song?.title || '')} className="flex w-full items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5 text-left text-[11px] hover:bg-white/10">
                      <span className="truncate font-bold text-white">{item?.song?.title}</span><span className="ml-2 shrink-0 text-cyan-300">Re-Request</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:col-span-3 sm:grid-cols-1">
              <button onClick={() => onOpenRequest('')} className="group flex flex-col items-center justify-center rounded-2xl border border-cyan-400/50 bg-gradient-to-b from-cyan-950/60 to-black p-3 text-center transition hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(0,210,255,0.45)]">
                <Music className="mb-1 h-5 w-5 text-cyan-300" /><span className="text-[11px] font-black tracking-wider text-white">REQUEST TRACK</span>
              </button>
              <button onClick={handleShare} className="group flex flex-col items-center justify-center rounded-2xl border border-cyan-400/45 bg-gradient-to-b from-zinc-900 to-black p-3 text-center transition hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(0,210,255,0.4)]">
                {copied ? <Check className="mb-1 h-5 w-5 text-green-400" /> : <Share2 className="mb-1 h-5 w-5 text-white" />}<span className="text-[11px] font-black tracking-wider text-white">{copied ? 'LINK COPIED' : 'SHARE'}</span>
              </button>
            </div>
          </div>
        </div>
        <ArenaSpeaker side="right" bass={bassLevel} />
      </div>
    </div>
  );
}