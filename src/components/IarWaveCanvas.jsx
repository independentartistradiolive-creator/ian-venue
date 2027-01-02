import React, { useEffect, useState } from "react";
import { useRadio } from "../context/RadioContext";
export default function IarWaveCanvas() {
  const { isPlaying } = useRadio();
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    let raf;
    const step = () => { setPhase((p) => p + (isPlaying ? 0.08 : 0.015)); raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);
  const makePath = (amp, freq, shift) => {
    const pts = [];
    for (let x = 0; x <= 600; x += 10) {
      const env = Math.sin((x / 600) * Math.PI);
      const y = 22 + Math.sin(x * freq + phase + shift) * amp * env;
      pts.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const a = isPlaying ? 11 : 1.5;
  return (
    <svg viewBox="0 0 600 44" preserveAspectRatio="none" className="pointer-events-none h-10 w-full">
      <defs>
        <linearGradient id="fiGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#ff2a00" /><stop offset="45%" stopColor="#ff00cc" /><stop offset="100%" stopColor="#00e5ff" /></linearGradient>
      </defs>
      <path d={makePath(a, 0.024, 0)} fill="none" stroke="url(#fiGrad)" strokeWidth="2.6" strokeLinecap="round" />
      <path d={makePath(a * 0.75, 0.032, 1.8)} fill="none" stroke="url(#fiGrad)" strokeWidth="1.8" strokeOpacity="0.65" strokeLinecap="round" />
      <path d={makePath(a * 0.55, 0.018, 3.4)} fill="none" stroke="url(#fiGrad)" strokeWidth="1.4" strokeOpacity="0.4" strokeLinecap="round" />
    </svg>
  );
}
