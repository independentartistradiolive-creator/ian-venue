import React, { useEffect, useRef } from 'react';
import { useRadio } from '../context/RadioContext';

export default function CinematicStage() {
  const ref = useRef(null);
  const { bassLevel } = useRadio();
  const bassRef = useRef(0);
  bassRef.current = bassLevel;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const symbols = ['♪', '♫', '♬', '♩'];
    const notes = Array.from({ length: 42 }, (_, i) => ({
      char: symbols[i % symbols.length],
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 16 + 14,
      vy: -(Math.random() * 0.65 + 0.25),
      sway: Math.random() * Math.PI * 2,
      isGold: i % 4 === 0,
      alpha: Math.random() * 0.35 + 0.15,
    }));

    let t = 0;
    const draw = () => {
      t += 0.015;
      const bass = bassRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle Crimson & Gold Arena Spotlights
      const beamX = canvas.width * (0.5 + Math.sin(t * 0.4) * 0.25);
      const grad = ctx.createRadialGradient(beamX, 0, 10, beamX, canvas.height * 0.5, canvas.width * 0.6);
      grad.addColorStop(0, `rgba(220, 38, 38, ${0.09 + bass * 0.08})`);
      grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.03)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const n of notes) {
        n.y += n.vy * (1 + bass * 1.4);
        n.x += Math.sin(t + n.sway) * 0.35;
        if (n.y < -30) { n.y = canvas.height + 30; n.x = Math.random() * canvas.width; }

        const scale = 1 + bass * 0.22;
        ctx.font = `900 ${Math.round(n.size * scale)}px Georgia, serif`;
        ctx.fillStyle = n.isGold
          ? `rgba(251, 191, 36, ${Math.min(0.85, n.alpha + bass * 0.35)})`
          : `rgba(229, 231, 235, ${Math.min(0.8, n.alpha + bass * 0.3)})`;
        ctx.shadowBlur = bass > 0.2 ? 14 : 6;
        ctx.shadowColor = n.isGold ? 'rgba(245, 158, 11, 0.8)' : 'rgba(255, 255, 255, 0.6)';
        ctx.fillText(n.char, n.x, n.y);
      }
      ctx.shadowBlur = 0;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" />;
}