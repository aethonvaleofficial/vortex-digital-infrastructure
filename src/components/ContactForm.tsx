import { useState } from 'react';
import { Send, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const PROJECT_TYPES = [
  'Website',
  'Branding',
  'Content',
  'Google Profile',
  'Automation',
  'Complete System',
];

const BUDGET_OPTIONS = [
  'Under ₹2,000',
  '₹2,000 – ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000+',
];

const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 1 week',
  'Within 2 weeks',
  'Within a month',
  'No rush',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

const INITIAL: FormState = {
  name: '',
  email: '',
  phone: '',
  businessName: '',
  projectType: '',
  budget: '',
  timeline: '',
  message: '',
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.projectType || !form.message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!isValidEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('https://formspree.io/f/mvzlyenn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          businessName: form.businessName,
          projectType: form.projectType,
          budget: form.budget,
          timeline: form.timeline,
          message: form.message,
          source: 'VORTEX Website',
          website: window.location.href,
          submittedAt: new Date().toISOString(),
          _subject: `New VORTEX Project Lead - ${form.projectType}`,
          _replyto: form.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log('Formspree response status:', response.status);
        console.log('Formspree response body:', data);
        setError('Transmission failed. Please check your connection or try again.');
        setLoading(false);
        return;
      }

      setSubmitted(true);
      setForm(INITIAL);
    } catch {
      setError('Transmission failed. Please check your connection or try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-sky-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-sky-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">TRANSMISSION RECEIVED</h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Your project request has entered the VORTEX command queue. I'll review it and contact you soon.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-8 btn-outline"
          >
            Submit Another Request
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-200 bg-sky-50 text-sky-600 text-xs font-semibold tracking-widest uppercase mb-6">
            Get Started
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
            Launch your project{' '}
            <span className="text-gradient-dark">with VORTEX.</span>
          </h2>
          <p className="text-slate-500 text-lg">
            Tell us what you want to build. We will turn it into a clear digital plan.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="reveal bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 p-8 sm:p-10 space-y-7"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name *</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Rahul Sharma"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 placeholder-slate-400 text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email *</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="hello@business.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 placeholder-slate-400 text-sm transition-all"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Phone / WhatsApp</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 placeholder-slate-400 text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Business Name</label>
              <input
                type="text"
                name="businessName"
                value={form.businessName}
                onChange={handleChange}
                placeholder="My Business"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 placeholder-slate-400 text-sm transition-all"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Service Needed *</label>
              <select
                name="projectType"
                required
                value={form.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 text-sm transition-all bg-white appearance-none"
              >
                <option value="" disabled>Select a service</option>
                {PROJECT_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Budget Range</label>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 text-sm transition-all bg-white appearance-none"
              >
                <option value="" disabled>Select budget</option>
                {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Timeline</label>
            <select
              name="timeline"
              value={form.timeline}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 text-sm transition-all bg-white appearance-none"
            >
              <option value="" disabled>Select timeline</option>
              {TIMELINE_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Project Details *</label>
            <textarea
              name="message"
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your business, what you want to achieve, and any specific ideas you have..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 outline-none text-slate-900 placeholder-slate-400 text-sm transition-all resize-none"
            />
          </div>

          {error && (
            <div className="flex items-start gap-3 text-red-600 text-sm bg-red-50 px-4 py-3 rounded-xl border border-red-200">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                [ TRANSMITTING... ]
              </>
            ) : (
              <>
                [ LAUNCH YOUR PROJECT ]
                <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
