import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function VortexFooter() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ position: 'relative', background: '#050509', borderTop: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.3), rgba(139,92,246,0.3), transparent)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)',
          width: '40vw', height: 80,
          background: 'radial-gradient(ellipse, rgba(0,229,255,0.06) 0%, transparent 70%)',
          filter: 'blur(20px)', pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{
          maxWidth: 1280, margin: '0 auto', padding: '64px 48px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, textAlign: 'center',
          position: 'relative', zIndex: 1,
        }}
        className="px-6 lg:px-12"
      >
        <div>
          <div style={{
            fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 800,
            color: '#E8EDF5', letterSpacing: '0.1em', marginBottom: 8,
            textShadow: '0 0 40px rgba(0,229,255,0.2)',
          }}>
            VORTEX
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'rgba(168,178,200,0.4)', letterSpacing: '0.12em' }}>
            Website crafted by VORTEX · Engineered by AETHON
          </div>
        </div>

        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { label: 'Services', id: 'services' },
            { label: 'Process', id: 'process' },
            { label: 'Contact', id: 'project-form' },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                fontFamily: "'Inter', sans-serif", fontSize: 13,
                color: 'rgba(168,178,200,0.5)', background: 'transparent', border: 'none',
                cursor: 'pointer', transition: 'color 0.2s ease', letterSpacing: '0.02em',
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.04)' }} />

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(168,178,200,0.25)', letterSpacing: '0.08em' }}>
          © {new Date().getFullYear()} VORTEX. All systems reserved.
        </div>
      </motion.div>
    </footer>
  );
}
