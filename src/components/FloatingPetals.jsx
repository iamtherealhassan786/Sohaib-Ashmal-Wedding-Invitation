import { useEffect, useRef } from 'react';

const PALETTE = [
  'rgba(232, 166, 152, 0.78)', // blush rose
  'rgba(222, 146, 134, 0.72)', // dusty rose
  'rgba(238, 204, 126, 0.78)', // warm gold
  'rgba(244, 218, 154, 0.72)', // champagne gold
  'rgba(250, 240, 222, 0.8)',  // ivory cream
];

function createPetal(width, height, startAnywhere = true) {
  const size = 5 + Math.random() * 6.5;
  return {
    x: Math.random() * width,
    y: startAnywhere ? Math.random() * height : -20 - Math.random() * 60,
    vx: (Math.random() - 0.5) * 0.45,
    vy: 0.45 + Math.random() * 0.65,
    rx: size * 0.58,
    ry: size * 0.34,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.032,
    swayAmp: 0.35 + Math.random() * 0.65,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.008 + Math.random() * 0.014,
    tumble: Math.random() * Math.PI * 2,
    vTumble: 0.018 + Math.random() * 0.024,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    isBurst: false,
    life: 1,
  };
}

export default function FloatingPetals({ burstTrigger }) {
  const canvasRef = useRef(null);
  const petalsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = width < 640 ? 22 : 34;
    petalsRef.current = Array.from({ length: count }, () =>
      createPetal(width, height, true)
    );

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const list = petalsRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.swayPhase += p.swaySpeed;
        p.tumble += p.vTumble;
        p.rot += p.vRot;

        if (p.isBurst) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.075;
          p.vx *= 0.992;
          p.life -= 0.011;
          if (p.life <= 0) {
            list.splice(i, 1);
            continue;
          }
        } else {
          p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
          p.y += p.vy;
          if (p.y > height + 30) {
            Object.assign(p, createPetal(width, height, false));
          }
          if (p.x < -30) p.x = width + 20;
          if (p.x > width + 30) p.x = -20;
        }

        const scaleY = 0.42 + 0.58 * Math.abs(Math.cos(p.tumble));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, scaleY);
        ctx.globalAlpha = p.isBurst ? Math.max(0, p.life) : 0.85;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (!burstTrigger || !burstTrigger.id) return;
    const x = burstTrigger.x ?? window.innerWidth * 0.5;
    const y = burstTrigger.y ?? window.innerHeight * 0.5;
    const extra = Array.from({ length: burstTrigger.count || 32 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5.2;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        rx: 4.5 + Math.random() * 5,
        ry: 2.8 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        swayAmp: 0,
        swayPhase: 0,
        swaySpeed: 0,
        tumble: Math.random() * Math.PI * 2,
        vTumble: 0.08 + Math.random() * 0.08,
        color:
          burstTrigger.colors?.[
            Math.floor(Math.random() * burstTrigger.colors.length)
          ] || PALETTE[Math.floor(Math.random() * PALETTE.length)],
        isBurst: true,
        life: 1,
      };
    });
    petalsRef.current.push(...extra);
  }, [burstTrigger]);

  return <canvas ref={canvasRef} className="petals-canvas" aria-hidden="true" />;
}
