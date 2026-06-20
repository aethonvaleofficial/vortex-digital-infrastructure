import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface EntryGatewayProps {
  onEnter: () => void;
}

export default function EntryGateway({ onEnter }: EntryGatewayProps) {
  const [isEntering, setIsEntering] = useState(false);
  const [canClose, setCanClose] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setCanClose(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || window.innerWidth < 768) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  const handleEnter = async () => {
    if (!canClose) return;
    setIsEntering(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    onEnter();
  };

  // Calculate parallax offsets based on mouse position
  const parallaxX = (mousePos.x - 0.5) * 30;
  const parallaxY = (mousePos.y - 0.5) * 30;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 w-screen h-screen overflow-hidden"
        style={{ zIndex: 9999 }}
        initial={{ opacity: 1 }}
        exit={{ scale: 2.5, opacity: 0, filter: 'blur(8px)' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Deep space background */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 50%, rgba(10,15,35,1) 0%, rgba(5,5,10,1) 40%, rgba(2,2,5,1) 100%)
            `,
          }}
        />

        {/* Ultra HD Cosmic Canvas */}
        <CosmicPortalCanvas mousePos={mousePos} />

        {/* Nebula dust layers with parallax */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at ${50 + parallaxX * 0.5}% ${50 + parallaxY * 0.5}%, rgba(0,229,255,0.03) 0%, transparent 50%),
              radial-gradient(ellipse 60% 80% at ${60 - parallaxX * 0.3}% ${40 + parallaxY * 0.4}%, rgba(139,92,246,0.025) 0%, transparent 40%)
            `,
            opacity: prefersReducedMotion ? 0.5 : 1,
          }}
        />

        {/* Gravitational lensing effect - subtle depth behind center */}
        <motion.div
          className="absolute"
          style={{
            width: 400,
            height: 400,
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) translate(${parallaxX * 0.2}px, ${parallaxY * 0.2}px)`,
            background: `radial-gradient(circle, rgba(0,0,0,0) 30%, rgba(0,10,25,0.4) 50%, rgba(0,5,15,0.2) 70%, transparent 100%)`,
            filter: 'blur(20px)',
            pointerEvents: 'none',
          }}
        />

        {/* Orbiting particle trails - edge decoration */}
        <OrbitalParticles mousePos={mousePos} />

        {/* Main Content */}
        <div
          className="relative z-10 flex flex-col items-center justify-center h-screen text-center px-6"
          style={{ zIndex: 10 }}
        >
          {/* AETHON Pre-signature */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0 }}
            className="font-mono text-xs tracking-[0.2em] text-slate-400 opacity-60 mb-8"
          >
            ENGINEERED BY AETHON
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-extrabold text-5xl sm:text-6xl lg:text-8xl leading-tight mb-6 text-white"
            style={{
              textShadow: '0 0 80px rgba(0,229,255,0.4), 0 0 160px rgba(139,92,246,0.2), 0 4px 60px rgba(0,0,0,0.5)',
              letterSpacing: '0.1em',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            ENTER THE VORTEX
          </motion.h1>

          {/* Sub-heading */}
          <motion.p
            initial={{ opacity: 0, y: 40, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 text-lg sm:text-xl mb-12 max-w-2xl"
          >
            Digital infrastructure. Engineered for what's next.
          </motion.p>

          {/* Premium Entry Button */}
          <PremiumButton
            onClick={handleEnter}
            disabled={!canClose}
            mousePos={mousePos}
          >
            ENTER THE VORTEX
          </PremiumButton>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// Ultra-HD Cosmic Portal Canvas with multiple layered effects
function CosmicPortalCanvas({ mousePos }: { mousePos: { x: number; y: number } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const mouseRef = useRef(mousePos);

  useEffect(() => {
    mouseRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    const isMobile = window.innerWidth < 768;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    // Layer 1: Deep space background dust
    const dustCount = prefersReducedMotion ? 30 : (isMobile ? 50 : 150);
    const dustParticles = Array.from({ length: dustCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * 3 + 0.5, // Depth layer
      size: Math.random() * 1.5 + 0.3,
      opacity: Math.random() * 0.15 + 0.05,
      drift: { x: (Math.random() - 0.5) * 0.02, y: (Math.random() - 0.5) * 0.02 },
      color: Math.random() > 0.7 ? '139,92,246' : Math.random() > 0.3 ? '0,229,255' : '200,210,230',
    }));

    // Layer 2: Star particles with depth
    const starCount = prefersReducedMotion ? 20 : (isMobile ? 40 : 100);
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      baseX: 0,
      baseY: 0,
      z: Math.random() * 4 + 1,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 3 + 1,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));
    stars.forEach(s => { s.baseX = s.x; s.baseY = s.y; });

    // Layer 3: Cosmic ray streaks converging to center
    const rayCount = prefersReducedMotion ? 0 : (isMobile ? 8 : 20);
    const rays = Array.from({ length: rayCount }, (_, i) => {
      const angle = (i / rayCount) * Math.PI * 2;
      const distance = Math.random() * 300 + 200;
      return {
        angle,
        distance,
        length: Math.random() * 150 + 100,
        speed: Math.random() * 0.5 + 0.3,
        opacity: Math.random() * 0.15 + 0.05,
        width: Math.random() * 2 + 0.5,
        offset: Math.random() * Math.PI * 2,
      };
    });

    // Layer 4: Pulse waves (neutron-star style) - expand and fade completely
    const pulses: { radius: number; opacity: number; speed: number; maxRadius: number }[] = [];
    const addPulse = () => {
      if (prefersReducedMotion) return;
      pulses.push({
        radius: 0,
        opacity: 0.3,
        speed: Math.random() * 1 + 0.5,
        maxRadius: Math.random() * 200 + 300,
      });
    };
    // Add initial pulse
    addPulse();

    // Layer 5: Star clash sparks (tiny energy bursts far behind text)
    const sparkCount = prefersReducedMotion ? 0 : (isMobile ? 10 : 30);
    const sparks = Array.from({ length: sparkCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      life: Math.random(),
      maxLife: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? '0,229,255' : '139,92,246',
    }));

    // Layer 6: Gravitational particles (spiraling toward center)
    const gravityCount = prefersReducedMotion ? 0 : (isMobile ? 20 : 60);
    const gravityParticles = Array.from({ length: gravityCount }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 400 + 200;
      return {
        angle,
        distance: dist,
        baseDistance: dist,
        speed: Math.random() * 0.02 + 0.01,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.6 + 0.2,
        pullStrength: Math.random() * 0.0005 + 0.0002,
        color: Math.random() > 0.5 ? '0,229,255' : '139,92,246',
      };
    });

    // Pulse timer
    let pulseTimer = 0;
    const pulseInterval = 4000; // Add new pulse every 4 seconds

    const animate = () => {
      time += 0.016;
      pulseTimer += 16;

      // Add new pulse periodically
      if (pulseTimer >= pulseInterval && pulses.length < 3) {
        addPulse();
        pulseTimer = 0;
      }

      // Clear with slight motion blur effect
      ctx.fillStyle = 'rgba(5,5,10,0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Mouse parallax offset
      const px = (mx - 0.5) * 40;
      const py = (my - 0.5) * 40;

      // Layer 1: Deep dust
      dustParticles.forEach(p => {
        p.x += p.drift.x;
        p.y += p.drift.y;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const depthOffset = (p.z - 2) * 5;
        const drawX = p.x + px * p.z * 0.1 + depthOffset;
        const drawY = p.y + py * p.z * 0.1 + depthOffset;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
        ctx.fill();
      });

      // Layer 2: Stars with parallax
      stars.forEach(s => {
        const parallaxAmount = s.z * 8;
        const drawX = s.baseX + px * parallaxAmount * 0.05;
        const drawY = s.baseY + py * parallaxAmount * 0.05;

        const twinkle = Math.sin(time * s.twinkleSpeed + s.twinkleOffset) * 0.3 + 0.7;
        const op = s.opacity * twinkle;

        // Glow
        const gradient = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, s.size * 4);
        gradient.addColorStop(0, `rgba(255,255,255,${op})`);
        gradient.addColorStop(0.3, `rgba(0,229,255,${op * 0.5})`);
        gradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(drawX, drawY, s.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(drawX, drawY, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${op})`;
        ctx.fill();
      });

      // Layer 3: Cosmic rays converging to center
      rays.forEach(ray => {
        ray.angle += ray.speed * 0.01;
        const startX = cx + Math.cos(ray.angle + ray.offset) * (ray.distance + ray.length);
        const startY = cy + Math.sin(ray.angle + ray.offset) * (ray.distance + ray.length);
        const endX = cx + Math.cos(ray.angle + ray.offset) * (ray.distance * 0.3);
        const endY = cy + Math.sin(ray.angle + ray.offset) * (ray.distance * 0.3);

        const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.5, `rgba(0,229,255,${ray.opacity})`);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.moveTo(startX + px * 0.1, startY + py * 0.1);
        ctx.lineTo(endX + px * 0.1, endY + py * 0.1);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = ray.width;
        ctx.stroke();
      });

      // Layer 4: Pulse waves - expand and fade completely
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        pulse.radius += pulse.speed;
        pulse.opacity = Math.max(0, 0.3 - (pulse.radius / pulse.maxRadius) * 0.35);

        if (pulse.opacity <= 0 || pulse.radius >= pulse.maxRadius) {
          pulses.splice(i, 1);
          continue;
        }

        const gradient = ctx.createRadialGradient(cx, cy, pulse.radius * 0.8, cx, cy, pulse.radius);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.5, `rgba(0,229,255,${pulse.opacity * 0.3})`);
        gradient.addColorStop(0.8, `rgba(139,92,246,${pulse.opacity * 0.2})`);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(cx + px * 0.05, cy + py * 0.05, pulse.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      // Layer 5: Star clash sparks
      sparks.forEach(spark => {
        spark.life += 0.016;
        if (spark.life >= spark.maxLife) {
        spark.life = 0;
        spark.x = Math.random() * canvas.width;
        spark.y = Math.random() * canvas.height;
        spark.maxLife = Math.random() * 2 + 1;
      }

      const lifeRatio = spark.life / spark.maxLife;
      const op = Math.sin(lifeRatio * Math.PI) * 0.8;

      const gradient = ctx.createRadialGradient(spark.x, spark.y, 0, spark.x, spark.y, spark.size * 3);
      gradient.addColorStop(0, `rgba(${spark.color},${op})`);
      gradient.addColorStop(0.5, `rgba(255,255,255,${op * 0.5})`);
      gradient.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.arc(spark.x + px * 0.15, spark.y + py * 0.15, spark.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    });

      // Layer 6: Gravitational particles spiraling
      gravityParticles.forEach(gp => {
        gp.angle += gp.speed;
        gp.distance -= gp.distance * gp.pullStrength;

        // Reset when too close to center
        if (gp.distance < 50) {
          gp.distance = gp.baseDistance;
          gp.angle = Math.random() * Math.PI * 2;
        }

        const drawX = cx + Math.cos(gp.angle) * gp.distance + px * 0.08;
        const drawY = cy + Math.sin(gp.angle) * gp.distance + py * 0.08;

        // Trail effect
        const trailLength = 20;
        for (let t = 0; t < trailLength; t++) {
          const trailAngle = gp.angle - t * 0.02;
          const trailDist = gp.distance + t * 0.5;
          const trailX = cx + Math.cos(trailAngle) * trailDist + px * 0.08;
          const trailY = cy + Math.sin(trailAngle) * trailDist + py * 0.08;
          const trailOp = gp.opacity * (1 - t / trailLength) * 0.3;

          ctx.beginPath();
          ctx.arc(trailX, trailY, gp.size * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${gp.color},${trailOp})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(drawX, drawY, gp.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${gp.color},${gp.opacity})`;
        ctx.fill();
      });

      // Subtle center glow (gravitational lensing)
      const centerGlow = ctx.createRadialGradient(cx + px * 0.1, cy + py * 0.1, 0, cx + px * 0.1, cy + py * 0.1, 150);
      centerGlow.addColorStop(0, 'rgba(0,229,255,0.02)');
      centerGlow.addColorStop(0.5, 'rgba(139,92,246,0.015)');
      centerGlow.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(cx + px * 0.1, cy + py * 0.1, 150, 0, Math.PI * 2);
      ctx.fillStyle = centerGlow;
      ctx.fill();

      rafId = requestAnimationFrame(animate);
    };

    if (!prefersReducedMotion) {
      animate();
    } else {
      // Static render for reduced motion
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Draw static stars
      stars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.baseX, s.baseY, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.opacity * 0.5})`;
        ctx.fill();
      });

      // Draw static dust
      dustParticles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
        ctx.fill();
      });

      // Subtle center glow
      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120);
      centerGlow.addColorStop(0, 'rgba(0,229,255,0.03)');
      centerGlow.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(cx, cy, 120, 0, Math.PI * 2);
      ctx.fillStyle = centerGlow;
      ctx.fill();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}

// Orbital particle trails around edges
function OrbitalParticles({ mousePos }: { mousePos: { x: number; y: number } }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const particles = Array.from({ length: prefersReducedMotion ? 0 : 8 }, (_, i) => ({
    angle: (i / 8) * Math.PI * 2,
    speed: 0.003 + Math.random() * 0.002,
    distance: 320 + Math.random() * 60,
    size: 2 + Math.random() * 2,
    opacity: 0.3 + Math.random() * 0.4,
    color: i % 2 === 0 ? '0,229,255' : '139,92,246',
  }));

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    >
      {particles.map((p, i) => {
        const px = (mousePos.x - 0.5) * 20;
        const py = (mousePos.y - 0.5) * 20;
        const x = 50 + Math.cos(p.angle) * (p.distance / 8) + px * 0.05;
        const y = 50 + Math.sin(p.angle) * (p.distance / 8) + py * 0.05;

        return (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: `rgba(${p.color},${p.opacity})`,
              boxShadow: `0 0 ${p.size * 3}px rgba(${p.color},${p.opacity * 0.5})`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              x: [0, px * 0.2, 0],
              y: [0, py * 0.2, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
}

// Premium magnetic button with glassy depth
function PremiumButton({
  children,
  onClick,
  disabled,
  mousePos,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled: boolean;
  mousePos: { x: number; y: number };
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [buttonCenter, setButtonCenter] = useState({ x: 0.5, y: 0.5 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    setButtonCenter({
      x: rect.left / window.innerWidth + rect.width / window.innerWidth / 2,
      y: rect.top / window.innerHeight + rect.height / window.innerHeight / 2,
    });
  }, []);

  // Magnetic effect - button follows cursor slightly
  const magneticX = isHovered ? (mousePos.x - buttonCenter.x) * 20 : 0;
  const magneticY = isHovered ? (mousePos.y - buttonCenter.y) * 15 : 0;

  return (
    <motion.button
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 40, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, delay: 0.6 }}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '18px 40px',
        borderRadius: 12,
        fontFamily: "'Inter', sans-serif",
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: '#E8EDF5',
        cursor: disabled ? 'wait' : 'pointer',
        border: 'none',
        background: 'transparent',
        transform: `translate(${magneticX}px, ${magneticY}px)`,
        transition: 'transform 0.2s ease-out',
      }}
    >
      {/* Glassy background layer */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 12,
          background: `
            linear-gradient(135deg, rgba(0,40,80,0.6) 0%, rgba(20,10,40,0.7) 50%, rgba(0,30,60,0.6) 100%)
          `,
          border: '1px solid rgba(0,229,255,0.25)',
          boxShadow: `
            0 8px 32px rgba(0,0,0,0.4),
            0 0 40px rgba(0,229,255,0.1),
            inset 0 1px 0 rgba(255,255,255,0.1),
            inset 0 -1px 0 rgba(0,0,0,0.2)
          `,
          backdropFilter: 'blur(10px)',
          transition: 'all 0.4s ease',
        }}
        animate={isHovered ? {
          boxShadow: `
            0 12px 48px rgba(0,0,0,0.5),
            0 0 60px rgba(0,229,255,0.25),
            inset 0 1px 0 rgba(255,255,255,0.2),
            inset 0 -1px 0 rgba(0,0,0,0.2)
          `,
        } : {}}
      />

      {/* Inner glow */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 2,
          borderRadius: 10,
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(0,229,255,0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.1) 0%, transparent 50%)
          `,
          opacity: isHovered ? 1 : 0.5,
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Button text */}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>

      {/* Animated border glow */}
      <motion.div
        style={{
          position: 'absolute',
          inset: -1,
          borderRadius: 13,
          border: '1px solid transparent',
          background: `
            linear-gradient(90deg, transparent, rgba(0,229,255,0.4), rgba(139,92,246,0.4), transparent) border-box
          `,
          WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          opacity: isHovered ? 1 : 0.3,
          transition: 'opacity 0.4s ease',
        }}
        animate={isHovered ? {
          opacity: [0.5, 1, 0.5],
        } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.button>
  );
}
