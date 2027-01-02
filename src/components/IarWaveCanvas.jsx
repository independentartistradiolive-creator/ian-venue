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
    const barsCount = 26;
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
      wt += 0.045;
      kickRef.current *= 0.88;
      const ww = wc.width, wh = wc.height, mid = wh / 2, playing = playRef.current;
      wx.clearRect(0, 0, ww, wh);
      const beat = playing ? Math.pow(Math.max(0, Math.sin(wt * 1.5)), 4) : 0;
      const gap = 4, bw = (ww - (barsCount - 1) * gap) / barsCount;
      for (let i = 0; i < barsCount; i++) {
        const norm = i / (barsCount - 1), centerBoost = 1 - Math.abs(norm - 0.5) * 1.15;
        let target = 2.5;
        if (playing) {
          const w1 = Math.sin(wt * 2.0 - i * 0.45), w2 = Math.cos(wt * 3.1 + i * 0.32);
          target = 3 + (Math.abs(w1 * 0.6 + w2 * 0.4) * 10 + beat * 5 + kickRef.current * 6) * Math.max(0.4, centerBoost);
        } else { target = 2.5 + kickRef.current * 6 * Math.max(0.4, centerBoost); }
        vals[i] += (target - vals[i]) * 0.25;
        const halfH = Math.min(mid - 1, Math.max(2, vals[i])), bx = i * (bw + gap), by = mid - halfH, bh = halfH * 2;
        const bGrad = wx.createLinearGradient(0, by, 0, by + bh);
        bGrad.addColorStop(0, "#cbd5e1"); bGrad.addColorStop(0.5, "#ffffff"); bGrad.addColorStop(1, "#cbd5e1");
        wx.fillStyle = bGrad; wx.shadowColor = "#ffffff"; wx.shadowBlur = playing ? (4 + beat * 7) : 0;
        wx.beginPath(); if (wx.roundRect) wx.roundRect(bx, by, bw, bh, 2); else wx.rect(bx, by, bw, bh); wx.fill();
      }
      if (playing && ((beat > 0.84 && Math.random() < 0.4) || kickRef.current > 0.5)) {
        wx.save(); wx.strokeStyle = "rgba(255,255,255,0.9)"; wx.lineWidth = 1.4; wx.shadowColor = "#ffffff"; wx.shadowBlur = 10;
        miniBolt(Math.random() * (ww * 0.3), mid, ww * 0.7 + Math.random() * (ww * 0.3), mid, 12);
        wx.restore();
      }
      raf = requestAnimationFrame(drawWave);
    }
    raf = requestAnimationFrame(drawWave);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={cvRef} width={340} height={36} className="pointer-events-none mt-1.5 block h-[36px] w-[340px]" />;
}
