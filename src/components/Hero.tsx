import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import StarField from './StarField';
import NebulaLayer from './NebulaLayer';

const EASE = [0.16, 1, 0.3, 1] as const;

function VortexOrb() {
  const reduced = useReducedMotion();
  const orbRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    if (reduced || !orbRef.current) return;
    const isMobile = window.innerWidth < 768;

    const onMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      targetRef.current = {
        x: ((e.clientY - cy) / cy) * -15,
        y: ((e.clientX - cx) / cx) * 15,
      };
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      rotationRef.current.x += (targetRef.current.x - rotationRef.current.x) * 0.05;
      rotationRef.current.y += (targetRef.current.y - rotationRef.current.y) * 0.05;
      if (orbRef.current) {
        orbRef.current.style.transform = `perspective(1000px) rotateX(${rotationRef.current.x}deg) rotateY(${rotationRef.current.y}deg)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [reduced]);

  return (
    <div
      style={{
        position: 'relative',
        width: 380,
        height: 380,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: -60,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,229,255,0.08) 0%, rgba(139,92,246,0.06) 50%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />

      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 380,
          height: 380,
          borderRadius: '50%',
          border: '1px solid rgba(0,229,255,0.3)',
          boxShadow: '0 0 20px rgba(0,229,255,0.1)',
          transform: 'rotateX(70deg) rotateZ(12deg)',
        }}
        animate={reduced ? {} : { rotateZ: [12, 372] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 320,
          height: 320,
          borderRadius: '50%',
          border: '1px solid rgba(139,92,246,0.3)',
          boxShadow: '0 0 20px rgba(139,92,246,0.1)',
          transform: 'rotateX(70deg) rotateZ(-18deg)',
        }}
        animate={reduced ? {} : { rotateZ: [-18, -378] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />

      <div ref={orbRef} style={{ position: 'absolute', width: 240, height: 240 }}>
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 35% 35%, rgba(0,229,255,0.15) 0%, rgba(139,92,246,0.12) 40%, rgba(5,5,9,0.95) 70%)',
            border: '1px solid rgba(0,229,255,0.15)',
            boxShadow: `
              0 0 60px rgba(0,229,255,0.12),
              0 0 120px rgba(139,92,246,0.08),
              inset 0 0 80px rgba(0,0,0,0.8),
              inset 0 30px 60px rgba(0,229,255,0.08),
              inset -20px 0 40px rgba(139,92,246,0.1)
            `,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -1,
              left: '20%',
              right: '20%',
              height: 2,
              borderRadius: 1,
              background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.7), transparent)',
              filter: 'blur(1px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,229,255,0.15), transparent 70%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.2em',
                color: 'rgba(232,237,245,0.6)',
              }}
            >
              VORTEX
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                color: 'rgba(0,229,255,0.5)',
                letterSpacing: '0.15em',
              }}
            >
              ONLINE
            </span>
          </div>
        </div>
      </div>

      {[
        { label: 'WEB SYS', sub: 'v4.2', top: '8%', right: '-4%', delay: 0 },
        { label: 'AI FLOW', sub: 'ACTIVE', top: '72%', right: '-6%', delay: 0.3 },
        { label: 'BRAND', sub: 'LOADED', top: '80%', left: '-4%', delay: 0.6 },
        { label: 'LAUNCH', sub: 'READY', top: '10%', left: '-6%', delay: 0.9 },
      ].map((f) => (
        <motion.div
          key={f.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 + f.delay, duration: 0.6, ease: EASE }}
          style={{
            position: 'absolute',
            top: f.top,
            right: f.right,
            left: f.left,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
            borderRadius: 8,
            padding: '6px 10px',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9,
              color: 'rgba(0,229,255,0.8)',
              letterSpacing: '0.1em',
            }}
          >
            {f.label}
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 8,
              color: 'rgba(168,178,200,0.6)',
              letterSpacing: '0.08em',
            }}
          >
            {f.sub}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

interface Props {
  onScrollToServices: () => void;
  onScrollToForm: () => void;
}

export default function Hero({ onScrollToServices, onScrollToForm }: Props) {
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 600], [0, -60]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const stagger = (delay: number) => ({
    initial: reduced ? {} : { opacity: 0, y: 30, filter: 'blur(4px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        background: '#050509',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <StarField />
      <NebulaLayer variant="hero" />

      <div
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '96px 48px',
          display: 'flex',
          alignItems: 'center',
          gap: 80,
        }}
        className="px-6 lg:px-12 flex-col lg:flex-row"
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <motion.div {...stagger(0.1)}>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: '#00E5FF',
                letterSpacing: '0.12em',
                marginBottom: 24,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#00E5FF',
                  boxShadow: '0 0 8px rgba(0,229,255,0.8)',
                  animation: 'pulse 2s ease-in-out infinite',
                }}
              />
              VORTEX COMMAND CENTER · SYSTEM ACTIVE
            </div>
          </motion.div>

          <motion.h1
            {...stagger(0.2)}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(2.5rem, 5vw, 5rem)',
              lineHeight: 1.05,
              color: '#E8EDF5',
              letterSpacing: '-0.01em',
              marginBottom: 24,
            }}
          >
            Digital Infrastructure{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00E5FF 0%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Engineered for What's Next
            </span>
          </motion.h1>

          <motion.p
            {...stagger(0.35)}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
              color: '#A8B2C8',
              lineHeight: 1.7,
              marginBottom: 40,
              maxWidth: 560,
            }}
          >
            VORTEX builds the systems that power your digital presence — from
            architecture and brand to automation and growth. One agency. Full-stack
            digital command.
          </motion.p>

          <motion.div
            {...stagger(0.5)}
            style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
          >
            <motion.button
              onClick={onScrollToForm}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: 'rgba(0,229,255,0.06)',
                border: '1px solid rgba(0,229,255,0.4)',
                borderRadius: 8,
                padding: '14px 28px',
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: '#E8EDF5',
                cursor: 'pointer',
                boxShadow: '0 0 30px rgba(0,229,255,0.12)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              whileHover={{
                boxShadow: '0 0 40px rgba(0,229,255,0.3)',
                background: 'rgba(0,229,255,0.1)',
                y: -2,
              }}
              whileTap={{ y: 0 }}
            >
              Build My System
              <ArrowRight size={16} />
            </motion.button>

            <motion.button
              onClick={onScrollToServices}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'transparent',
                border: 'none',
                padding: '14px 4px',
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 500,
                letterSpacing: '0.04em',
                color: '#A8B2C8',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
              }}
              whileHover={{ color: '#E8EDF5' }}
            >
              Explore Modules
              <motion.span style={{ display: 'inline-block' }} whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400 }}>
                <ArrowRight size={16} />
              </motion.span>
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          style={{ y: orbY, flexShrink: 0 }}
          initial={reduced ? {} : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.4 }}
          className="hidden lg:flex items-center justify-center"
        >
          <VortexOrb />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            color: 'rgba(168,178,200,0.5)',
            letterSpacing: '0.15em',
          }}
        >
          SCROLL TO NAVIGATE
        </div>
        <motion.div
          style={{
            width: 1,
            height: 32,
            background: 'linear-gradient(to bottom, rgba(0,229,255,0.5), transparent)',
          }}
          animate={reduced ? {} : { scaleY: [1, 0, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
