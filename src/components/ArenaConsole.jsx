import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Upload, PhoneCall, Music, Share2, Check, Flame } from 'lucide-react';
import { useRadio } from '../context/RadioContext';
import { fetchLiveShoutouts } from '../lib/supabase';

const fmt = (s) => (!s || s <= 0 ? '0:00' : `${Math.floor(s / 60)}:${Math.floor(s % 60) < 10 ? '0' : ''}${Math.floor(s % 60)}`);

export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, addFire, spectrum } = useRadio();
  const [copied, setCopied] = useState(false);
  const [tickSec, setTickSec] = useState(0);
  const [shoutText, setShoutText] = useState('');

  useEffect(() => { setTickSec(0); }, [nowPlaying.songId, nowPlaying.elapsed]);
  useEffect(() => { const id = setInterval(() => setTickSec((s) => s + 1), 1000); return () => clearInterval(id); }, []);
  useEffect(() => {
    fetchLiveShoutouts().then((rows) => {
      const msg = rows.map((r) => r.message || r.shoutout || r.text || '').filter(Boolean).join('   •   ');
      if (msg) setShoutText(msg);
    });
  }, []);

  const curElapsed = nowPlaying.duration > 0 ? Math.min(nowPlaying.duration, nowPlaying.elapsed + tickSec) : 0;
  const pct = nowPlaying.duration > 0 ? Math.min(100, Math.round((curElapsed / nowPlaying.duration) * 100)) : 60;

  const handleShare = async () => {
    const data = { title: 'Independent Artist Radio', text: 'Tune in 24/7 to Independent Artist Radio!', url: 'https://independentartistradio.com' };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { navigator.clipboard?.writeText('https://independentartistradio.com'); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  const ticker = `${shoutText ? `💬 ${shoutText}   •   ` : ''}👑 FOR INDEPENDENT ARTISTS, BY INDEPENDENT ARTISTS   •   📞 DROP A SHOUTOUT ON AIR: 651-317-3966   •   🔥 TAP FIRE TO BOOST THIS TRACK   •   #IARLIVE   •   `;

  return (
    <div className="relative mx-auto w-full max-w-[1380px]">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <img src="/Iar-main-stage-shell.png" alt="Independent Artist Radio Main Stage" className="hidden w-full select-none object-cover md:block" />

        <div className="hidden md:grid md:absolute md:left-[12%] md:right-[12%] md:top-[37.5%] md:bottom-[14.5%] md:grid-cols-12 md:items-stretch md:gap-3.5 md:px-3">
          <div className="col-span-2 flex flex-col justify-between gap-3 py-1">
            <Link to="/studio" className="group flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-red-500/65 bg-gradient-to-b from-zinc-800/80 via-black/90 to-black px-2 py-3 text-center shadow-[0_0_25px_rgba(239,68,68,0.25)] transition hover:border-orange-400">
              <Upload className="mb-1.5 h-6 w-6 text-orange-400 transition group-hover:scale-110" />
              <span className="text-xs font-black tracking-wider text-white">SUBMIT MUSIC</span>
              <span className="mt-0.5 text-[9px] font-bold text-orange-300/85">Artist Studio</span>
            </Link>
            <a href="tel:6513173966" className="group flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-red-500/65 bg-gradient-to-b from-zinc-800/80 via-black/90 to-black px-2 py-3 text-center shadow-[0_0_25px_rgba(239,68,68,0.25)] transition hover:border-amber-400">
              <PhoneCall className="mb-1.5 h-6 w-6 text-red-400 transition group-hover:scale-110" />
              <span className="text-[10px] font-black leading-tight tracking-wider text-white">VOICEMAIL SHOUTOUT</span>
              <span className="mt-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-black text-amber-300">651-317-3966</span>
            </a>
          </div>

          <div className="col-span-8 flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-black/65 px-5 py-3 backdrop-blur-md">
            <div className="overflow-hidden rounded-xl border border-amber-400/25 bg-black/80 py-1.5">
              <div className="animate-marquee text-[11px] font-black tracking-wider text-amber-300"><span>{ticker}</span><span>{ticker}</span></div>
            </div>

            <div className="my-auto flex items-center gap-5 py-2">
              <img src={nowPlaying.art || '/iar-logo.png'} alt={nowPlaying.title} className="h-40 w-40 shrink-0 rounded-2xl border-2 border-white/25 object-cover shadow-[0_0_35px_rgba(0,0,0,0.95)] xl:h-48 xl:w-48" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/70 bg-red-600/25 px-3 py-1 text-[10px] font-black tracking-widest text-red-200">
                    <span className="h-2 w-2 animate-ping rounded-full bg-red-500" /> ON AIR • LIVE
                  </span>
                  <button onClick={addFire} className="inline-flex items-center gap-2 rounded-full border border-amber-400/75 bg-gradient-to-r from-red-950/90 to-black px-3.5 py-1 text-xs font-black text-amber-200 shadow-[0_0_18px_rgba(255,90,0,0.45)] transition hover:scale-105 active:scale-95">
                    <img src="/iar-fire-mascot.gif" alt="Fire" className="h-6 w-6 rounded-full object-cover" /><span>{fireCount} FIRE</span>
                  </button>
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Now Playing</div>
                <h1 className="truncate text-2xl font-black tracking-tight text-white xl:text-4xl">{nowPlaying.title}</h1>
                <div className="truncate text-base font-extrabold text-orange-400 xl:text-lg">{nowPlaying.artist}</div>
                <div className="flex h-12 items-end justify-between gap-1 pt-1 xl:h-16">
                  {spectrum.map((val, i) => (
                    <span key={i} style={{ height: `${val}%` }} className={`w-1.5 rounded-full transition-all duration-75 ${i < 16 ? 'bg-gradient-to-t from-red-600 via-orange-500 to-amber-300 shadow-[0_0_8px_rgba(255,80,0,0.8)]' : 'bg-gradient-to-t from-cyan-600 via-cyan-400 to-white shadow-[0_0_8px_rgba(0,210,255,0.8)]'}`} />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-5 border-t border-white/10 pt-2">
              <div className="flex flex-1 items-center gap-3 text-xs font-extrabold text-white/75">
                <span>{nowPlaying.duration > 0 ? fmt(curElapsed) : 'LIVE'}</span>
                <div className="relative h-2 flex-1 rounded-full bg-zinc-800"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-gradient-to-r from-red-500 via-orange-400 to-cyan-400" /></div>
                <span>{nowPlaying.duration > 0 ? fmt(nowPlaying.duration) : '24/7'}</span>
              </div>
              <button onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-red-300 bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_0_24px_rgba(239,68,68,0.95)] transition hover:scale-105">
                {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
              </button>
              <div className="flex items-center gap-2">
                <button onClick={() => setVolume(volume > 0 ? 0 : 0.85)} className="text-white/85 hover:text-white">{volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button>
                <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="h-1.5 w-24 accent-cyan-400" />
              </div>
            </div>
          </div>

          <div className="col-span-2 flex flex-col justify-between gap-3 py-1">
            <button onClick={() => onOpenRequest('')} className="group flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-cyan-400/65 bg-gradient-to-b from-zinc-800/80 via-black/90 to-black px-2 py-3 text-center shadow-[0_0_25px_rgba(0,210,255,0.25)] transition hover:border-cyan-300">
              <Music className="mb-1.5 h-6 w-6 text-cyan-300 transition group-hover:scale-110" />
              <span className="text-xs font-black tracking-wider text-white">REQUEST TRACK</span>
              <span className="mt-0.5 text-[9px] font-bold text-cyan-300/85">Queue On Air</span>
            </button>
            <button onClick={handleShare} className="group flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-cyan-400/65 bg-gradient-to-b from-zinc-800/80 via-black/90 to-black px-2 py-3 text-center shadow-[0_0_25px_rgba(0,210,255,0.25)] transition hover:border-cyan-300">
              {copied ? <Check className="mb-1.5 h-6 w-6 text-green-400" /> : <Share2 className="mb-1.5 h-6 w-6 text-white transition group-hover:scale-110" />}
              <span className="text-xs font-black tracking-wider text-white">{copied ? 'LINK COPIED' : 'SHARE'}</span>
              <span className="mt-0.5 text-[9px] font-bold text-white/65">Spread the Wave</span>
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-black p-4 md:hidden">
          <img src="/iar-player-shell.jpg" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="relative z-10 space-y-3.5">

            <div className="overflow-hidden rounded-lg border border-amber-400/25 bg-black/80 py-1">
              <div className="animate-marquee text-[10px] font-black text-amber-300"><span>{ticker}</span><span>{ticker}</span></div>
            </div>
            <div className="flex items-center gap-3.5">
              <img src={nowPlaying.art || '/iar-logo.png'} alt={nowPlaying.title} className="h-24 w-24 shrink-0 rounded-xl border border-white/25 object-cover shadow-xl" />
              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600/30 px-2 py-0.5 text-[9px] font-black text-red-200">● ON AIR • LIVE</span>
                <div className="truncate text-lg font-black text-white">{nowPlaying.title}</div>
                <div className="truncate text-xs font-bold text-orange-400">{nowPlaying.artist}</div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-black/75 px-3 py-2">
              <button onClick={() => onOpenRequest('')} className="rounded-xl border border-cyan-400/50 bg-cyan-950/40 px-3 py-2 text-xs font-black text-cyan-200">♫ Request</button>
              <button onClick={togglePlay} className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">{isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}</button>
              <button onClick={addFire} className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-red-950/50 px-3 py-2 text-xs font-black text-amber-200">
                <img src="/iar-fire-mascot.gif" alt="" className="h-5 w-5 rounded-full object-cover" /><span>{fireCount}</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/studio" className="rounded-xl border border-white/20 bg-black/80 py-2 text-center text-[11px] font-black text-white">♫ SUBMIT MUSIC</Link>
              <Link to="/uncensored" className="rounded-xl border border-red-500/60 bg-red-950/60 py-2 text-center text-[11px] font-black text-red-200"><Flame className="mr-1 inline h-3.5 w-3.5" />UNCENSORED 18+</Link>
            </div>
            <a href="tel:6513173966" className="block rounded-xl border border-amber-400/40 bg-gradient-to-r from-red-950/70 via-black to-cyan-950/70 py-2 text-center text-xs font-black text-amber-300">📞 SHOUTOUT HOTLINE: 651-317-3966</a>
          </div>
        </div>
      </div>
    </div>
  );
}