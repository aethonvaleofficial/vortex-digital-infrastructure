import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  driftX: number;
  driftY: number;
  depth: number; // 0.0 (far) to 1.0 (near)
  hue: number;   // color variation
}

interface NebulaBlob {
  x: number;
  y: number;
  radius: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  driftSpeedX: number;
  driftSpeedY: number;
  phaseX: number;
  phaseY: number;
}

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const scrollRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let nebulae: NebulaBlob[] = [];
    let width = 0;
    let height = 0;
    let time = 0;
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1200;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
      initNebulae();
    };

    const initNebulae = () => {
      // Create soft nebula glow blobs
      nebulae = [
        {
          x: width * 0.2, y: height * 0.3,
          radius: Math.max(width, height) * 0.35,
          r: 139, g: 92, b: 246, alpha: 0.035,
          driftSpeedX: 0.0003, driftSpeedY: 0.0002,
          phaseX: 0, phaseY: Math.PI * 0.5,
        },
        {
          x: width * 0.75, y: height * 0.6,
          radius: Math.max(width, height) * 0.3,
          r: 0, g: 180, b: 230, alpha: 0.025,
          driftSpeedX: 0.0002, driftSpeedY: 0.00035,
          phaseX: Math.PI, phaseY: 0,
        },
        {
          x: width * 0.5, y: height * 0.85,
          radius: Math.max(width, height) * 0.4,
          r: 80, g: 60, b: 180, alpha: 0.03,
          driftSpeedX: 0.00015, driftSpeedY: 0.00025,
          phaseX: Math.PI * 0.7, phaseY: Math.PI * 1.3,
        },
        {
          x: width * 0.9, y: height * 0.15,
          radius: Math.max(width, height) * 0.25,
          r: 0, g: 140, b: 200, alpha: 0.02,
          driftSpeedX: 0.00025, driftSpeedY: 0.0002,
          phaseX: Math.PI * 1.5, phaseY: Math.PI * 0.3,
        },
      ];
    };

    const initParticles = () => {
      const count = isMobile ? 60 : isTablet ? 130 : 220;
      particles = Array.from({ length: count }, () => {
        const depth = Math.random(); // 0 = far, 1 = near
        const depthFactor = 0.3 + depth * 0.7; // scale properties by depth

        // Color hue: mix of cyan (185), blue (220), violet (265)
        const hueOptions = [185, 200, 220, 250, 265];
        const hue = hueOptions[Math.floor(Math.random() * hueOptions.length)];

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          baseX: 0,
          baseY: 0,
          vx: 0,
          vy: 0,
          size: (Math.random() * 1.5 + 0.3) * depthFactor,
          opacity: (Math.random() * 0.5 + 0.15) * depthFactor,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinkleOffset: Math.random() * Math.PI * 2,
          driftX: (Math.random() - 0.5) * 0.06 * depthFactor,
          driftY: (Math.random() - 0.5) * 0.04 * depthFactor,
          depth,
          hue,
        };
      });
      particles.forEach(p => {
        p.baseX = p.x;
        p.baseY = p.y;
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };

    resize();
    window.addEventListener('resize', resize);
    if (!isMobile) {
      window.addEventListener('mousemove', onMouseMove);
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    const animate = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // --- Draw nebula glow layers ---
      if (!reduced) {
        for (const n of nebulae) {
          const driftX = Math.sin(time * n.driftSpeedX * 60 + n.phaseX) * width * 0.04;
          const driftY = Math.cos(time * n.driftSpeedY * 60 + n.phaseY) * height * 0.03;
          const nx = n.x + driftX;
          const ny = n.y + driftY;

          const gradient = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.radius);
          gradient.addColorStop(0, `rgba(${n.r},${n.g},${n.b},${n.alpha})`);
          gradient.addColorStop(0.4, `rgba(${n.r},${n.g},${n.b},${n.alpha * 0.5})`);
          gradient.addColorStop(1, 'transparent');

          ctx.fillStyle = gradient;
          ctx.fillRect(nx - n.radius, ny - n.radius, n.radius * 2, n.radius * 2);
        }
      }

      // --- Draw particles with depth ---
      const scrollY = scrollRef.current;

      particles.forEach(p => {
        // Scroll-based parallax — deeper particles shift less
        const scrollParallax = reduced ? 0 : scrollY * p.depth * 0.03;

        // Mouse parallax effect — near particles react more
        if (!reduced && !isMobile) {
          const mouseInfluence = 0.5 + p.depth * 0.5; // 0.5 to 1.0
          const dx = mouseRef.current.x - p.baseX;
          const dy = mouseRef.current.y - p.baseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 180 + p.depth * 60;

          if (dist < maxDist && dist > 0) {
            const force = (maxDist - dist) / maxDist;
            p.vx += (dx / dist) * force * 0.015 * mouseInfluence;
            p.vy += (dy / dist) * force * 0.015 * mouseInfluence;
          }

          // Apply drift
          p.vx += p.driftX * 0.08;
          p.vy += p.driftY * 0.08;

          // Friction
          p.vx *= 0.96;
          p.vy *= 0.96;

          // Update position with bounds
          p.x = p.baseX + p.vx * 40;
          p.y = p.baseY + p.vy * 40 - scrollParallax;

          // Clamp drift
          const maxDrift = 25;
          p.x = Math.max(p.baseX - maxDrift, Math.min(p.baseX + maxDrift, p.x));
        } else {
          // Mobile / reduced: simple position with scroll parallax
          p.x = p.baseX;
          p.y = p.baseY - scrollParallax;
        }

        // Twinkle effect
        const twinkle = Math.sin(time * p.twinkleSpeed * 60 + p.twinkleOffset) * 0.3 + 0.7;
        const currentOpacity = p.opacity * twinkle;

        // Convert hue to approximate RGB for glow
        const glowR = p.hue < 200 ? 0 : p.hue > 240 ? 139 : 40;
        const glowG = p.hue < 200 ? 200 : p.hue > 240 ? 92 : 120;
        const glowB = p.hue < 200 ? 255 : 246;

        // Draw particle with depth-appropriate glow
        const glowRadius = p.size * (1.5 + p.depth * 1.5);
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        gradient.addColorStop(0, `rgba(232, 237, 245, ${currentOpacity})`);
        gradient.addColorStop(0.4, `rgba(${glowR}, ${glowG}, ${glowB}, ${currentOpacity * 0.25})`);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core bright point — brighter for near particles
        const coreBrightness = 0.7 + p.depth * 0.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity * coreBrightness})`;
        ctx.fill();
      });

      // Draw subtle connection lines between nearby particles (desktop only, limited count)
      if (!reduced && !isMobile && particles.length < 200) {
        ctx.lineWidth = 0.5;

        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            // Only connect particles at similar depths
            if (Math.abs(particles[i].depth - particles[j].depth) > 0.4) continue;

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 90) {
              const avgDepth = (particles[i].depth + particles[j].depth) / 2;
              const alpha = (1 - dist / 90) * 0.04 * (0.3 + avgDepth * 0.7);
              ctx.strokeStyle = `rgba(0, 200, 240, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
