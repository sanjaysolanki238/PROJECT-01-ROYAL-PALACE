
import { useEffect, useRef, useState } from 'react';

export default function ScratchReveal({ onComplete }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(false);
  const lastPoint = useRef(null);
  const completedRef = useRef(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    canvas.width = 900;
    canvas.height = 560;

    const w = canvas.width;
    const h = canvas.height;

    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#6B1C37');
    gradient.addColorStop(0.5, '#3B1023');
    gradient.addColorStop(1, '#230916');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    // Royal gold frame
    ctx.strokeStyle = '#D8B66B';
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.strokeStyle = '#E8D4A5';
    ctx.lineWidth = 1;
    ctx.strokeRect(34, 34, w - 68, h - 68);

    // Decorative golden mandala circles
    ctx.save();
    ctx.translate(w / 2, h / 2);

    for (let i = 0; i < 36; i++) {
      ctx.rotate(Math.PI / 18);
      ctx.strokeStyle = 'rgba(231,205,145,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -185, 18, 55, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();

    // Scratch card text
    ctx.textAlign = 'center';

    ctx.fillStyle = '#F0D89C';
    ctx.font = '30px Georgia';
    ctx.fillText('शुभ विवाह', w / 2, 175);

    ctx.font = 'bold 52px Georgia';
    ctx.fillText('SCRATCH TO REVEAL', w / 2, 255);

    ctx.font = '25px Georgia';
    ctx.fillText('PRAGYA & ABHISHEK', w / 2, 320);

    ctx.font = '19px Georgia';
    ctx.fillText('Use your finger or mouse to reveal', w / 2, 385);

    ctx.font = '19px Georgia';
    ctx.fillText('A Beautiful Beginning', w / 2, 425);

    return () => {
      activeRef.current = false;
    };
  }, []);

  const getPoint = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    return {
      x: ((e.clientX - rect.left) / rect.width) * 900,
      y: ((e.clientY - rect.top) / rect.height) * 560,
      screenX: e.clientX - rect.left,
      screenY: e.clientY - rect.top,
    };
  };

  const erase = (point) => {
    const ctx = canvasRef.current.getContext('2d');

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(point.x, point.y, 43, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, 900, 560).data;

    let transparent = 0;
    let total = 0;

    for (let i = 3; i < data.length; i += 4 * 16) {
      total++;
      if (data[i] < 100) transparent++;
    }

    return transparent / total;
  };

  const addSparkles = (point) => {
    const newParticles = Array.from({ length: 4 }, (_, i) => ({
      id: `${Date.now()}-${Math.random()}-${i}`,
      x: point.screenX + (Math.random() - 0.5) * 35,
      y: point.screenY + (Math.random() - 0.5) * 35,
      size: 4 + Math.random() * 8,
    }));

    setParticles((prev) => [...prev.slice(-30), ...newParticles]);
  };

  const handlePointerDown = (e) => {
    activeRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);

    const point = getPoint(e);
    lastPoint.current = point;
    erase(point);
    addSparkles(point);
  };

  const handlePointerMove = (e) => {
    if (!activeRef.current) return;

    const point = getPoint(e);
    const last = lastPoint.current;

    if (last) {
      const distance = Math.hypot(
        point.x - last.x,
        point.y - last.y
      );

      const steps = Math.max(1, Math.ceil(distance / 15));

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;

        erase({
          x: last.x + (point.x - last.x) * t,
          y: last.y + (point.y - last.y) * t,
        });
      }
    }

    lastPoint.current = point;
    addSparkles(point);
  };

  const handlePointerUp = () => {
    activeRef.current = false;
    lastPoint.current = null;

    if (!completedRef.current && checkProgress() >= 0.68) {
      completedRef.current = true;
      onComplete?.();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#210916] p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,.18),transparent_65%)]" />

      <div className="relative w-full max-w-2xl">

        <div className="relative overflow-hidden rounded-2xl border-2 border-[#D8B66B] bg-[#F5EBDD] shadow-[0_0_70px_rgba(216,182,107,.25)]">

          {/* Revealed content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="text-[#A77C36] text-3xl mb-5">ॐ</div>

            <p className="text-[#A77C36] tracking-[0.3em] text-sm">
              शुभ विवाह
            </p>

            <h2 className="text-[#53152C] text-3xl sm:text-5xl mt-5"
              style={{ fontFamily: 'Georgia, serif' }}>
              PRAGYA
            </h2>

            <p className="text-[#A77C36] text-2xl my-2">WEDS</p>

            <h2 className="text-[#53152C] text-3xl sm:text-5xl"
              style={{ fontFamily: 'Georgia, serif' }}>
              ABHISHEK
            </h2>

            <p className="text-[#8C6940] mt-6 tracking-widest">
              A BEAUTIFUL BEGINNING
            </p>

            <div className="mt-6 text-[#53152C] text-sm">
              Wedding Invitation
            </div>
          </div>

          {/* Interactive scratch canvas */}
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative z-10 block w-full h-auto cursor-crosshair touch-none"
          />

          {/* Golden sparkle particles */}
          <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
            {particles.map((p) => (
              <span
                key={p.id}
                onAnimationEnd={() =>
                  setParticles((prev) =>
                    prev.filter((item) => item.id !== p.id)
                  )
                }
                style={{
                  left: p.x,
                  top: p.y,
                  width: p.size,
                  height: p.size,
                  position: 'absolute',
                  borderRadius: '50%',
                  background: '#FFE8A3',
                  boxShadow: '0 0 12px 4px #D8B66B',
                  animation: 'scratchSpark 850ms ease-out forwards',
                }}
              />
            ))}
          </div>
        </div>

        <p className="text-center text-[#E8D4A5] mt-6 text-xs tracking-[0.25em]">
          ✨ SCRATCH WITH LOVE TO OPEN YOUR INVITATION ✨
        </p>
      </div>

      <style>{`
        @keyframes scratchSpark {
          0% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
          100% {
            opacity: 0;
            transform: scale(0.1) translateY(-25px);
          }
        }
      `}</style>
    </div>
  );
}
