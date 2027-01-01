import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AZURACAST_NOWPLAYING_API, AZURACAST_STREAM_URL } from '../lib/pb';

const RadioContext = createContext(null);

export function RadioProvider({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [nowPlaying, setNowPlaying] = useState({
    title: 'Independent Artist Radio — 24/7 Live Stage',
    artist: 'Global Independent Music',
    art: '',
    listeners: 0,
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
        setNowPlaying({
          title: data?.now_playing?.song?.title || 'Independent Artist Radio',
          artist: data?.now_playing?.song?.artist || '24/7 Live Stream',
          art: data?.now_playing?.song?.art || '',
          listeners: data?.listeners?.current || 0,
          history: (data?.song_history || []).slice(0, 6),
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
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
  };

  return (
    <RadioContext.Provider value={{ isPlaying, togglePlay, pauseRadioForMedia, volume, setVolume, nowPlaying }}>
      {children}
    </RadioContext.Provider>
  );
}

export const useRadio = () => useContext(RadioContext);
