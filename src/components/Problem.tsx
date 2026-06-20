import { Globe, Image, Megaphone, MapPin, MessageSquare, LayoutTemplate } from 'lucide-react';

const PAIN_POINTS = [
  {
    icon: Globe,
    title: 'No professional website',
    desc: 'Customers search online before visiting. Without a proper site, they find your competitors instead.',
  },
  {
    icon: Image,
    title: 'Weak Instagram branding',
    desc: 'Generic posts and inconsistent visuals make your business look smaller than it is.',
  },
  {
    icon: Megaphone,
    title: 'No proper lead system',
    desc: 'Inquiries come in randomly, get missed, and never convert into paying customers.',
  },
  {
    icon: MapPin,
    title: 'Poor Google presence',
    desc: 'An incomplete Google Business Profile means losing local searches every single day.',
  },
  {
    icon: MessageSquare,
    title: 'Manual customer handling',
    desc: 'Answering the same questions repeatedly instead of letting automation do the work.',
  },
  {
    icon: LayoutTemplate,
    title: 'No clear service presentation',
    desc: 'Customers can\'t quickly understand what you offer, your pricing, or how to book.',
  },
];

export default function Problem() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-500 text-xs font-semibold tracking-widest uppercase mb-6">
            The Problem
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            Most businesses look{' '}
            <span className="text-gradient-dark">smaller online</span>{' '}
            than they actually are.
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Your business may be good, but if your online presence looks unfinished, customers hesitate. VORTEX fixes that gap.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PAIN_POINTS.map((point, i) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="reveal bg-white rounded-2xl p-6 border border-slate-100 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 group"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-sky-50 flex items-center justify-center mb-4 transition-colors">
                  <Icon className="w-5 h-5 text-slate-400 group-hover:text-sky-500 transition-colors" />
                </div>
                <h3 className="text-slate-800 font-semibold text-base mb-2">{point.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{point.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
