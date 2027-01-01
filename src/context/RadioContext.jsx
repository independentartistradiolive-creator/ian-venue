import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AZURACAST_NOWPLAYING_API, AZURACAST_STREAM_URL } from '../lib/pb';

const RadioContext = createContext(null);

export function RadioProvider({ children }) {
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [fireCount, setFireCount] = useState(0);
  const [bassLevel, setBassLevel] = useState(0);
  const [spectrum, setSpectrum] = useState(() => Array(32).fill(14));
  const [nowPlaying, setNowPlaying] = useState({ songId: '', title: 'Independent Artist Radio', artist: '24/7 Live Stage', art: '/iar-logo.png', history: [] });

  useEffect(() => {
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.preload = 'none';
    audio.volume = volume;
    audioRef.current = audio;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    return () => { audio.pause(); audio.removeEventListener('play', onPlay); audio.removeEventListener('pause', onPause); };
  }, []);

  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);

  useEffect(() => {
    let raf, phase = 0;
    const tick = () => {
      phase += 0.14;
      if (isPlaying && analyserRef.current) {
        const arr = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(arr);
        const bass = (arr[1] + arr[2] + arr[3]) / 3;
        if (bass > 2) {
          setBassLevel(bass / 255);
          setSpectrum(Array.from({ length: 32 }, (_, i) => Math.max(12, Math.round((arr[i + 1] / 255) * 100))));
          raf = requestAnimationFrame(tick);
          return;
        }
      }
      if (isPlaying) {
        const pulse = (Math.sin(phase) + 1) * 0.5;
        setBassLevel(pulse * 0.9);
        setSpectrum(Array.from({ length: 32 }, (_, i) => Math.max(14, Math.round(((Math.sin(phase * 1.45 + i * 0.45) * 0.5 + 0.5) * 0.7 + (1 - Math.abs(i - 15.5) / 18) * 0.5) * 88))));
      } else { setBassLevel(0); setSpectrum(Array(32).fill(14)); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);

  useEffect(() => {
    let active = true;
    const fetchMeta = async () => {
      try {
        const res = await fetch(AZURACAST_NOWPLAYING_API);
        if (!res.ok || !active) return;
        const data = await res.json();
        const song = data?.now_playing?.song || {};
        const sid = song.id || song.title || 'default';
        setNowPlaying((prev) => {
          if (prev.songId !== sid) setFireCount(parseInt(localStorage.getItem(`iar_fire_${sid}`) || '0', 10));
          return { songId: sid, title: song.title || 'Independent Artist Radio', artist: song.artist || '24/7 Live Stage', art: song.art || '/iar-logo.png', history: (data?.song_history || []).slice(0, 12) };
        });
      } catch {}
    };
    fetchMeta();
    const id = setInterval(fetchMeta, 15000);
    return () => { active = false; clearInterval(id); };
  }, []);

  const addFire = () => setFireCount((c) => { const n = c + 1; if (nowPlaying.songId) localStorage.setItem(`iar_fire_${nowPlaying.songId}`, String(n)); return n; });

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) { audio.pause(); } else {
      if (!analyserRef.current) {
        try {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          const ctx = new Ctx();
          const src = ctx.createMediaElementSource(audio);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 128;
          src.connect(analyser);
          analyser.connect(ctx.destination);
          analyserRef.current = analyser;
        } catch {}
      }
      audio.src = `${AZURACAST_STREAM_URL}?t=${Date.now()}`;
      try { await audio.play(); } catch {}
    }
  };

  const pauseRadioForMedia = () => { if (audioRef.current && !audioRef.current.paused) audioRef.current.pause(); };

  return <RadioContext.Provider value={{ isPlaying, togglePlay, pauseRadioForMedia, volume, setVolume, nowPlaying, fireCount, addFire, bassLevel, spectrum }}>{children}</RadioContext.Provider>;
}

export const useRadio = () => useContext(RadioContext);