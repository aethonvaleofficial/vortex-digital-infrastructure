import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import NebulaLayer from './NebulaLayer';
import TiltCard from './TiltCard';

const EASE = [0.16, 1, 0.3, 1] as const;

const PLANS = [
  {
    label: 'QUICK ONLINE POLISH',
    name: 'VORTEX Starter',
    description: 'For businesses that need a quick online presence fix before the next step.',
    price: '₹999 – ₹1,999',
    subtext: 'Starting price range',
    badge: null,
    features: [
      'Instagram bio improvement',
      'Highlight structure design',
      '5 post ideas',
      'Google profile improvement checklist',
      'Basic business description',
    ],
    cta: 'Start Small',
    glow: '168,178,200',
    serviceId: 'vortex-starter',
    brief: 'Looking for a quick online polish with Instagram bio, highlight structure, and basic business description.',
  },
  {
    label: 'PREMIUM ONE-PAGE WEBSITE',
    name: 'VORTEX Web',
    description: 'For businesses that need a clean, professional website to build trust and capture leads.',
    price: '₹4,999 – ₹9,999',
    subtext: 'Starting price range',
    badge: 'Most Popular',
    features: [
      'One-page business website',
      'Contact form',
      'WhatsApp button',
      'Location section',
      'Services section',
      'Basic SEO structure',
    ],
    cta: 'Build My Website',
    glow: '0,229,255',
    serviceId: 'vortex-web',
    brief: 'Need a professional one-page website with contact form, WhatsApp button, and services section.',
    highlight: true,
  },
  {
    label: 'COMPLETE DIGITAL SYSTEM',
    name: 'VORTEX Command',
    description: 'For businesses that want to launch with a complete, professional online system.',
    price: '₹9,999 – ₹19,999',
    subtext: 'Starting price range',
    badge: 'Best Value',
    features: [
      'Website (multi-section)',
      'Brand direction',
      'Instagram content plan',
      'Google profile improvement',
      'Lead form + automation',
      'Launch copy',
    ],
    cta: 'Build My System',
    glow: '139,92,246',
    serviceId: 'vortex-command',
    brief: 'Looking for the complete VORTEX system with website, branding, content, Google profile, and lead automation.',
  },
];

interface Props {
  onSelectService: (serviceId: string, brief: string) => void;
}

export default function Pricing({ onSelectService }: Props) {
  return (
    <section id="pricing" style={{ position: 'relative', background: '#050509', padding: '128px 0', overflow: 'hidden' }}>
      <NebulaLayer />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }} className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ maxWidth: 768, margin: '0 auto 64px', textAlign: 'center' }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#8B5CF6', letterSpacing: '0.12em', marginBottom: 16 }}>
            {'> PRICING · 3 TIERS AVAILABLE'}
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#E8EDF5', lineHeight: 1.1, marginBottom: 16, margin: '0 0 16px 0' }}>
            System Packages
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#A8B2C8', lineHeight: 1.7, maxWidth: 480, margin: '0 auto' }}>
            Pick the package that fits your stage. No hidden fees, no complicated add-ons.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
            >
              <TiltCard
                glowColor={`rgba(${plan.glow},0.12)`}
                style={{
                  position: 'relative',
                  background: plan.highlight ? `rgba(${plan.glow},0.08)` : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${plan.highlight ? `rgba(${plan.glow},0.35)` : 'rgba(255,255,255,0.08)'}`,
                  borderRadius: 20,
                  padding: '32px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                {plan.badge && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -14,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '6px 16px',
                      borderRadius: 20,
                      background: `rgba(${plan.glow},0.2)`,
                      border: `1px solid rgba(${plan.glow},0.4)`,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      color: '#E8EDF5',
                      zIndex: 3,
                    }}
                  >
                    <Star size={12} style={{ color: `rgba(${plan.glow},1)` }} />
                    {plan.badge}
                  </div>
                )}

                <div style={{ marginBottom: 24 }}>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(168,178,200,0.6)', letterSpacing: '0.1em', marginBottom: 8 }}>
                    {plan.label}
                  </p>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: '#E8EDF5', marginBottom: 12 }}>
                    {plan.name}
                  </h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8B2C8', lineHeight: 1.6 }}>
                    {plan.description}
                  </p>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 800, color: '#E8EDF5' }}>
                      {plan.price}
                    </span>
                  </div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(168,178,200,0.5)', marginTop: 4 }}>
                    {plan.subtext}
                  </p>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px 0', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {plan.features.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <div style={{ width: 18, height: 18, borderRadius: '50%', background: `rgba(${plan.glow},0.1)`, border: `1px solid rgba(${plan.glow},0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2, flexShrink: 0 }}>
                        <Check size={10} style={{ color: `rgba(${plan.glow},1)` }} />
                      </div>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8B2C8', lineHeight: 1.4 }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  onClick={() => {
                    onSelectService(plan.serviceId, plan.brief);
                    document.getElementById('project-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    width: '100%',
                    padding: '14px 24px',
                    borderRadius: 10,
                    background: `linear-gradient(135deg, rgba(${plan.glow},0.2) 0%, rgba(${plan.glow},0.08) 100%)`,
                    border: `1px solid rgba(${plan.glow},0.35)`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    color: '#E8EDF5',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    boxShadow: `0 0 30px rgba(${plan.glow},0.3)`,
                    background: `linear-gradient(135deg, rgba(${plan.glow},0.25) 0%, rgba(${plan.glow},0.12) 100%)`,
                  }}
                >
                  {plan.cta}
                </motion.button>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(168,178,200,0.5)', marginTop: 40 }}>
          Prices vary based on complexity and requirements. Contact us for a custom quote.
        </p>
      </div>
    </section>
  );
}
