import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import NebulaLayer from './NebulaLayer';

const EASE = [0.16, 1, 0.3, 1] as const;

const SERVICE_OPTIONS = [
  { value: 'vortex-starter', label: 'VORTEX Starter' },
  { value: 'vortex-web', label: 'VORTEX Web' },
  { value: 'vortex-brand', label: 'VORTEX Brand' },
  { value: 'vortex-content', label: 'VORTEX Content' },
  { value: 'vortex-local', label: 'VORTEX Local' },
  { value: 'vortex-automate', label: 'VORTEX Automate' },
  { value: 'vortex-command', label: 'VORTEX Command' },
  { value: 'custom', label: 'Custom Project' },
];

const BUDGET_OPTIONS = [
  { value: 'under-5k', label: 'Under ₹5,000' },
  { value: '5k-10k', label: '₹5,000 – ₹10,000' },
  { value: '10k-20k', label: '₹10,000 – ₹20,000' },
  { value: '20k-plus', label: '₹20,000+' },
];

const TIMELINE_OPTIONS = [
  { value: 'asap', label: 'ASAP — Launch Immediately' },
  { value: '1-month', label: '1 Month Window' },
  { value: '2-3-months', label: '2–3 Months' },
  { value: 'flexible', label: 'Flexible Timeline' },
];

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
}

const INITIAL: FormState = {
  name: '', businessName: '', email: '', phone: '',
  service: '', budget: '', timeline: '', details: '',
};

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  padding: '12px 16px',
  fontFamily: "'Inter', sans-serif",
  fontSize: 14,
  color: '#E8EDF5',
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
};

const labelStyle = {
  display: 'block',
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 10,
  letterSpacing: '0.12em',
  color: '#A8B2C8',
  marginBottom: 8,
  textTransform: 'uppercase' as const,
};

interface Props {
  preSelectedService?: string;
  preFilledBrief?: string;
}

export default function TransmissionConsole({ preSelectedService, preFilledBrief }: Props) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL,
    service: preSelectedService || '',
    details: preFilledBrief || '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Update form when props change
  useEffect(() => {
    if (preSelectedService) {
      setForm(prev => ({ ...prev, service: preSelectedService }));
    }
    if (preFilledBrief) {
      setForm(prev => ({ ...prev, details: preFilledBrief }));
    }
  }, [preSelectedService, preFilledBrief]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = 'rgba(0,229,255,0.5)';
    e.currentTarget.style.boxShadow = '0 0 20px rgba(0,229,255,0.08)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
    e.currentTarget.style.boxShadow = 'none';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.service || !form.details.trim()) {
      setError('Please complete all required fields before transmitting.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Invalid email address. Please check your email.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('https://formspree.io/f/mvzlyenn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          businessName: form.businessName,
          email: form.email,
          phone: form.phone,
          service: form.service,
          budget: form.budget,
          timeline: form.timeline,
          details: form.details,
          message: form.details,
          source: 'VORTEX OS',
          website: window.location.href,
          submittedAt: new Date().toISOString(),
          _subject: `New VORTEX Build Request - ${form.service}`,
          _replyto: form.email,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Submission failed');
      setSubmitted(true);
    } catch {
      setError('TRANSMISSION FAILED - Check your connection and retry.');
    } finally {
      setLoading(false);
    }
  };

  const commonInputProps = {
    style: inputStyle,
    onFocus: handleFocus,
    onBlur: handleBlur,
  };

  return (
    <section
      id="project-form"
      style={{ position: 'relative', background: '#050509', padding: '128px 0', overflow: 'hidden' }}
    >
      <NebulaLayer variant="hero" />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#00E5FF', letterSpacing: '0.12em', marginBottom: 16 }}>
            {'> CONTACT'}
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#E8EDF5', lineHeight: 1.1, marginBottom: 16 }}>
            Launch Your Project
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: '#A8B2C8', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            Tell us about your business and what you need. We'll respond within 24 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 20, padding: '40px 36px',
            backdropFilter: 'blur(20px)', position: 'relative', overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute', top: -60, right: -60, width: 240, height: 240, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)', pointerEvents: 'none',
            }}
          />

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'rgba(0,229,255,0.08)',
                  border: '1px solid rgba(0,229,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 24px', boxShadow: '0 0 30px rgba(0,229,255,0.15)',
                }}>
                  <CheckCircle size={28} color="#00E5FF" />
                </div>
             <h3
  style={{
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 22,
    fontWeight: 700,
    color: '#E8EDF5',
    margin: '24px 0 14px',
    textAlign: 'center',
  }}
>
  REQUEST RECEIVED
</h3>

<p
  style={{
    fontFamily: "'Inter', sans-serif",
    fontSize: 15,
    color: '#A8B2C8',
    lineHeight: 1.7,
    maxWidth: 420,
    margin: '0 auto',
    textAlign: 'center',
  }}
>
  We've received your request and will get back to you
  <br />
  within 24 hours.
</p>

<div
  style={{
    display: 'flex',
    justifyContent: 'center',
    marginTop: 32,
  }}
>
  <button
    type="button"
    onClick={() => {
      setSubmitted(false);
      setForm({ ...INITIAL });
    }}
    style={{
      borderRadius: 12,
      border: '1px solid rgba(34, 211, 238, 0.45)',
      background: 'rgba(34, 211, 238, 0.06)',
      padding: '14px 26px',
      fontFamily: "'Inter', sans-serif",
      fontSize: 13,
      fontWeight: 800,
      letterSpacing: '0.14em',
      color: '#CFFAFE',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    }}
  >
    SEND ANOTHER REQUEST
  </button>
</div>
              </motion.div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="form-grid">
                <div>
                  <label htmlFor="name" style={labelStyle}>Your Name *</label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" aria-required="true" {...commonInputProps} />
                </div>
                <div>
                  <label htmlFor="businessName" style={labelStyle}>Business Name</label>
                  <input id="businessName" name="businessName" type="text" value={form.businessName} onChange={handleChange} placeholder="Your business name" {...commonInputProps} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="form-grid">
                <div>
                  <label htmlFor="email" style={labelStyle}>Email Address *</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="hello@company.com" aria-required="true" {...commonInputProps} />
                </div>
                <div>
                  <label htmlFor="phone" style={labelStyle}>WhatsApp Number</label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" {...commonInputProps} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="form-grid">
                <div>
                  <label htmlFor="service" style={labelStyle}>Service / Project Type *</label>
                  <select id="service" name="service" required value={form.service} onChange={handleChange} aria-required="true" style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }} onFocus={handleFocus} onBlur={handleBlur}>
                    <option value="" disabled style={{ background: '#0d0d1a' }}>Select service</option>
                    {SERVICE_OPTIONS.map((o) => <option key={o.value} value={o.value} style={{ background: '#0d0d1a' }}>{o.label}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" style={labelStyle}>Estimated Budget</label>
                  <select id="budget" name="budget" value={form.budget} onChange={handleChange} style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }} onFocus={handleFocus} onBlur={handleBlur}>
                    <option value="" disabled style={{ background: '#0d0d1a' }}>Select budget</option>
                    {BUDGET_OPTIONS.map((o) => <option key={o.value} value={o.value} style={{ background: '#0d0d1a' }}>{o.label}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="timeline" style={labelStyle}>Launch Timeline</label>
                <select id="timeline" name="timeline" value={form.timeline} onChange={handleChange} style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }} onFocus={handleFocus} onBlur={handleBlur}>
                  <option value="" disabled style={{ background: '#0d0d1a' }}>Select timeline</option>
                  {TIMELINE_OPTIONS.map((o) => <option key={o.value} value={o.value} style={{ background: '#0d0d1a' }}>{o.label}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="details" style={labelStyle}>Project Details *</label>
                <textarea id="details" name="details" required value={form.details} onChange={handleChange} placeholder="Tell us about your business, what you need, and any specific requirements..." rows={5} aria-required="true" style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }} onFocus={handleFocus} onBlur={handleBlur} />
              </div>

              {error && (
                <div role="alert" aria-live="assertive" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '12px 16px' }}>
                  <AlertCircle size={16} color="#EF4444" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'rgba(239,68,68,0.9)', letterSpacing: '0.04em' }}>{error}</span>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  background: loading ? 'rgba(0,229,255,0.04)' : 'linear-gradient(135deg, rgba(0,229,255,0.15) 0%, rgba(139,92,246,0.15) 100%)',
                  border: '1px solid rgba(0,229,255,0.35)', borderRadius: 10, padding: '18px 24px',
                  fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 600, letterSpacing: '0.1em',
                  color: loading ? 'rgba(168,178,200,0.6)' : '#E8EDF5',
                  cursor: loading ? 'wait' : 'pointer', transition: 'all 0.3s ease', textTransform: 'uppercase',
                }}
                whileHover={!loading ? { boxShadow: '0 0 40px rgba(0,229,255,0.25)', y: -2 } : {}}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                    SENDING...
                  </>
                ) : (
                  <>
                    LAUNCH YOUR PROJECT
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
