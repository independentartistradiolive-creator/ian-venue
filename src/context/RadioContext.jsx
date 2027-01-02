import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AZURACAST_NOWPLAYING_API, AZURACAST_STREAM_URL } from "../lib/pb";
import { fetchTrackFire, voteTrackFire, fetchLiveShoutouts, postLiveShoutout } from "../lib/supabase";
const RadioContext = createContext(null);
export function RadioProvider({ children }) {
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [fireCount, setFireCount] = useState(0);
  const [hasVotedFire, setHasVotedFire] = useState(false);
  const [shoutouts, setShoutouts] = useState([]);
  const [bassLevel, setBassLevel] = useState(0);
  const [spectrum, setSpectrum] = useState(() => Array.from({ length: 72 }, (_, i) => Math.max(8, Math.round((1 - Math.abs(i - 35.5) / 40) * 28))));
  const [nowPlaying, setNowPlaying] = useState({ songId: "", title: "Independent Artist Radio", artist: "24/7 Live Stage", art: "/iar-logo.png", history: [], nextTitle: "", elapsed: 0, duration: 0 });
  useEffect(() => { const a = new Audio(); a.crossOrigin = "anonymous"; a.preload = "none"; a.volume = volume; audioRef.current = a; const p1 = () => setIsPlaying(true); const p2 = () => setIsPlaying(false); a.addEventListener("play", p1); a.addEventListener("pause", p2); return () => { a.pause(); a.removeEventListener("play", p1); a.removeEventListener("pause", p2); }; }, []);
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);
  useEffect(() => {
    let raf, phase = 0;
    const tick = () => {
      phase += 0.16;
      if (isPlaying) {
        const pulse = (Math.sin(phase) + 1) * 0.5;
        setBassLevel(pulse * 0.95);
        setSpectrum(Array.from({ length: 72 }, (_, i) => Math.max(12, Math.round((Math.abs(Math.sin(phase * (1.5 + (i % 7) * 0.25) + i * 0.48)) * 0.85 + 0.15) * (1 - Math.abs(i - 35.5) / 42) * 100))));
      } else {
        setBassLevel(0);
        setSpectrum(Array.from({ length: 72 }, (_, i) => Math.max(8, Math.round((1 - Math.abs(i - 35.5) / 40) * 24))));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);
  const refreshAll = async () => {
    try {
      const res = await fetch(AZURACAST_NOWPLAYING_API);
      if (res.ok) {
        const data = await res.json();
        const song = data?.now_playing?.song || {};
        const altSid = `${song.artist || ""} - ${song.title || ""}`.trim();
        const sid = song.id || altSid || "default";
        setNowPlaying({
          songId: sid,
          title: song.title || "Independent Artist Radio",
          artist: song.artist || "24/7 Live Stage",
          art: song.art || "/iar-logo.png",
          history: (data?.song_history || []).slice(0, 12),
          nextTitle: data?.playing_next?.song?.title ? `${data.playing_next.song.title} — ${data.playing_next.song.artist || ""}` : "",
          elapsed: data?.now_playing?.elapsed || 0,
          duration: data?.now_playing?.duration || 0,
        });
        const f = await fetchTrackFire(sid, altSid);
        setFireCount(f.count);
        setHasVotedFire(f.voted);
      }
    } catch {}
    const sList = await fetchLiveShoutouts();
    if (sList.length > 0) setShoutouts(sList);
  };
  useEffect(() => { refreshAll(); const id = setInterval(refreshAll, 15000); return () => clearInterval(id); }, []);
  const addFire = async () => { if (!nowPlaying.songId || hasVotedFire) return; setHasVotedFire(true); setFireCount((c) => c + 1); await voteTrackFire(nowPlaying.songId); const f = await fetchTrackFire(nowPlaying.songId); setFireCount(f.count); };
  const submitShoutout = async (name, message) => { const ok = await postLiveShoutout(name, message); if (ok) await refreshAll(); return ok; };
  const togglePlay = async () => { const a = audioRef.current; if (!a) return; if (isPlaying) { a.pause(); } else { a.src = `${AZURACAST_STREAM_URL}?t=${Date.now()}`; try { await a.play(); } catch {} } };
  const pauseRadioForMedia = () => { if (audioRef.current && !audioRef.current.paused) audioRef.current.pause(); };
  return <RadioContext.Provider value={{ isPlaying, togglePlay, pauseRadioForMedia, volume, setVolume, nowPlaying, fireCount, hasVotedFire, addFire, shoutouts, submitShoutout, bassLevel, spectrum }}>{children}</RadioContext.Provider>;
}
export const useRadio = () => useContext(RadioContext);
