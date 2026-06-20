import { motion, useInView } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import NebulaLayer from './NebulaLayer';
import TiltCard from './TiltCard';
import { useRef } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

const STEPS = [
  {
    number: '01',
    title: 'Share your business',
    description: "Tell us what you do, who you serve, and what you need online. No technical knowledge required.",
  },
  {
    number: '02',
    title: 'We design the direction',
    description: 'We create your website structure, brand style, content plan, and system flow — tailored to your business.',
  },
  {
    number: '03',
    title: 'We build the digital setup',
    description: 'Website, contact form, service sections, branding assets, and automation — all built and ready.',
  },
  {
    number: '04',
    title: 'You launch',
    description: 'Your business gets a polished online presence ready to share with customers and start getting leads.',
  },
];

export default function ProcessPipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduced = useReducedMotion();

  return (
    <section id="process" style={{ position: 'relative', background: '#080B14', padding: '128px 0', overflow: 'hidden' }}>
      <NebulaLayer />

      <div ref={ref} style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }} className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ textAlign: 'center', marginBottom: 80 }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#8B5CF6', letterSpacing: '0.12em', marginBottom: 16 }}>
            {'> HOW IT WORKS'}
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#E8EDF5', lineHeight: 1.1, marginBottom: 16, margin: '0 0 16px 0' }}>
            From rough idea to ready-to-launch presence.
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#A8B2C8', maxWidth: 600, margin: '0 auto' }}>
            A simple, guided process — no tech knowledge needed.
          </p>
        </motion.div>

        {/* Desktop horizontal */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }} className="process-grid">
          {STEPS.map((step, i) => {
            const isActive = reduced || inView;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.15 }}
                style={{
                  position: 'relative',
                }}
              >
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 40,
                      right: 0,
                      left: 0,
                      height: 1,
                      background: 'linear-gradient(90deg, rgba(0,229,255,0.3), transparent)',
                      transform: 'translateX(50%)',
                      zIndex: 3,
                    }}
                    className="hidden lg:block"
                  />
                )}
                <TiltCard
                  glowColor="rgba(0, 229, 255, 0.08)"
                  style={{
                    textAlign: 'center',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 16,
                    padding: '28px 20px',
                  }}
                >
                  <motion.div
                    style={{
                      width: 80, height: 80, borderRadius: '50%',
                      background: isActive ? 'rgba(0,229,255,0.1)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isActive ? 'rgba(0,229,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 24px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 18,
                      fontWeight: 600,
                      color: isActive ? '#00E5FF' : 'rgba(168,178,200,0.4)',
                      transition: 'all 0.6s ease',
                    }}
                  >
                    {step.number}
                  </motion.div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 600, color: '#E8EDF5', marginBottom: 12 }}>
                    {step.title}
                  </h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8B2C8', lineHeight: 1.6 }}>
                    {step.description}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.6 }}
          style={{ textAlign: 'center', marginTop: 48 }}
        >
          <motion.button
            onClick={() => document.getElementById('project-form')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '16px 32px',
              borderRadius: 10,
              background: 'linear-gradient(135deg, rgba(0,229,255,0.12) 0%, rgba(139,92,246,0.12) 100%)',
              border: '1px solid rgba(0,229,255,0.35)',
              fontFamily: "'Inter', sans-serif",
              fontSize: 14, fontWeight: 600, letterSpacing: '0.08em',
              color: '#E8EDF5', cursor: 'pointer',
            }}
            whileHover={{ boxShadow: '0 0 30px rgba(0,229,255,0.25)' }}
          >
            SEE HOW IT WORKS FOR YOUR BUSINESS
          </motion.button>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .process-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
