import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Palette, Sparkles, Mail, MapPin, Command, X, Check, ArrowRight } from 'lucide-react';
import NebulaLayer from './NebulaLayer';
import TiltCard from './TiltCard';

const EASE = [0.16, 1, 0.3, 1] as const;

const SERVICES = [
  {
    id: 'vortex-web',
    icon: Globe,
    name: 'Website',
    tagline: 'Premium business website',
    points: ['Custom one-page or multi-section', 'Mobile-first responsive design', 'Contact form + WhatsApp', 'SEO-optimized structure'],
    glow: '0,229,255',
  },
  {
    id: 'vortex-brand',
    icon: Palette,
    name: 'Branding',
    tagline: 'Visual identity system',
    points: ['Logo & color direction', 'Typography system', 'Social media kit', 'Brand guidelines'],
    glow: '139,92,246',
  },
  {
    id: 'vortex-content',
    icon: Sparkles,
    name: 'AI Content',
    tagline: 'Smart content creation',
    points: ['Instagram bio + posts', 'Caption templates', 'Service descriptions', 'Content calendar'],
    glow: '0,229,255',
  },
  {
    id: 'vortex-automate',
    icon: Mail,
    name: 'Lead & Automation',
    tagline: 'Capture every inquiry',
    points: ['Contact form setup', 'Google Sheet capture', 'Email notifications', 'WhatsApp flow'],
    glow: '139,92,246',
  },
  {
    id: 'vortex-local',
    icon: MapPin,
    name: 'Google Profile',
    tagline: 'Local visibility boost',
    points: ['Business description', 'Services & timings', 'Photos guidance', 'Review templates'],
    glow: '0,229,255',
  },
  {
    id: 'vortex-command',
    icon: Command,
    name: 'VORTEX Command',
    tagline: 'Complete digital system',
    points: ['All 5 services bundled', 'Premium launch setup', 'Priority support', 'Complete system'],
    glow: '139,92,246',
    highlight: true,
  },
];

const WORKSPACE_DATA: Record<string, {
  serviceName: string;
  subtitle: string;
  headline: string;
  description: string;
  price: string;
  delivery: string;
  bestFor: string;
  includes: string[];
  primaryCTA: string;
  brief: string;
  glow: string;
}> = {
  'vortex-web': {
    serviceName: 'VORTEX Web',
    subtitle: 'Premium business website',
    headline: 'A website that works for your business 24/7',
    description: 'A clean, mobile-first website that shows what you do, who you serve, and how customers can reach you, optimized for trust and action.',
    price: '₹4,999 – ₹9,999',
    delivery: '5–10 business days',
    bestFor: 'Cafés, salons, gyms, clinics, coaching institutes, hotels',
    includes: [
      'Custom one-page or multi-section website',
      'Hero section with your pitch',
      'Services or menu section',
      'Gallery or portfolio section',
      'Contact form with WhatsApp button',
      'Google Maps integration',
      'Basic SEO structure',
    ],
    primaryCTA: 'BUILD MY WEBSITE',
    brief: "I'm interested in VORTEX Web for a premium business website. Budget range: ₹4,999 – ₹9,999.",
    glow: '0,229,255',
  },
  'vortex-brand': {
    serviceName: 'VORTEX Brand',
    subtitle: 'Visual identity system',
    headline: 'A visual identity that makes your business look ready',
    description: 'A clean brand direction system that helps your business look consistent, premium, and trustworthy online.',
    price: '₹1,499 – ₹4,999',
    delivery: '3–7 business days',
    bestFor: 'New businesses, local brands, creators, coaching centers, cafés, service providers',
    includes: [
      'Logo/text mark polish or direction',
      'Color palette',
      'Font pairing',
      'Instagram highlight structure',
      'Basic social media visual direction',
      'Brand tone guidance',
    ],
    primaryCTA: 'BUILD MY BRAND',
    brief: "I'm interested in VORTEX Brand for visual identity and brand direction. Budget range: ₹1,499 – ₹4,999.",
    glow: '139,92,246',
  },
  'vortex-content': {
    serviceName: 'VORTEX Content',
    subtitle: 'AI-powered content plan',
    headline: 'AI-assisted content that sounds like your brand',
    description: 'Content ideas, captions, scripts, and service copy designed to make your online presence active and clear.',
    price: '₹999 – ₹2,999',
    delivery: '2–5 business days',
    bestFor: 'Businesses that need regular content but do not know what to post',
    includes: [
      'Instagram bio improvement',
      '5–15 post ideas',
      'Caption templates',
      'Reel/script ideas',
      'Service descriptions',
      'Basic content direction',
    ],
    primaryCTA: 'PLAN MY CONTENT',
    brief: "I'm interested in VORTEX Content for AI-assisted content planning. Budget range: ₹999 – ₹2,999.",
    glow: '0,229,255',
  },
  'vortex-automate': {
    serviceName: 'VORTEX Automate',
    subtitle: 'Lead capture & follow-up',
    headline: 'Capture leads without losing inquiries',
    description: 'A simple lead capture and follow-up system that saves customer inquiries and forwards them to the right place.',
    price: '₹1,999 – ₹5,999',
    delivery: '3–7 business days',
    bestFor: 'Businesses receiving customer inquiries through Instagram, WhatsApp, or website',
    includes: [
      'Contact form setup',
      'Google Sheet lead capture',
      'Email notification flow',
      'WhatsApp inquiry flow',
      'Basic auto-response copy',
      'Lead tracking structure',
    ],
    primaryCTA: 'AUTOMATE MY LEADS',
    brief: "I'm interested in VORTEX Automate for lead capture and follow-up automation. Budget range: ₹1,999 – ₹5,999.",
    glow: '139,92,246',
  },
  'vortex-local': {
    serviceName: 'VORTEX Local',
    subtitle: 'Google Business Profile',
    headline: 'Show up when local customers search',
    description: 'A complete Google Business Profile improvement system that puts your business in front of nearby customers searching for your services.',
    price: '₹999 – ₹2,499',
    delivery: '2–4 business days',
    bestFor: 'Local businesses with physical or service-area presence',
    includes: [
      'Business description rewrite',
      'Service listing with descriptions',
      'Opening hours & contact setup',
      'Photo upload guidance',
      'Review reply templates',
      'Post strategy for Google',
      'Keyword-optimized business structure',
    ],
    primaryCTA: 'IMPROVE MY LOCAL PRESENCE',
    brief: "I'm interested in VORTEX Local for Google Business Profile improvement. Budget range: ₹999 – ₹2,499.",
    glow: '0,229,255',
  },
  'vortex-command': {
    serviceName: 'VORTEX Command',
    subtitle: 'Complete digital system',
    headline: 'Launch the complete digital system',
    description: 'All core VORTEX services bundled into one premium launch system for businesses that want a complete professional online presence.',
    price: '₹9,999 – ₹19,999',
    delivery: '7–15 business days',
    bestFor: 'Businesses that want the complete professional online setup',
    includes: [
      'Everything in VORTEX Web',
      'Everything in VORTEX Brand',
      'Everything in VORTEX Content',
      'Everything in VORTEX Local',
      'Everything in VORTEX Automate',
      'Launch copy for all platforms',
      'Priority delivery & support',
    ],
    primaryCTA: 'BUILD MY SYSTEM',
    brief: "I'm interested in VORTEX Command for a complete digital launch system. Budget range: ₹9,999 – ₹19,999.",
    glow: '139,92,246',
  },
};

function WorkspaceModal({
  serviceId,
  onClose,
  onSelectService,
}: {
  serviceId: string;
  onClose: () => void;
  onSelectService: (serviceId: string, brief: string) => void;
}) {
  const data = WORKSPACE_DATA[serviceId];
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleCTA = () => {
    onSelectService(serviceId, data.brief);
    onClose();
    setTimeout(() => {
      document.getElementById('project-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Mini preview component based on service
  const renderPreview = () => {
    switch (serviceId) {
      case 'vortex-web':
        return (
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ height: 40, background: 'rgba(0,229,255,0.1)', borderRadius: 6, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#A8B2C8' }}>HERO</div>
            <div style={{ height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 4, marginBottom: 6 }} />
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <div style={{ flex: 1, height: 40, background: 'rgba(255,255,255,0.05)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#A8B2C8' }}>SERVICES</div>
              <div style={{ flex: 1, height: 40, background: 'rgba(255,255,255,0.05)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#A8B2C8' }}>GALLERY</div>
            </div>
            <div style={{ height: 30, background: 'rgba(139,92,246,0.1)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#A8B2C8' }}>CONTACT FORM</div>
          </div>
        );
      case 'vortex-brand':
        return (
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, background: 'rgba(0,229,255,0.2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: '#00E5FF' }}>V</div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center' }}>
                <div style={{ height: 8, width: 80, background: 'rgba(255,255,255,0.2)', borderRadius: 2 }} />
                <div style={{ height: 4, width: 60, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
              <div style={{ width: 24, height: 24, background: '#00E5FF', borderRadius: 4 }} />
              <div style={{ width: 24, height: 24, background: '#8B5CF6', borderRadius: 4 }} />
              <div style={{ width: 24, height: 24, background: '#E8EDF5', borderRadius: 4 }} />
              <div style={{ width: 24, height: 24, background: '#050509', borderRadius: 4, border: '1px solid rgba(255,255,255,0.2)' }} />
            </div>
            <div style={{ fontSize: 10, color: '#A8B2C8' }}>Aa Bb Cc — Inter / Space Grotesk</div>
          </div>
        );
      case 'vortex-content':
        return (
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 8 }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ aspectRatio: 1, background: 'rgba(255,255,255,0.1)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#A8B2C8' }}>Post {i}</div>
              ))}
            </div>
            <div style={{ height: 30, background: 'rgba(0,229,255,0.1)', borderRadius: 4, marginBottom: 6, display: 'flex', alignItems: 'center', padding: '0 8px' }}>
              <span style={{ fontSize: 9, color: '#A8B2C8' }}>Caption: "Discover something amazing..."</span>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} style={{ width: 20, height: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 4 }} />
              ))}
            </div>
          </div>
        );
      case 'vortex-automate':
        return (
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ padding: '8px 12px', background: 'rgba(0,229,255,0.15)', borderRadius: 6, fontSize: 9, color: '#00E5FF', border: '1px solid rgba(0,229,255,0.3)' }}>FORM</div>
              <div style={{ flex: 1, height: 2, background: 'rgba(255,255,255,0.1)', margin: '0 8px' }} />
              <div style={{ padding: '8px 12px', background: 'rgba(139,92,246,0.15)', borderRadius: 6, fontSize: 9, color: '#8B5CF6', border: '1px solid rgba(139,92,246,0.3)' }}>SHEET</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 6, fontSize: 9, color: '#A8B2C8' }}>EMAIL</div>
              <div style={{ flex: 1, height: 2, background: 'rgba(255,255,255,0.1)', margin: '0 8px' }} />
              <div style={{ padding: '8px 12px', background: 'rgba(37,211,102,0.15)', borderRadius: 6, fontSize: 9, color: '#25D366' }}>WHATSAPP</div>
            </div>
          </div>
        );
      case 'vortex-local':
        return (
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 48, height: 48, background: 'rgba(255,255,255,0.1)', borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <div style={{ height: 8, width: '60%', background: 'rgba(255,255,255,0.2)', borderRadius: 2, marginBottom: 6 }} />
                <div style={{ height: 6, width: '80%', background: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 4 }} />
                <div style={{ fontSize: 9, color: '#00E5FF' }}>4.8 ★★★★★</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <div style={{ padding: '4px 8px', background: 'rgba(0,229,255,0.1)', borderRadius: 4, fontSize: 8, color: '#A8B2C8' }}>Open Now</div>
              <div style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: 4, fontSize: 8, color: '#A8B2C8' }}>Services</div>
              <div style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: 4, fontSize: 8, color: '#A8B2C8' }}>Photos</div>
            </div>
          </div>
        );
      case 'vortex-command':
        return (
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ textAlign: 'center', marginBottom: 12, fontSize: 10, color: '#A8B2C8' }}>COMPLETE SYSTEM DASHBOARD</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {['Web', 'Brand', 'Content', 'Local', 'Automate', '+Support'].map((name, i) => (
                <div key={name} style={{ aspectRatio: 1, background: i < 5 ? `rgba(${i % 2 === 0 ? '0,229,255' : '139,92,246'},0.1)` : 'rgba(255,255,255,0.05)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: i < 5 ? (i % 2 === 0 ? '#00E5FF' : '#8B5CF6') : '#A8B2C8', border: `1px solid ${i < 5 ? `rgba(${i % 2 === 0 ? '0,229,255' : '139,92,246'},0.2)` : 'rgba(255,255,255,0.1)'}` }}>{name}</div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (!data) return null;

  return (
    <motion.div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(5,5,9,0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        overflowY: 'auto',
      }}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        style={{
          width: '100%',
          maxWidth: 800,
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid rgba(${data.glow},0.15)`,
          borderRadius: 20,
          backdropFilter: 'blur(20px)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Background glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${data.glow},0.15) 0%, transparent 70%)`,
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close workspace"
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: 40,
            height: 40,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <X size={18} color="#A8B2C8" />
        </button>

        {/* Content */}
        <div style={{ padding: '32px 32px 24px' }}>
          {/* Header */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: `rgba(${data.glow},0.9)`, letterSpacing: '0.1em', marginBottom: 8 }}>
              {data.subtitle}
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, fontWeight: 700, color: '#E8EDF5', margin: 0 }}>
              {data.serviceName}
            </h2>
          </div>

          {/* Main headline */}
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 600, color: '#E8EDF5', marginBottom: 12, lineHeight: 1.3 }}>
            {data.headline}
          </h3>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#A8B2C8', lineHeight: 1.7, marginBottom: 24 }}>
            {data.description}
          </p>

          {/* Two column: Preview + Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, marginBottom: 24 }} className="workspace-columns">
            {/* Preview */}
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(168,178,200,0.5)', letterSpacing: '0.12em', marginBottom: 8 }}>
                PREVIEW
              </div>
              {renderPreview()}
            </div>

            {/* Details */}
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(168,178,200,0.5)', letterSpacing: '0.12em', marginBottom: 8 }}>
                WHAT'S INCLUDED
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {data.includes.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <Check size={14} color={`rgba(${data.glow},1)`} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#E8EDF5', lineHeight: 1.4 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Meta info */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, padding: '20px 0', borderTop: '1px solid rgba(255,255,255,0.06)', marginBottom: 24 }} className="workspace-meta">
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(168,178,200,0.5)', letterSpacing: '0.12em', marginBottom: 4 }}>PRICE</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: '#E8EDF5' }}>{data.price}</div>
            </div>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(168,178,200,0.5)', letterSpacing: '0.12em', marginBottom: 4 }}>DELIVERY</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#E8EDF5' }}>{data.delivery}</div>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(168,178,200,0.5)', letterSpacing: '0.12em', marginBottom: 4 }}>BEST FOR</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#E8EDF5', lineHeight: 1.4 }}>{data.bestFor}</div>
            </div>
          </div>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 12 }}>
            <motion.button
              onClick={handleCTA}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                padding: '16px 24px',
                borderRadius: 10,
                background: `linear-gradient(135deg, rgba(${data.glow},0.2) 0%, rgba(${data.glow},0.08) 100%)`,
                border: `1px solid rgba(${data.glow},0.35)`,
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: '0.06em',
                color: '#E8EDF5',
                cursor: 'pointer',
              }}
              whileHover={{ boxShadow: `0 0 30px rgba(${data.glow},0.3)` }}
            >
              {data.primaryCTA}
              <ArrowRight size={16} />
            </motion.button>
            <button
              onClick={onClose}
              style={{
                padding: '16px 24px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: '#A8B2C8',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>

        <style>{`
          @media (max-width: 700px) {
            .workspace-columns {
              grid-template-columns: 1fr !important;
            }
            .workspace-meta {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
        `}</style>
      </motion.div>
    </motion.div>
  );
}

interface Props {
  onSelectService: (serviceId: string, brief: string) => void;
}

export default function ServiceOverview({ onSelectService }: Props) {
  const [activeService, setActiveService] = useState<string | null>(null);

  const openWorkspace = (serviceId: string) => {
    setActiveService(serviceId);
  };

  const closeWorkspace = () => {
    setActiveService(null);
  };

  return (
    <section id="services-overview" style={{ position: 'relative', background: '#080B14', padding: '128px 0', overflow: 'hidden' }}>
      <NebulaLayer />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }} className="px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#00E5FF', letterSpacing: '0.12em', marginBottom: 16 }}>
            {'> SERVICES · 6 CORE SYSTEMS'}
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#E8EDF5', lineHeight: 1.1, margin: 0 }}>
            What VORTEX Builds
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
              >
                <TiltCard
                  glowColor={`rgba(${service.glow},0.12)`}
                  style={{
                    background: service.highlight ? `rgba(${service.glow},0.08)` : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${service.highlight ? `rgba(${service.glow},0.3)` : 'rgba(255,255,255,0.07)'}`,
                    borderRadius: 16,
                    padding: '28px 24px',
                    cursor: 'pointer',
                    height: '100%',
                  }}
                  onClick={() => openWorkspace(service.id)}
                >
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: `rgba(${service.glow},0.15)`,
                    border: `1px solid rgba(${service.glow},0.25)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16,
                  }}>
                    <Icon size={24} color={`rgba(${service.glow},1)`} />
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: '#E8EDF5', marginBottom: 4 }}>
                    {service.name}
                  </h3>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: `rgba(${service.glow},0.8)`, letterSpacing: '0.08em', marginBottom: 16 }}>
                    {service.tagline}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {service.points.map((point) => (
                      <li key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#A8B2C8' }}>
                        <span style={{ width: 4, height: 4, borderRadius: '50%', background: `rgba(${service.glow},0.6)`, marginTop: 6, flexShrink: 0 }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      openWorkspace(service.id);
                    }}
                    style={{
                      width: '100%',
                      padding: '12px 20px',
                      borderRadius: 8,
                      background: `linear-gradient(135deg, rgba(${service.glow},0.15) 0%, rgba(${service.glow},0.05) 100%)`,
                      border: `1px solid rgba(${service.glow},0.25)`,
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      color: '#E8EDF5',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    whileHover={{ boxShadow: `0 0 20px rgba(${service.glow},0.3)` }}
                  >
                    {service.highlight ? 'OPEN COMMAND WORKSPACE' : 'OPEN WORKSPACE'}
                  </motion.button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Workspace Modal */}
      <AnimatePresence>
        {activeService && (
          <WorkspaceModal
            serviceId={activeService}
            onClose={closeWorkspace}
            onSelectService={onSelectService}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
