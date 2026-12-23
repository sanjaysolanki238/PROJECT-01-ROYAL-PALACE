import { useEffect, useRef, useState } from 'react';

const COLORS = [
  '#ff4f9a',
  '#ff5263',
  '#c56bff',
  '#648cff',
  '#46ddf5',
  '#54df9b',
  '#ffe16a',
  '#f4c95d',
];
const MAX_BUBBLES = 72;

export function BubbleCursorEffect() {
  const [bubbles, setBubbles] = useState([]);
  const [motionReduced, setMotionReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const nextId = useRef(0);
  const lastPointer = useRef(null);
  const pendingPointer = useRef(null);
  const frame = useRef(null);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = (event) => setMotionReduced(event.matches);
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    if (motionReduced) {
      setBubbles([]);
      return undefined;
    }

    const addBubbles = (x, y, count, burst = false) => {
      const additions = Array.from({ length: count }, () => {
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const size = burst ? 7 + Math.random() * 12 : 5 + Math.random() * 8;
        return {
          id: nextId.current++,
          x,
          y,
          color,
          size,
          duration: 850 + Math.random() * 650,
          delay: Math.random() * 110,
          drift: (Math.random() - 0.5) * (burst ? 90 : 42),
          rise: 45 + Math.random() * (burst ? 65 : 45),
          scale: 0.65 + Math.random() * 0.8,
        };
      });

      setBubbles((current) => [...current, ...additions].slice(-MAX_BUBBLES));
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      pendingPointer.current = { x: event.clientX, y: event.clientY };
      if (frame.current !== null) return;

      frame.current = window.requestAnimationFrame(() => {
        frame.current = null;
        const point = pendingPointer.current;
        if (!point) return;

        const previous = lastPointer.current;
        if (!previous || Math.hypot(point.x - previous.x, point.y - previous.y) >= 12) {
          addBubbles(point.x, point.y, 1);
          lastPointer.current = point;
        }
      });
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.pointerType !== 'mouse' && event.pointerType !== 'touch' && event.button !== 0) return;
      addBubbles(event.clientX, event.clientY, 8 + Math.floor(Math.random() * 5), true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
      frame.current = null;
      pendingPointer.current = null;
    };
  }, [motionReduced]);

  if (bubbles.length === 0) return null;

  return (
    <div className="bubble-cursor-layer" aria-hidden="true">
      {bubbles.map((bubble) => (
        <span
          key={bubble.id}
          className="bubble-cursor-particle"
          style={{
            left: bubble.x,
            top: bubble.y,
            width: bubble.size,
            height: bubble.size,
            backgroundColor: bubble.color,
            boxShadow: `inset -2px -2px 4px ${bubble.color}66, 0 0 10px ${bubble.color}99`,
            animationDuration: `${bubble.duration}ms`,
            animationDelay: `${bubble.delay}ms`,
            '--bubble-drift': `${bubble.drift}px`,
            '--bubble-rise': `${bubble.rise}px`,
            '--bubble-scale': bubble.scale,
          }}
          onAnimationEnd={() => {
            setBubbles((current) => current.filter((item) => item.id !== bubble.id));
          }}
        />
      ))}
    </div>
  );
}
