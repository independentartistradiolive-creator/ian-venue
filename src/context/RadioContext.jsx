import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AZURACAST_NOWPLAYING_API, AZURACAST_STREAM_URL } from "../lib/pb";
import { fetchTrackFire, voteTrackFire, fetchLiveShoutouts, postLiveShoutout } from "../lib/supabase";
const RadioContext = createContext(null);
export function RadioProvider({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [fireCount, setFireCount] = useState(0);
  const [hasVotedFire, setHasVotedFire] = useState(false);
  const [shoutouts, setShoutouts] = useState([]);
  const [bassLevel, setBassLevel] = useState(0);
  const [spectrum, setSpectrum] = useState(() => Array(48).fill(8));
  const [nowPlaying, setNowPlaying] = useState({ songId: "", title: "Independent Artist Radio", artist: "24/7 Live Stage", art: "/iar-logo.png", history: [], nextTitle: "", elapsed: 0, duration: 0 });
  useEffect(() => {
    const a = new Audio();
    a.preload = "none";
    a.volume = volume;
    audioRef.current = a;
    const p1 = () => setIsPlaying(true);
    const p2 = () => setIsPlaying(false);
    a.addEventListener("play", p1);
    a.addEventListener("pause", p2);
    return () => { a.pause(); a.removeEventListener("play", p1); a.removeEventListener("pause", p2); };
  }, []);
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);
  useEffect(() => {
    let raf, t = 0;
    const tick = () => {
      t += 0.14;
      if (isPlaying) {
        const beat = Math.pow((Math.sin(t * 1.6) + 1) * 0.5, 1.4);
        setBassLevel(beat);
        setSpectrum(Array.from({ length: 48 }, (_, i) => {
          const env = Math.max(0, 1 - Math.abs(i - 23.5) / 24);
          const wave = Math.abs(Math.sin(t * 2.1 + i * 0.55) * 0.65 + Math.cos(t * 1.3 - i * 0.35) * 0.35);
          return Math.max(6, Math.round((wave * 0.75 + beat * 0.45) * env * 100));
        }));
      } else {
        setBassLevel(0);
        setSpectrum(Array(48).fill(6));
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
        const tStr = (song.title || "Live Broadcast").trim();
        const aStr = (song.artist || "Independent Artist Radio").trim();
        const sid = `${tStr}::${aStr}`;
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
        const f = await fetchTrackFire(sid);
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
