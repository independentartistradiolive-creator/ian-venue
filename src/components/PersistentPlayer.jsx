import React from 'react';
import { useLocation } from 'react-router-dom';
import { Play, Pause, Volume2, Radio } from 'lucide-react';
import { useRadio } from '../context/RadioContext';

export default function PersistentPlayer() {
 const { pathname } = useLocation();
 if (pathname === '/') return null;
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying } = useRadio();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/15 bg-[#0a0d16]/95 px-4 py-3 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {nowPlaying.art ? (
            <img src={nowPlaying.art} alt={nowPlaying.title} className="h-11 w-11 rounded-lg object-cover ring-1 ring-white/20" />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500/30 to-sky-500/30 ring-1 ring-white/20">
              <Radio className="h-5 w-5 text-orange-400" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" /> Live 24/7
              </span>
              {nowPlaying.listeners > 0 && (
                <span className="text-[11px] text-white/50">{nowPlaying.listeners} tuned in</span>
              )}
            </div>
            <div className="truncate text-sm font-bold text-white">{nowPlaying.title}</div>
            <div className="truncate text-xs text-sky-300">{nowPlaying.artist}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <Volume2 className="h-4 w-4 text-white/60" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="h-1.5 w-24 accent-orange-500"
            />
          </div>
          <button
            onClick={togglePlay}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-sky-400 text-black shadow-lg shadow-orange-500/25 transition hover:scale-105"
            aria-label={isPlaying ? 'Pause radio' : 'Play radio'}
          >
            {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
          </button>
        </div>
      </div>
    </div>
  );
}
