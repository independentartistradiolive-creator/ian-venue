import React, { useEffect, useRef } from "react";
import { useRadio } from "../context/RadioContext";
export default function IarWaveCanvas() {
  const { isPlaying, fireCount } = useRadio();
  const boxRef = useRef(null);
  const kickRef = useRef(0);
  useEffect(() => { if (fireCount > 0) kickRef.current = 1.2; }, [fireCount]);
  useEffect(() => {
    let wt = 0, raf;
    const tick = () => {
      const root = boxRef.current;
      if (root) {
        wt += isPlaying ? 0.14 : 0.02;
        kickRef.current = Math.max(0, kickRef.current * 0.92);
        const paths = root.querySelectorAll("path");
        paths.forEach((p, idx) => {
          const pts = [];
          for (let x = 0; x <= 600; x += 12) {
            const env = Math.sin((x / 600) * Math.PI);
            const amp = (isPlaying ? (9 + kickRef.current * 10 - idx * 1.8) : 1.2) * env;
            const y = 22 + Math.sin(x * (0.045 + idx * 0.012) + wt * (1.6 + idx * 0.35)) * amp;
            pts.push(`${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`);
          }
          p.setAttribute("d", pts.join(" "));
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);
  return (
    <div ref={boxRef} className="pointer-events-none w-full py-1">
      <svg viewBox="0 0 600 44" preserveAspectRatio="none" className="h-9 w-full overflow-visible">
        <defs><linearGradient id="iarOrigGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#ff2a00" /><stop offset="48%" stopColor="#ff00cc" /><stop offset="100%" stopColor="#00e5ff" /></linearGradient></defs>
        <path d="M0,22 L600,22" fill="none" stroke="url(#iarOrigGrad)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M0,22 L600,22" fill="none" stroke="url(#iarOrigGrad)" strokeWidth="1.6" strokeOpacity="0.6" strokeLinecap="round" />
        <path d="M0,22 L600,22" fill="none" stroke="url(#iarOrigGrad)" strokeWidth="1.2" strokeOpacity="0.35" strokeLinecap="round" />
      </svg>
    </div>
  );
}
