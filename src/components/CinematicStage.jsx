import React, { useEffect, useRef } from 'react';

export default function CinematicStage() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 70 }, (_, i) => {
      const isFire = i % 2 === 0;
      return {
        isFire,
        x: isFire ? Math.random() * (canvas.width * 0.45) : canvas.width * 0.55 + Math.random() * (canvas.width * 0.45),
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5 + 0.9,
        vx: (Math.random() - 0.5) * 0.6,
        vy: isFire ? -(Math.random() * 1.1 + 0.35) : (Math.random() * 0.7 + 0.25),
        alpha: Math.random() * 0.65 + 0.2,
      };
    });

    let t = 0;
    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const beamX = canvas.width * (0.5 + Math.sin(t * 0.5) * 0.28);
      const grad = ctx.createRadialGradient(beamX, 0, 10, beamX, canvas.height * 0.45, canvas.width * 0.55);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.y * 0.02) * 0.25;
        p.y += p.vy;
        if (p.isFire && p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * (canvas.width * 0.45); }
        else if (!p.isFire && p.y > canvas.height + 10) { p.y = -10; p.x = canvas.width * 0.55 + Math.random() * (canvas.width * 0.45); }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isFire ? `rgba(255, 110, 20, ${p.alpha})` : `rgba(56, 215, 255, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.isFire ? '#ff4500' : '#00d2ff';
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0 opacity-90" />;
}