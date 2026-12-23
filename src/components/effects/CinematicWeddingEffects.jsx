import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useWeddingHooks';

const HEART_COLORS = ['#ff4f91', '#ff5265', '#c67bff', '#fb87c8', '#e9a1ff', '#f4c95d'];
const BUBBLE_COLORS = ['#ffd4ec', '#e4d4ff', '#c9f5ff', '#fff0c2'];
const PETAL_COLORS = ['#d94f70', '#ed7890', '#f1a2b3', '#b93357', '#e7a9be'];
const BUTTERFLY_COLORS = ['#f5d477', '#ed9bb4', '#d2a4ff', '#a8d7e8', '#f8c779'];

const randomBetween = (min, max) => min + Math.random() * (max - min);
const makeParticle = (width, height, sizeMin, sizeMax, options = {}) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  size: randomBetween(sizeMin, sizeMax),
  phase: Math.random() * Math.PI * 2,
  alpha: randomBetween(options.alphaMin || 0.25, options.alphaMax || 0.7),
  color: options.colors[Math.floor(Math.random() * options.colors.length)],
  speed: randomBetween(options.speedMin || 8, options.speedMax || 20),
  drift: randomBetween(-1, 1),
  rotation: Math.random() * Math.PI * 2,
  rotationSpeed: randomBetween(-0.45, 0.45),
});

function createScene(width, height) {
  return {
    hearts: Array.from({ length: 68 }, () =>
      makeParticle(width, height, 5, 10, {
        colors: HEART_COLORS,
        speedMin: 8,
        speedMax: 22,
        alphaMin: 0.24,
        alphaMax: 0.52,
      })
    ),
    gold: Array.from({ length: 25 }, () =>
      makeParticle(width, height, 1.2, 2.8, {
        colors: ['#f6d365', '#d4af37', '#fff3c4'],
        speedMin: 6,
        speedMax: 16,
        alphaMin: 0.35,
        alphaMax: 0.8,
      })
    ),
    bubbles: Array.from({ length: 20 }, () =>
      makeParticle(width, height, 4, 9, {
        colors: BUBBLE_COLORS,
        speedMin: 7,
        speedMax: 17,
        alphaMin: 0.16,
        alphaMax: 0.38,
      })
    ),
    petals: Array.from({ length: 15 }, () =>
      makeParticle(width, height, 4, 8, {
        colors: PETAL_COLORS,
        speedMin: 16,
        speedMax: 34,
        alphaMin: 0.28,
        alphaMax: 0.58,
      })
    ),
    stars: Array.from({ length: 30 }, () =>
      makeParticle(width, height, 0.8, 2.1, {
        colors: ['#fff6d8', '#ffe8a3', '#ffffff'],
        alphaMin: 0.28,
        alphaMax: 0.75,
      })
    ),
    butterflies: Array.from({ length: 5 }, () =>
      makeParticle(width, height, 5, 8, {
        colors: BUTTERFLY_COLORS,
        speedMin: 12,
        speedMax: 27,
        alphaMin: 0.38,
        alphaMax: 0.7,
      })
    ),
  };
}

function drawHeart(ctx, particle, time) {
  const { x, y, size, color, alpha, phase } = particle;
  ctx.save();
  ctx.globalAlpha = alpha * (0.82 + Math.sin(time * 1.2 + phase) * 0.18);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 7;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.38);
  ctx.bezierCurveTo(-size * 0.2, size * 0.12, -size, -size * 0.28, -size * 0.74, -size * 0.72);
  ctx.bezierCurveTo(-size * 0.52, -size * 1.08, -size * 0.12, -size * 0.96, 0, -size * 0.62);
  ctx.bezierCurveTo(size * 0.12, -size * 0.96, size * 0.52, -size * 1.08, size * 0.74, -size * 0.72);
  ctx.bezierCurveTo(size, -size * 0.28, size * 0.2, size * 0.12, 0, size * 0.38);
  ctx.fill();
  ctx.restore();
}

function drawBubble(ctx, particle, time) {
  const { x, y, size, color, alpha, phase } = particle;
  ctx.save();
  ctx.globalAlpha = alpha * (0.8 + Math.sin(time + phase) * 0.2);
  ctx.fillStyle = color;
  ctx.globalAlpha *= 0.12;
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.8;
  ctx.shadowColor = color;
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.globalAlpha = alpha * 0.75;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(x - size * 0.3, y - size * 0.32, size * 0.18, size * 0.1, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPetal(ctx, particle) {
  ctx.save();
  ctx.translate(particle.x, particle.y);
  ctx.rotate(particle.rotation);
  ctx.globalAlpha = particle.alpha;
  ctx.fillStyle = particle.color;
  ctx.shadowColor = particle.color;
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.moveTo(0, -particle.size);
  ctx.bezierCurveTo(particle.size * 0.8, -particle.size * 0.45, particle.size * 0.75, particle.size * 0.65, 0, particle.size);
  ctx.bezierCurveTo(-particle.size * 0.75, particle.size * 0.65, -particle.size * 0.8, -particle.size * 0.45, 0, -particle.size);
  ctx.fill();
  ctx.restore();
}

function drawStar(ctx, particle, time) {
  const twinkle = 0.58 + Math.sin(time * 1.7 + particle.phase) * 0.34;
  ctx.save();
  ctx.globalAlpha = particle.alpha * twinkle;
  ctx.fillStyle = particle.color;
  ctx.shadowColor = particle.color;
  ctx.shadowBlur = particle.size > 1.5 ? 7 : 3;
  ctx.translate(particle.x, particle.y);
  ctx.rotate(particle.phase);
  ctx.beginPath();
  ctx.moveTo(0, -particle.size * 2);
  ctx.lineTo(particle.size * 0.45, -particle.size * 0.45);
  ctx.lineTo(particle.size * 2, 0);
  ctx.lineTo(particle.size * 0.45, particle.size * 0.45);
  ctx.lineTo(0, particle.size * 2);
  ctx.lineTo(-particle.size * 0.45, particle.size * 0.45);
  ctx.lineTo(-particle.size * 2, 0);
  ctx.lineTo(-particle.size * 0.45, -particle.size * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawButterfly(ctx, particle, time) {
  const flap = 0.25 + Math.abs(Math.sin(time * 4 + particle.phase)) * 0.55;
  ctx.save();
  ctx.translate(particle.x, particle.y);
  ctx.rotate(Math.sin(time + particle.phase) * 0.16);
  ctx.globalAlpha = particle.alpha;
  ctx.fillStyle = particle.color;
  ctx.shadowColor = particle.color;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.ellipse(-particle.size * 0.46, 0, particle.size * 0.55, particle.size * flap, -0.35, 0, Math.PI * 2);
  ctx.ellipse(particle.size * 0.46, 0, particle.size * 0.55, particle.size * flap, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#fff2d1';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, -particle.size * 0.35);
  ctx.lineTo(0, particle.size * 0.35);
  ctx.stroke();
  ctx.restore();
}

export function CinematicWeddingEffects({ paused = false, className = '' }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    let width = 0;
    let height = 0;
    let frameId = null;
    let lastFrameTime = 0;
    let elapsed = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const previousWidth = width;
      const previousHeight = height;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!sceneRef.current) {
        sceneRef.current = createScene(width, height);
      } else if (previousWidth && previousHeight) {
        for (const group of Object.values(sceneRef.current)) {
          for (const particle of group) {
            particle.x = (particle.x / previousWidth) * width;
            particle.y = (particle.y / previousHeight) * height;
          }
        }
      }
    };

    const draw = (delta, animate) => {
      const scene = sceneRef.current;
      if (!scene) return;
      if (animate) elapsed += delta;
      ctx.clearRect(0, 0, width, height);

      const updateFloaters = (particles, direction, sway = 0.2) => {
        for (const particle of particles) {
          if (animate) {
            particle.x += (particle.drift * 8 + Math.sin(elapsed * 0.7 + particle.phase) * sway * 20) * delta;
            particle.y += direction * particle.speed * delta;
            particle.rotation += particle.rotationSpeed * delta;

            if (particle.y < -particle.size * 3) {
              particle.y = height + particle.size * 2;
              particle.x = Math.random() * width;
            } else if (particle.y > height + particle.size * 3) {
              particle.y = -particle.size * 2;
              particle.x = Math.random() * width;
            }
            if (particle.x < -particle.size * 3) particle.x = width + particle.size * 2;
            if (particle.x > width + particle.size * 3) particle.x = -particle.size * 2;
          }
        }
      };

      updateFloaters(scene.hearts, -1, 0.14);
      updateFloaters(scene.gold, -1, 0.1);
      updateFloaters(scene.bubbles, -1, 0.24);
      updateFloaters(scene.petals, 1, 0.34);
      updateFloaters(scene.butterflies, 0, 0.8);

      for (const particle of scene.gold) {
        ctx.save();
        ctx.globalAlpha = particle.alpha * (0.6 + Math.sin(elapsed * 1.8 + particle.phase) * 0.35);
        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const particle of scene.bubbles) drawBubble(ctx, particle, elapsed);
      for (const particle of scene.petals) drawPetal(ctx, particle);
      for (const particle of scene.stars) drawStar(ctx, particle, elapsed);
      for (const particle of scene.butterflies) drawButterfly(ctx, particle, elapsed);
      for (const particle of scene.hearts) drawHeart(ctx, particle, elapsed);
    };

    const handleResize = () => {
      resize();
      if (paused || reducedMotion) draw(0, false);
    };

    resize();
    window.addEventListener('resize', handleResize, { passive: true });

    if (paused || reducedMotion) {
      draw(0, false);
      return () => window.removeEventListener('resize', handleResize);
    }

    const animate = (timestamp) => {
      if (document.visibilityState === 'hidden') {
        frameId = null;
        return;
      }
      const delta = lastFrameTime ? (timestamp - lastFrameTime) / 1000 : 0;
      if (!lastFrameTime || delta >= 1 / 30) {
        lastFrameTime = timestamp;
        draw(Math.min(delta, 0.05), true);
      }
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (frameId === null && document.visibilityState !== 'hidden') {
        lastFrameTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    };
    const stopAnimation = () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = null;
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') stopAnimation();
      else startAnimation();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    startAnimation();

    return () => {
      stopAnimation();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, [paused, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
