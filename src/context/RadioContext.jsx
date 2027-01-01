import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AZURACAST_NOWPLAYING_API, AZURACAST_STREAM_URL } from '../lib/pb';

const RadioContext = createContext(null);

export function RadioProvider({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [fireCount, setFireCount] = useState(0);
  const [nowPlaying, setNowPlaying] = useState({
    songId: '',
    title: 'Independent Artist Radio — 24/7 Live Stage',
    artist: 'Global Independent Music',
    art: '/iar-logo.png',
    history: [],
  });

  useEffect(() => {
    const audio = new Audio(AZURACAST_STREAM_URL);
    audio.preload = 'none';
    audio.volume = volume;
    audioRef.current = audio;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    return () => {
      audio.pause();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    let active = true;
    async function fetchMetadata() {
      try {
        const res = await fetch(AZURACAST_NOWPLAYING_API);
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        const song = data?.now_playing?.song || {};
        const sid = song.id || song.title || 'default';
        setNowPlaying((prev) => {
          if (prev.songId !== sid) {
            const saved = parseInt(localStorage.getItem(`iar_fire_${sid}`) || '0', 10);
            setFireCount(saved);
          }
          return {
            songId: sid,
            title: song.title || 'Independent Artist Radio',
            artist: song.artist || '24/7 Live Stream',
            art: song.art || '/iar-logo.png',
            history: (data?.song_history || []).slice(0, 6),
          };
        });
      } catch {}
    }
    fetchMetadata();
    const id = setInterval(fetchMetadata, 15000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const addFire = () => {
    setFireCount((c) => {
      const next = c + 1;
      if (nowPlaying.songId) localStorage.setItem(`iar_fire_${nowPlaying.songId}`, String(next));
      return next;
    });
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.src = `${AZURACAST_STREAM_URL}?t=${Date.now()}`;
      try { await audio.play(); } catch {}
    }
  };

  const pauseRadioForMedia = () => {
    if (audioRef.current && !audioRef.current.paused) audioRef.current.pause();
  };

  return (
    <RadioContext.Provider value={{ isPlaying, togglePlay, pauseRadioForMedia, volume, setVolume, nowPlaying, fireCount, addFire }}>
      {children}
    </RadioContext.Provider>
  );
}

export const useRadio = () => useContext(RadioContext);