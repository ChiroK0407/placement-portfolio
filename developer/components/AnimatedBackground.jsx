'use client';
import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const GRID = 40;
    const cols = Math.ceil(window.innerWidth / GRID);
    const rows = Math.ceil(window.innerHeight / GRID);

    const pixels = Array.from({ length: cols * rows }, () => ({
      x: 0, y: 0,
      opacity: Math.random(),
      speed: 0.0005 + Math.random() * 0.002,
      color: Math.random() > 0.5 ? '0, 255, 136' : '0, 153, 255',
      phase: Math.random() * Math.PI * 2,
    }));

    pixels.forEach((p, i) => {
      p.x = (i % cols) * GRID + GRID / 2;
      p.y = Math.floor(i / cols) * GRID + GRID / 2;
    });

    const draw = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background
      ctx.fillStyle = '#0a0e27';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      pixels.forEach((p) => {
        p.opacity = 0.05 + 0.5 * (0.5 + 0.5 * Math.sin(time * p.speed + p.phase));

        // Glow
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12);
        glow.addColorStop(0, `rgba(${p.color}, ${p.opacity})`);
        glow.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.fillStyle = `rgba(${p.color}, ${Math.min(p.opacity * 2, 1)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}