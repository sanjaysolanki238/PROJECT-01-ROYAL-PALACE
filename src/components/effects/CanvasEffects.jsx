import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useWeddingHooks';

/**
 * 60fps Hardware-Friendly Canvas Particle Engines.
 * Supports: 'gold-dust' | 'petals' | 'stars' | 'fireflies' | 'peacock' | 'fireworks' | 'butterflies' | 'lanterns'
 */
export function ParticleCanvas({
  mode = 'gold-dust',
  colors = ['#F4D06F', '#D4AF37', '#FFF3C4'],
  density = 42,
  paused = false,
  className = '',
}) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const particles = Array.from({ length: density }, (_, idx) => {
      const c = colors[idx % colors.length];
      return {
        x: Math.random() * (width || 1200),
        y: Math.random() * (height || 800),
        r:
          mode === 'stars'
            ? 0.8 + Math.random() * 2.1
            : mode === 'petals'
            ? 5 + Math.random() * 7
            : mode === 'butterflies'
            ? 6 + Math.random() * 6
            : mode === 'lanterns'
            ? 7 + Math.random() * 9
            : mode === 'peacock'
            ? 4 + Math.random() * 14
            : 1.2 + Math.random() * 3.2,
        vx:
          mode === 'petals'
            ? -0.35 + Math.random() * 0.7
            : mode === 'butterflies'
            ? (Math.random() > 0.5 ? 0.55 : -0.55) * (0.6 + Math.random())
            : mode === 'stars'
            ? 0
            : -0.25 + Math.random() * 0.5,
        vy:
          mode === 'petals'
            ? 0.65 + Math.random() * 1.15
            : mode === 'lanterns'
            ? -0.35 - Math.random() * 0.55
            : mode === 'butterflies'
            ? -0.35 + Math.random() * 0.7
            : mode === 'gold-dust'
            ? -0.25 - Math.random() * 0.55
            : mode === 'stars'
            ? 0
            : -0.2 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.035,
        alpha: 0.35 + Math.random() * 0.65,
        color: c,
      };
    });

    const shootingStars = [];
    let tick = 0;

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = p.alpha * 0.65;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.min(p.r, 3.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    if (reducedMotion || paused) {
      drawStaticFrame();
      return () => {
        ro.disconnect();
      };
    }

    const animate = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += 0.035;

        if (mode === 'butterflies') {
          p.x += p.vx + Math.sin(p.phase * 0.6) * 0.4;
          p.y += p.vy + Math.cos(p.phase * 0.8) * 0.35;
          if (p.x < -25) p.x = width + 25;
          if (p.x > width + 25) p.x = -25;
          if (p.y < -25) p.y = height + 25;
          if (p.y > height + 25) p.y = -25;

          const wingFlap = Math.abs(Math.sin(p.phase * 3.8));
          const angle = Math.atan2(p.vy, p.vx);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(angle);
          ctx.globalAlpha = p.alpha * 0.9;
          ctx.fillStyle = p.color;
          // Left wing
          ctx.beginPath();
          ctx.ellipse(0, -p.r * 0.45 * wingFlap, p.r, p.r * 0.55 * Math.max(0.2, wingFlap), -0.35, 0, Math.PI * 2);
          ctx.fill();
          // Right wing
          ctx.beginPath();
          ctx.ellipse(0, p.r * 0.45 * wingFlap, p.r, p.r * 0.55 * Math.max(0.2, wingFlap), 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (mode === 'lanterns') {
          p.x += Math.sin(p.phase * 0.6) * 0.3;
          p.y += p.vy;
          if (p.y < -30) {
            p.y = height + 30;
            p.x = Math.random() * width;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha * 0.85;
          const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * 2.8);
          grad.addColorStop(0, '#FFF6CC');
          grad.addColorStop(0.35, p.color);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFF9E2';
          ctx.fillRect(p.x - p.r * 0.35, p.y - p.r * 0.5, p.r * 0.7, p.r);
          ctx.restore();
        } else if (mode === 'petals') {
          p.x += p.vx + Math.sin(p.phase) * 0.55;
          p.y += p.vy;
          p.rot += p.vRot;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha * 0.82;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (mode === 'stars') {
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase * 1.4));
          ctx.save();
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = p.r > 2 ? 8 : 0;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (mode === 'fireflies') {
          p.x += Math.cos(p.phase * 0.7) * 0.45 + p.vx;
          p.y += Math.sin(p.phase * 0.9) * 0.45 + p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
          const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(p.phase * 1.8));
          ctx.save();
          ctx.globalAlpha = pulse * 0.9;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4.5);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (mode === 'peacock') {
          p.x += Math.sin(p.phase * 0.5) * 0.35;
          p.y -= 0.22;
          if (p.y < -30) {
            p.y = height + 30;
            p.x = Math.random() * width;
          }
          ctx.save();
          ctx.globalAlpha = (0.12 + 0.14 * Math.sin(p.phase)) * p.alpha;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
          grad.addColorStop(0, p.color);
          grad.addColorStop(0.6, `${p.color}55`);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          p.x += p.vx + Math.sin(p.phase) * 0.2;
          p.y += p.vy;
          if (p.y < -15) {
            p.y = height + 15;
            p.x = Math.random() * width;
          }
          if (p.x < -15) p.x = width + 15;
          if (p.x > width + 15) p.x = -15;

          const shimmer = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(p.phase * 2));
          ctx.save();
          ctx.globalAlpha = p.alpha * shimmer;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (mode === 'stars') {
        if (Math.random() < 0.014 && shootingStars.length < 2) {
          shootingStars.push({
            x: Math.random() * width * 0.7,
            y: Math.random() * height * 0.35,
            vx: 6 + Math.random() * 4,
            vy: 2.5 + Math.random() * 2,
            life: 1,
          });
        }
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const s = shootingStars[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.025;
          if (s.life <= 0) {
            shootingStars.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.strokeStyle = colors[0] || '#E6C97A';
          ctx.globalAlpha = s.life * 0.85;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 5, s.y - s.vy * 5);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (mode === 'fireworks' && Math.floor(tick * 60) % 90 === 0) {
        const cx = width * (0.2 + Math.random() * 0.6);
        const cy = height * (0.15 + Math.random() * 0.35);
        for (let i = 0; i < Math.min(10, particles.length); i++) {
          const idx = Math.floor(Math.random() * particles.length);
          particles[idx].x = cx;
          particles[idx].y = cy;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [mode, colors, density, paused, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
