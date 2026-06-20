import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  colorR: number;
  colorG: number;
  colorB: number;
  opacity: number;
  fadeDir: number;
}

const COLORS = [
  [45, 111, 255],
  [123, 63, 228],
  [0, 212, 255],
];

export const useParticles = (count: number, isEntering: boolean) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    particles: [] as Particle[],
    mouse: { x: -9999, y: -9999 },
    rafId: 0,
    enterForce: 0,
    isEntering: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const state = stateRef.current;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const { width, height } = canvas;
      state.particles = Array.from({ length: count }, () => {
        const [r, g, b] = COLORS[Math.floor(Math.random() * COLORS.length)];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: Math.random() * 1.5 + 1,
          colorR: r,
          colorG: g,
          colorB: b,
          opacity: Math.random() * 0.5 + 0.3,
          fadeDir: Math.random() > 0.5 ? 1 : -1,
        };
      });
    };

    setSize();
    window.addEventListener('resize', setSize);

    const onMouseMove = (e: MouseEvent) => {
      state.mouse = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      const { width, height } = canvas;
      const cx = width / 2;
      const cy = height / 2;

      ctx.fillStyle = 'rgba(5,5,8,0.05)';
      ctx.fillRect(0, 0, width, height);

      const force = state.enterForce;

      for (const p of state.particles) {
        // Center migration
        p.vx += (cx - p.x) * (0.00005 + force * 0.002);
        p.vy += (cy - p.y) * (0.00005 + force * 0.002);

        // Mouse repel (desktop only)
        if (window.innerWidth >= 1024) {
          const dx = p.x - state.mouse.x;
          const dy = p.y - state.mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150 && dist > 0) {
            const f = ((150 - dist) / 150) * 0.5;
            p.vx += (dx / dist) * f;
            p.vy += (dy / dist) * f;
          }
        }

        // Friction
        p.vx *= 0.99;
        p.vy *= 0.99;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Opacity pulse
        p.opacity += 0.002 * p.fadeDir;
        if (p.opacity > 0.8) { p.opacity = 0.8; p.fadeDir = -1; }
        if (p.opacity < 0.3) { p.opacity = 0.3; p.fadeDir = 1; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.colorR},${p.colorG},${p.colorB},${p.opacity})`;
        ctx.fill();
      }

      // Connection lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < state.particles.length; i++) {
        for (let j = i + 1; j < state.particles.length; j++) {
          const a = state.particles[i];
          const b = state.particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(45,111,255,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      state.rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(state.rafId);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [count]);

  // Ramp up enter force
  useEffect(() => {
    const state = stateRef.current;
    state.isEntering = isEntering;
    if (!isEntering) {
      state.enterForce = 0;
      return;
    }
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      state.enterForce = Math.min(elapsed / 400, 1);
      if (elapsed >= 400) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [isEntering]);

  return canvasRef;
};
