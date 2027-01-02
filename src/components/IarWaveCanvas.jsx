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

    return <canvas ref={cvRef} width={340} height={36} className="pointer-events-none mt-1.5 block h-[30px] w-[225px] max-w-full md:h-[36px] md:w-[340px]" />;
}
