import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Upload, MessageSquare, Music, Share2, Crown, Check } from 'lucide-react';
import { useRadio } from '../context/RadioContext';

function StageSpeaker({ side = 'left', bass = 0 }) {
  const isFire = side === 'left';
  return (
    <div className="hidden lg:flex flex-col items-center justify-center select-none" style={{ perspective: '900px' }}>
      <div
        style={{ transform: isFire ? 'rotateY(22deg) rotateZ(-5deg)' : 'rotateY(-22deg) rotateZ(5deg)' }}
        className={`relative flex h-[340px] w-48 flex-col items-center justify-between rounded-[2rem] border-2 bg-gradient-to-b from-zinc-700 via-zinc-900 to-black p-4 shadow-[0_35px_80px_rgba(0,0,0,0.95)] ${
          isFire ? 'border-orange-500/70 shadow-[-20px_0_70px_rgba(255,65,0,0.55)]' : 'border-cyan-400/70 shadow-[20px_0_70px_rgba(0,210,255,0.55)]'
        }`}
      >
        <div className="h-full w-full rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-[#161820] via-[#090a0f] to-black p-3 flex flex-col items-center justify-between shadow-inner">
          {/* Compression Horn Tweeter */}
          <div className={`flex h-20 w-32 items-center justify-center rounded-2xl border-2 bg-gradient-to-b from-zinc-900 to-black shadow-inner ${isFire ? 'border-red-500/60' : 'border-cyan-400/60'}`}>
            <div className={`flex h-10 w-20 items-center justify-center rounded-xl border bg-black ${isFire ? 'border-orange-400/70 shadow-[0_0_18px_rgba(255,80,0,0.6)]' : 'border-cyan-300/70 shadow-[0_0_18px_rgba(0,210,255,0.6)]'}`}>
              <div style={{ transform: `scale(${1 + bass * 0.14})` }} className={`h-4 w-4 rounded-full ${isFire ? 'bg-orange-400' : 'bg-cyan-300'}`} />
            </div>
          </div>

          {/* 15-Inch Deep Excursion Subwoofer Cone */}
          <div className={`relative flex h-44 w-44 items-center justify-center rounded-full border-[6px] border-zinc-800 bg-gradient-to-br from-zinc-800 via-zinc-950 to-black shadow-[inset_0_8px_24px_rgba(0,0,0,1)] ${isFire ? 'ring-2 ring-red-500/70' : 'ring-2 ring-cyan-400/70'}`}>
            <div className={`flex h-36 w-36 items-center justify-center rounded-full border-2 bg-gradient-to-tr from-black via-zinc-900 to-zinc-800 ${isFire ? 'border-orange-500/60 shadow-[0_0_30px_rgba(255,65,0,0.65)]' : 'border-cyan-400/60 shadow-[0_0_30px_rgba(0,210,255,0.65)]'}`}>
              <div
                style={{ transform: `scale(${1 + bass * 0.11})` }}
                className={`flex h-16 w-16 items-center justify-center rounded-full border-2 transition-transform duration-75 ${
                  isFire ? 'border-amber-300 bg-gradient-to-br from-red-600 via-orange-500 to-black shadow-[0_0_25px_rgba(255,80,0,0.9)]' : 'border-white bg-gradient-to-br from-cyan-500 via-sky-500 to-black shadow-[0_0_25px_rgba(0,210,255,0.9)]'
                }`}
              />
            </div>
          </div>

          {/* Bottom Bass Reflex Ports */}
          <div className="flex w-full justify-between px-4">
            <span className="h-2.5 w-8 rounded-full bg-black ring-1 ring-white/15" />
            <span className="h-2.5 w-8 rounded-full bg-black ring-1 ring-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, addFire, bassLevel, spectrum } = useRadio();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const data = { title: 'Independent Artist Radio', text: 'Tune in to the IAR Main Stage!', url: 'https://independentartistradio.com' };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { navigator.clipboard?.writeText('https://independentartistradio.com'); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };
  return (
    <div className="relative mx-auto w-full max-w-[1440px] pt-1">
      {/* Monumental Crowned Crest */}
      <div className="relative z-20 mx-auto -mb-5 flex max-w-lg flex-col items-center text-center">
        <Crown className="h-10 w-10 text-amber-400 drop-shadow-[0_0_18px_rgba(251,191,36,0.95)]" />
        <div className="bg-gradient-to-r from-orange-400 via-white to-cyan-300 bg-clip-text text-5xl font-black tracking-tighter text-transparent drop-shadow sm:text-6xl">
          IAR
        </div>
        <div className="rounded-full border border-zinc-400/50 bg-gradient-to-b from-zinc-700 via-zinc-900 to-black px-6 py-1 text-[10px] font-black tracking-[0.28em] text-white shadow-2xl">
          INDEPENDENT ARTIST RADIO
        </div>
        <div className="mt-1 text-xs font-black tracking-[0.42em] text-red-500 drop-shadow-[0_0_14px_rgba(239,68,68,0.95)]">
          MAIN STAGE
        </div>
      </div>

      {/* Perspective Speakers + Full-Width Sleek Metallic Infotainment Deck */}
      <div className="relative z-10 flex items-center justify-center gap-2 lg:gap-4">
        <StageSpeaker side="left" bass={bassLevel} />

        <div className="relative w-full max-w-5xl rounded-[2.2rem] bg-gradient-to-b from-zinc-200 via-zinc-500 to-zinc-900 p-[3px] shadow-[0_30px_90px_rgba(0,0,0,1)]">
          <div className="pointer-events-none absolute -left-1.5 top-14 bottom-14 w-2 rounded-l-full bg-gradient-to-b from-orange-400 via-red-600 to-orange-500 shadow-[0_0_24px_rgba(255,60,0,1)]" />
          <div className="pointer-events-none absolute -right-1.5 top-14 bottom-14 w-2 rounded-r-full bg-gradient-to-b from-cyan-300 via-sky-500 to-cyan-300 shadow-[0_0_24px_rgba(0,210,255,1)]" />

          <div className="rounded-[2.05rem] bg-gradient-to-b from-zinc-800 via-zinc-950 to-black p-3 sm:p-4">
            <div className="grid items-stretch gap-3 rounded-[1.6rem] border border-white/15 bg-[#05070d] p-3.5 shadow-inner lg:grid-cols-12 lg:p-5">
              {/* Left Infotainment Action Wing */}
              <div className="grid grid-cols-2 gap-3 lg:col-span-3 lg:grid-cols-1">
                <Link to="/studio" className="group flex flex-col items-center justify-center rounded-2xl border border-red-500/60 bg-gradient-to-b from-zinc-900 to-black px-4 py-4 text-center transition hover:border-orange-400 hover:shadow-[0_0_24px_rgba(255,80,0,0.45)]">
                  <Upload className="mb-1.5 h-5 w-5 text-orange-400 transition group-hover:scale-110" />
                  <span className="text-xs font-black tracking-wider text-white">SUBMIT MUSIC</span>
                </Link>
                <a href="tel:6513173966" className="group flex flex-col items-center justify-center rounded-2xl border border-red-500/60 bg-gradient-to-b from-zinc-900 to-black px-4 py-4 text-center transition hover:border-orange-400 hover:shadow-[0_0_24px_rgba(255,80,0,0.45)]">
                  <MessageSquare className="mb-1.5 h-5 w-5 text-red-400 transition group-hover:scale-110" />
                  <span className="text-[11px] font-black leading-tight tracking-wider text-white">TEXT / VOICEMAIL SHOUTOUT</span>
                  <span className="mt-1 text-[11px] font-extrabold text-amber-300">651-317-3966</span>
                </a>
              </div>

              {/* Center Wide OLED Infotainment Screen */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-b from-[#0b0f1c] to-black p-4 shadow-inner lg:col-span-6">
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                  <img
                    src={nowPlaying.art || '/iar-logo.png'}
                    alt={nowPlaying.title}
                    className="h-32 w-32 shrink-0 rounded-2xl border-2 border-red-500/50 object-cover shadow-[0_0_32px_rgba(239,68,68,0.45)] sm:h-36 sm:w-36"
                  />
                  <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/60 bg-red-600/25 px-3 py-0.5 text-[10px] font-black tracking-wider text-red-200">
                        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-red-500" /> LIVE ON IAR
                      </span>
                      <button onClick={addFire} className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-500/20 px-3 py-0.5 text-[11px] font-black text-amber-200 transition active:scale-95">
                        <span>🔥 FIRE: {fireCount}</span>
                      </button>
                    </div>
                    <h1 className="truncate text-2xl font-black text-white sm:text-3xl">{nowPlaying.title}</h1>
                    <div className="truncate text-sm font-extrabold text-red-400">{nowPlaying.artist}</div>
                  </div>
                </div>

                {/* ONE Sleek Fire-to-Ice Audio Waveform */}
                <div className="my-4 flex h-12 items-end justify-between gap-1 px-1">
                  {spectrum.map((val, i) => (
                    <span
                      key={i}
                      style={{ height: `${val}%` }}
                      className={`w-1.5 rounded-full transition-all duration-75 ${
                        i < 16
                          ? 'bg-gradient-to-t from-red-600 via-orange-500 to-amber-300 shadow-[0_0_8px_rgba(255,80,0,0.85)]'
                          : 'bg-gradient-to-t from-cyan-600 via-cyan-400 to-white shadow-[0_0_8px_rgba(0,210,255,0.85)]'
                      }`}
                    />
                  ))}
                </div>

                {/* Live Broadcast Progress Bar + Main Play/Pause & Volume */}
                <div className="space-y-3 border-t border-white/10 pt-3">
                  <div className="flex items-center gap-3 text-[11px] font-bold text-white/60">
                    <span>LIVE</span>
                    <div className="relative h-1.5 flex-1 rounded-full bg-zinc-800">
                      <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-red-500 via-orange-400 to-cyan-400" />
                      <span className="absolute top-1/2 left-[60%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-red-500 bg-white shadow" />
                    </div>
                    <span>24/7</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                      {isPlaying ? 'Stream Active' : 'Stream Ready'}
                    </span>
                    <button
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-red-300 bg-gradient-to-b from-red-500 via-red-600 to-red-800 text-white shadow-[0_0_30px_rgba(239,68,68,0.95)] transition hover:scale-105"
                    >
                      {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="ml-0.5 h-6 w-6 fill-current" />}
                    </button>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-white/80 hover:text-white">
                        {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                      <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1.5 w-20 accent-cyan-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Infotainment Action Wing */}
              <div className="grid grid-cols-2 gap-3 lg:col-span-3 lg:grid-cols-1">
                <button onClick={() => onOpenRequest('')} className="group flex flex-col items-center justify-center rounded-2xl border border-cyan-400/60 bg-gradient-to-b from-cyan-950/60 to-black px-4 py-4 text-center transition hover:border-cyan-300 hover:shadow-[0_0_24px_rgba(0,210,255,0.5)]">
                  <Music className="mb-1.5 h-5 w-5 text-cyan-300 transition group-hover:scale-110" />
                  <span className="text-xs font-black tracking-wider text-white">REQUEST TRACK</span>
                </button>
                <button onClick={handleShare} className="group flex flex-col items-center justify-center rounded-2xl border border-cyan-400/50 bg-gradient-to-b from-zinc-900 to-black px-4 py-4 text-center transition hover:border-cyan-300 hover:shadow-[0_0_24px_rgba(0,210,255,0.45)]">
                  {copied ? <Check className="mb-1.5 h-5 w-5 text-green-400" /> : <Share2 className="mb-1.5 h-5 w-5 text-white transition group-hover:scale-110" />}
                  <span className="text-xs font-black tracking-wider text-white">{copied ? 'LINK COPIED' : 'SHARE'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <StageSpeaker side="right" bass={bassLevel} />
      </div>
    </div>
  );
}