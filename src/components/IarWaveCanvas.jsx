import React, { useEffect, useRef } from "react";
import { useRadio } from "../context/RadioContext";
export default function IarWaveCanvas() {
  const { isPlaying, fireCount } = useRadio();
  const canvasRef = useRef(null);
  const kickRef = useRef(0);
  useEffect(() => { if (fireCount > 0) kickRef.current = 1.2; }, [fireCount]);
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const wx = cv.getContext("2d");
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
    const loop = () => {
      const w = cv.width, h = cv.height, mid = h / 2;
      wx.clearRect(0, 0, w, h);
      wt += isPlaying ? 0.14 : 0.02;
      kickRef.current = Math.max(0, kickRef.current * 0.92);
      const grad = wx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#ff2a00");
      grad.addColorStop(0.35, "#ff7b00");
      grad.addColorStop(0.52, "#ff00cc");
      grad.addColorStop(0.7, "#00e5ff");
      grad.addColorStop(1, "#0099ff");
      wx.strokeStyle = grad;
      wx.shadowColor = "#00e5ff";
      wx.shadowBlur = isPlaying ? 12 : 4;
      for (let layer = 0; layer < 3; layer++) {
        wx.lineWidth = layer === 0 ? 2.4 : 1.3;
        wx.globalAlpha = layer === 0 ? 0.95 : 0.45;
        wx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const env = Math.sin((x / w) * Math.PI);
          const amp = (isPlaying ? (11 + kickRef.current * 14) : 2) * env;
          const y = mid + Math.sin(x * 0.028 + wt * (1.4 + layer * 0.45) + layer * 1.4) * amp * Math.cos(x * 0.011 - wt * 0.8);
          if (x === 0) wx.moveTo(x, y); else wx.lineTo(x, y);
        }
        wx.stroke();
      }
      wx.globalAlpha = 1;
      const step = w / barsCount;
      for (let i = 0; i < barsCount; i++) {
        const env = Math.sin(((i + 0.5) / barsCount) * Math.PI);
        const target = isPlaying ? (3 + (Math.abs(Math.sin(wt * 1.9 + i * 0.65)) * 16 + kickRef.current * 12) * env) : 2.5;
        vals[i] += (target - vals[i]) * 0.28;
        const bx = (i + 0.5) * step;
        wx.lineWidth = 2;
        wx.shadowColor = i < 11 ? "#ff4500" : "#00e5ff";
        wx.beginPath();
        wx.moveTo(bx, mid - vals[i]);
        wx.lineTo(bx, mid + vals[i]);
        wx.stroke();
        if (isPlaying && vals[i] > 13 && Math.random() < 0.25) {
          wx.lineWidth = 1.1;
          miniBolt(bx, mid - vals[i], bx + (Math.random() - 0.5) * 18, mid + vals[i], 6);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);
  return <canvas ref={canvasRef} width={640} height={54} className="pointer-events-none h-12 w-full" />;
}
