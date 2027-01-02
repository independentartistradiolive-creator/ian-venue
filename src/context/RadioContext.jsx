import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AZURACAST_NOWPLAYING_API, AZURACAST_STREAM_URL } from "../lib/pb";
import { fetchTrackFire, voteTrackFire, fetchTickerFeed, postLiveShoutout } from "../lib/supabase";

const RadioContext = createContext(null);

export function RadioProvider({ children }) {
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const analyserRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [fireCount, setFireCount] = useState(0);
  const [hasVotedFire, setHasVotedFire] = useState(false);
  const [shoutouts, setShoutouts] = useState([]);
  const [bassLevel, setBassLevel] = useState(0);
  const [spectrum, setSpectrum] = useState(() => Array(26).fill(2));
  const [nowPlaying, setNowPlaying] = useState({
    songId: "",
    title: "Independent Artist Radio",
    artist: "24/7 Live Stage",
    art: "/iar-logo.png",
    history: [],
    nextTitle: "",
    elapsed: 0,
    duration: 0,
  });

  useEffect(() => {
    const a = new Audio();
    a.crossOrigin = "anonymous";
    a.preload = "none";
    a.volume = 0.5;
    audioRef.current = a;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    return () => {
      a.pause();
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volume));
    }
  }, [volume]);

  useEffect(() => {
    let raf;
    let smoothBass = 0;
    const smoothBars = Array(26).fill(2);

    const tick = () => {
      if (isPlaying && analyserRef.current) {
        const analyser = analyserRef.current;
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);

        // Sub-bass & kick bins (bins 1..5 -> ~40Hz - 220Hz)
        const rawSub = (data[1] * 1.2 + data[2] * 1.15 + data[3] + data[4] * 0.8) / 4.15;
        const normSub = Math.max(0, (rawSub - 95) / 145);
        const punch = Math.pow(Math.min(1, normSub), 1.5);
        smoothBass = punch > smoothBass ? smoothBass + (punch - smoothBass) * 0.55 : smoothBass * 0.84;
        setBassLevel(smoothBass);

        // 26 center-weighted real frequency bars
        const nextBars = Array.from({ length: 26 }, (_, i) => {
          const distFromCenter = Math.abs(i - 12.5) / 12.5;
          const bin = Math.min(data.length - 1, Math.floor(distFromCenter * 38) + 1);
          const raw = data[bin] / 255;
          const shaped = Math.pow(raw, 1.35) * (1 - distFromCenter * 0.45);
          const target = Math.max(2, Math.round(shaped * 32));
          smoothBars[i] += (target - smoothBars[i]) * (target > smoothBars[i] ? 0.5 : 0.22);
          return smoothBars[i];
        });
        setSpectrum([...nextBars]);
      } else {
        smoothBass *= 0.8;
        setBassLevel(smoothBass < 0.01 ? 0 : smoothBass);
        setSpectrum(Array(26).fill(2));
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);

  const refreshAll = async () => {
    try {
      const res = await fetch(`${AZURACAST_NOWPLAYING_API}?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const song = data?.now_playing?.song || {};
        const tStr = (song.title || "Live Broadcast").trim();
        const aStr = (song.artist || "Independent Artist Radio").trim();
        const sid = `${tStr}::${aStr}`;
        const nextSong = data?.playing_next?.song;
        const nextStr =
          nextSong?.title && nextSong.title.trim().toLowerCase() !== tStr.toLowerCase()
            ? `${nextSong.title} — ${nextSong.artist || ""}`
            : "";

        setNowPlaying({
          songId: sid,
          title: tStr,
          artist: aStr,
          art: song.art || "/iar-logo.png",
          history: (data?.song_history || []).slice(0, 12),
          nextTitle: nextStr,
          elapsed: data?.now_playing?.elapsed || 0,
          duration: data?.now_playing?.duration || 0,
        });

        const f = await fetchTrackFire(sid);
        setFireCount(f.count);
        setHasVotedFire(f.voted);
      }
    } catch {}
    const feed = await fetchTickerFeed();
    if (feed.length > 0) setShoutouts(feed);
  };

  useEffect(() => {
    refreshAll();
    const id = setInterval(refreshAll, 10000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (nowPlaying.duration > 0 && nowPlaying.elapsed >= 0) {
      const ms = Math.max(3000, (nowPlaying.duration - nowPlaying.elapsed + 2) * 1000);
      const t = setTimeout(refreshAll, ms);
      return () => clearTimeout(t);
    }
  }, [nowPlaying.songId, nowPlaying.elapsed, nowPlaying.duration]);

  const addFire = async () => {
    if (!nowPlaying.songId || hasVotedFire) return;
    setHasVotedFire(true);
    setFireCount((c) => c + 1);
    await voteTrackFire(nowPlaying.songId);
    const f = await fetchTrackFire(nowPlaying.songId);
    setFireCount((c) => Math.max(c, f.count));
  };

  const submitShoutout = async (name, message) => {
    const ok = await postLiveShoutout(name, message);
    if (ok) await refreshAll();
    return ok;
  };

  const togglePlay = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (isPlaying) {
      a.pause();
      return;
    }
    if (!ctxRef.current) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        const ctx = new AC();
        const src = ctx.createMediaElementSource(a);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        src.connect(analyser);
        analyser.connect(ctx.destination);
        ctxRef.current = ctx;
        analyserRef.current = analyser;
      } catch {}
    }
    if (ctxRef.current && ctxRef.current.state === "suspended") {
      try {
        await ctxRef.current.resume();
      } catch {}
    }
    // Use same-origin /stream relay for true Web Audio frequency analysis, fallback to direct stream if needed
    a.src = `/stream?t=${Date.now()}`;
    try {
      await a.play();
    } catch {
      a.src = `${AZURACAST_STREAM_URL}?t=${Date.now()}`;
      try {
        await a.play();
      } catch {}
    }
  };

  const pauseRadioForMedia = () => {
    if (audioRef.current && !audioRef.current.paused) audioRef.current.pause();
  };

  return (
    <RadioContext.Provider
      value={{
        isPlaying,
        togglePlay,
        pauseRadioForMedia,
        volume,
        setVolume,
        nowPlaying,
        fireCount,
        hasVotedFire,
        addFire,
        shoutouts,
        submitShoutout,
        bassLevel,
        spectrum,
        refreshAll,
      }}
    >
      {children}
    </RadioContext.Provider>
  );
}

export const useRadio = () => useContext(RadioContext);
import React, { useEffect, useRef } from "react";
import { useRadio } from "../context/RadioContext";

export default function IarWaveCanvas() {
  const { isPlaying, spectrum, bassLevel, fireCount } = useRadio();
  const cvRef = useRef(null);
  const kickRef = useRef(0);

  useEffect(() => {
    if (fireCount > 0) kickRef.current = 1;
  }, [fireCount]);

  useEffect(() => {
    const wc = cvRef.current;
    if (!wc) return;
    const wx = wc.getContext("2d");
    const ww = wc.width;
    const wh = wc.height;
    const mid = wh / 2;
    const barsCount = spectrum.length || 26;
    const gap = 4;
    const bw = (ww - (barsCount - 1) * gap) / barsCount;

    kickRef.current = Math.max(0, kickRef.current * 0.85);
    wx.clearRect(0, 0, ww, wh);

    for (let i = 0; i < barsCount; i++) {
      const val = isPlaying ? spectrum[i] || 2 : 2;
      const halfH = Math.min(mid - 1, Math.max(2, val + kickRef.current * 5));
      const bx = i * (bw + gap);
      const by = mid - halfH;
      const bh = halfH * 2;

      const grad = wx.createLinearGradient(0, by, 0, by + bh);
      if (bassLevel > 0.45 && i >= 8 && i <= 17) {
        grad.addColorStop(0, "#fca5a5");
        grad.addColorStop(0.5, "#ffffff");
        grad.addColorStop(1, "#67e8f9");
      } else {
        grad.addColorStop(0, "#cbd5e1");
        grad.addColorStop(0.5, "#ffffff");
        grad.addColorStop(1, "#cbd5e1");
      }

      wx.fillStyle = grad;
      wx.shadowColor = bassLevel > 0.45 ? "#38bdf8" : "#ffffff";
      wx.shadowBlur = isPlaying ? 3 + bassLevel * 10 : 0;
      wx.beginPath();
      if (wx.roundRect) wx.roundRect(bx, by, bw, bh, 2);
      else wx.rect(bx, by, bw, bh);
      wx.fill();
    }
  }, [isPlaying, spectrum, bassLevel]);

  return <canvas ref={cvRef} width={340} height={36} className="pointer-events-none mt-1.5 block h-[36px] w-[340px]" />;
}
