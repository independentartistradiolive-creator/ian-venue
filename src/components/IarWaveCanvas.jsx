import React, { useEffect, useRef } from "react";
import { useRadio } from "../context/RadioContext";
export default function IarWaveCanvas() {
  const { isPlaying, fireCount } = useRadio();
  const cvRef = useRef(null);
  const kickRef = useRef(0);
  const playRef = useRef(isPlaying);
  useEffect(() => { playRef.current = isPlaying; if (isPlaying) kickRef.current = 1; }, [isPlaying]);
  useEffect(() => { if (fireCount > 0) kickRef.current = 1.2; }, [fireCount]);
  useEffect(() => {
    const wc = cvRef.current;
    if (!wc) return;
    const wx = wc.getContext("2d");
    const barsCount = 22;
    const vals = new Array(barsCount).fill(3);
    let wt = 0, raf;
    function miniBolt(x1, y1, x2, y2, disp) {
      if (disp < 2.5) { wx.beginPath(); wx.moveTo(x1, y1); wx.lineTo(x2, y2); wx.stroke(); return; }
      const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * disp;
      const my = (y1 + y2) / 2 + (Math.random() - 0.5) * disp;
      miniBolt(x1, y1, mx, my, disp / 2);
      miniBolt(mx, my, x2, y2, disp / 2);
    }
    function drawWave() {
      wt += 0.065;
      kickRef.current *= 0.88;
      const ww = wc.width, wh = wc.height, playing = playRef.current;
      wx.clearRect(0, 0, ww, wh);
      const beat = playing ? Math.pow(Math.max(0, Math.sin(wt * 1.7)), 4) : 0;
      const gap = 3.5, bw = (ww - (barsCount - 1) * gap) / barsCount;
      for (let i = 0; i < barsCount; i++) {
        const norm = i / (barsCount - 1), centerBoost = 1 - Math.abs(norm - 0.5) * 1.1;
        let target = 3;
        if (playing) {
          const w1 = Math.sin(wt * 2.3 - i * 0.48), w2 = Math.cos(wt * 3.6 + i * 0.33);
          target = 3.5 + (Math.abs(w1 * 0.6 + w2 * 0.4) * 12 + beat * 6 + kickRef.current * 8) * Math.max(0.45, centerBoost);
        } else { target = 3 + kickRef.current * 8 * Math.max(0.45, centerBoost); }
        vals[i] += (target - vals[i]) * 0.3;
        const bh = Math.min(wh - 3, Math.max(3, vals[i])), bx = i * (bw + gap), by = wh - bh - 1;
        const bGrad = wx.createLinearGradient(0, by, 0, wh);
        bGrad.addColorStop(0, "#ffffff"); bGrad.addColorStop(0.45, "#cbd5e1"); bGrad.addColorStop(1, "#475569");
        wx.fillStyle = bGrad; wx.shadowColor = "#ffffff"; wx.shadowBlur = playing ? (4 + beat * 8) : 0;
        wx.beginPath(); if (wx.roundRect) wx.roundRect(bx, by, bw, bh, 2); else wx.rect(bx, by, bw, bh); wx.fill();
      }
      if (playing && ((beat > 0.82 && Math.random() < 0.45) || kickRef.current > 0.5)) {
        wx.save(); wx.strokeStyle = "rgba(255,255,255,0.9)"; wx.lineWidth = 1.4; wx.shadowColor = "#ffffff"; wx.shadowBlur = 10;
        miniBolt(Math.random() * (ww * 0.35), wh * 0.45, ww * 0.65 + Math.random() * (ww * 0.35), wh * 0.45, 12);
        wx.restore();
      }
      raf = requestAnimationFrame(drawWave);
    }
    raf = requestAnimationFrame(drawWave);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={cvRef} width={220} height={24} className="pointer-events-none mt-1.5 block h-[24px] w-[220px]" />;
}
