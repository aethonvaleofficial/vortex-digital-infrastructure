import { motion } from 'framer-motion';
import { Smartphone, Target, Sparkles, Zap, MapPin, Users } from 'lucide-react';
import NebulaLayer from './NebulaLayer';
import TiltCard from './TiltCard';

const EASE = [0.16, 1, 0.3, 1] as const;

const FEATURES = [
  { icon: Smartphone, title: 'Mobile-first layout', description: 'Built for how your customers actually browse — on their phones.', glow: '0,229,255' },
  { icon: Target, title: 'Lead-focused structure', description: 'Every page element is designed to convert visitors into inquiries.', glow: '139,92,246' },
  { icon: Sparkles, title: 'AI-assisted content', description: 'Smart, on-brand copy and content that sounds like you — not a template.', glow: '0,229,255' },
  { icon: Zap, title: 'Simple automation', description: 'Leads captured, saved, and forwarded to you automatically.', glow: '139,92,246' },
  { icon: MapPin, title: 'Local business friendly', description: 'Built for businesses with real customers in real neighborhoods.', glow: '0,229,255' },
  { icon: Users, title: 'Beginner-friendly process', description: "You don't need to know tech. We guide you every step of the way.", glow: '139,92,246' },
];

export default function WhyVortex() {
  return (
    <section id="why-vortex" style={{ position: 'relative', background: '#080B14', padding: '128px 0', overflow: 'hidden' }}>
      <NebulaLayer />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }} className="px-6 lg:px-12">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }} className="why-grid">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#8B5CF6', letterSpacing: '0.12em', marginBottom: 16 }}>
              {'> WHY VORTEX'}
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#E8EDF5', lineHeight: 1.1, marginBottom: 24 }}>
              Not just a website. A complete online presence.
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#A8B2C8', lineHeight: 1.7, marginBottom: 32 }}>
              A normal website only shows information. VORTEX creates a system that presents your business, captures leads, and makes your brand feel ready.
            </p>

            {/* Comparison card */}
            <motion.div
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12,
                padding: 24,
              }}
              whileHover={{ borderColor: 'rgba(0,229,255,0.2)' }}
            >
              <div style={{ display: 'flex', gap: 24, marginBottom: 20 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(168,178,200,0.5)', letterSpacing: '0.1em', marginBottom: 8 }}>TYPICAL FREELANCER</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8B2C8' }}>Just the website</div>
                </div>
                <div style={{ width: 1, background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#00E5FF', letterSpacing: '0.1em', marginBottom: 8 }}>VORTEX</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: '#E8EDF5' }}>Complete digital system</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {['Website', 'Brand', 'Content', 'Leads', 'Automation'].map((item) => (
                  <span key={item} style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                    color: '#00E5FF', letterSpacing: '0.05em',
                    background: 'rgba(0,229,255,0.06)',
                    border: '1px solid rgba(0,229,255,0.15)',
                    borderRadius: 4, padding: '4px 10px',
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right column - feature cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
              >
                <TiltCard
                  glowColor={`rgba(${feature.glow},0.08)`}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 12,
                    padding: 20,
                    height: '100%',
                  }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `rgba(${feature.glow},0.1)`,
                    border: `1px solid rgba(${feature.glow},0.15)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 12,
                  }}>
                    <feature.icon size={18} color={`rgba(${feature.glow},0.9)`} />
                  </div>
                  <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600, color: '#E8EDF5', marginBottom: 8 }}>
                    {feature.title}
                  </h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8B2C8', lineHeight: 1.5 }}>
                    {feature.description}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .why-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
