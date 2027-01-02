import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AZURACAST_NOWPLAYING_API, AZURACAST_STREAM_URL } from "../lib/pb";
import { fetchTrackFire, voteTrackFire, fetchLiveShoutouts, postLiveShoutout } from "../lib/supabase";
const RadioContext = createContext(null);
export function RadioProvider({ children }) {
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const analyserRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [fireCount, setFireCount] = useState(0);
  const [hasVotedFire, setHasVotedFire] = useState(false);
  const [shoutouts, setShoutouts] = useState([]);
  const [bassLevel, setBassLevel] = useState(0);
  const [spectrum, setSpectrum] = useState(() => Array(48).fill(4));
  const [nowPlaying, setNowPlaying] = useState({ songId: "", title: "Independent Artist Radio", artist: "24/7 Live Stage", art: "/iar-logo.png", history: [], nextTitle: "", elapsed: 0, duration: 0 });
  useEffect(() => {
    const a = new Audio();
    a.crossOrigin = "anonymous";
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
    let raf;
    const tick = () => {
      if (isPlaying && analyserRef.current) {
        const data = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(data);
        const bass = (data[1] + data[2] + data[3]) / 3;
        setBassLevel(bass / 255);
        setSpectrum(Array.from({ length: 48 }, (_, i) => {
          const idx = Math.floor((i / 48) * 64) + 1;
          const envelope = 1 - Math.abs(i - 23.5) / 27;
          return Math.max(4, Math.round((data[idx] / 255) * envelope * 105));
        }));
      } else {
        setBassLevel(0);
        setSpectrum(Array(48).fill(4));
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
  const togglePlay = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (isPlaying) { a.pause(); return; }
    if (!ctxRef.current) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        const ctx = new AC();
        const src = ctx.createMediaElementSource(a);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.82;
        src.connect(analyser);
        analyser.connect(ctx.destination);
        ctxRef.current = ctx;
        analyserRef.current = analyser;
      } catch {}
    }
    if (ctxRef.current && ctxRef.current.state === "suspended") { try { await ctxRef.current.resume(); } catch {} }
    a.src = `${AZURACAST_STREAM_URL}?t=${Date.now()}`;
    try { await a.play(); } catch {}
  };
  const pauseRadioForMedia = () => { if (audioRef.current && !audioRef.current.paused) audioRef.current.pause(); };
  return <RadioContext.Provider value={{ isPlaying, togglePlay, pauseRadioForMedia, volume, setVolume, nowPlaying, fireCount, hasVotedFire, addFire, shoutouts, submitShoutout, bassLevel, spectrum }}>{children}</RadioContext.Provider>;
}
export const useRadio = () => useContext(RadioContext);
