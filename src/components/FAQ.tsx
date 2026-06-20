import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import NebulaLayer from './NebulaLayer';
import TiltCard from './TiltCard';

const EASE = [0.16, 1, 0.3, 1] as const;

const FAQS = [
  {
    q: 'Do I need a website if I already have Instagram?',
    a: 'Instagram helps with discovery, but a website builds trust and gives customers a clear place to see your services, contact you, and take action. A website works for you 24/7 and isn\'t dependent on algorithm changes.',
  },
  {
    q: 'Can VORTEX help small local businesses?',
    a: 'Yes. VORTEX is designed for local businesses like cafés, coaching classes, salons, gyms, clinics, restaurants, service providers, and creators who need a professional online presence.',
  },
  {
    q: 'Can you make only a landing page?',
    a: 'Yes. If you only need one focused landing page for leads, bookings, or a specific offer, VORTEX can build that without forcing a full website package.',
  },
  {
    q: 'Do you provide content too?',
    a: 'Yes. VORTEX can create captions, post ideas, Reel scripts, service copy, and business descriptions using AI-assisted tools tailored to your brand voice.',
  },
  {
    q: 'Can you help with Google Business Profile?',
    a: 'Yes. VORTEX can improve your Google Business Profile with better descriptions, services, timings, photo guidance, review replies, and local search structure.',
  },
  {
    q: 'Do I need technical knowledge to work with VORTEX?',
    a: 'No. You only need to share your business details, goals, and preferences. VORTEX handles the structure, design, setup, and launch guidance.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" style={{ position: 'relative', background: '#050509', padding: '128px 0', overflow: 'hidden' }}>
      <NebulaLayer />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 800, margin: '0 auto', padding: '0 48px' }} className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#8B5CF6', letterSpacing: '0.12em', marginBottom: 16 }}>
            {'> FAQ'}
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#E8EDF5', lineHeight: 1.1, marginBottom: 16, margin: '0 0 16px 0' }}>
            Common questions.
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#A8B2C8' }}>
            Everything you need to know before starting.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
            >
              <TiltCard
                glowColor="rgba(139, 92, 246, 0.06)"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 12,
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '20px 24px',
                    textAlign: 'left',
                    gap: 16,
                    cursor: 'pointer',
                    background: 'transparent',
                    border: 'none',
                  }}
                >
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, color: '#E8EDF5' }}>
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    style={{ flexShrink: 0 }}
                  >
                    <ChevronDown size={20} color={open === i ? '#00E5FF' : '#A8B2C8'} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 24px 20px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 14,
                          color: '#A8B2C8',
                          lineHeight: 1.7,
                          marginTop: 16,
                        }}>
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
