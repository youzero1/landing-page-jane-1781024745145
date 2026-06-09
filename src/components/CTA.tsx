import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative gradient-border rounded-3xl overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 via-transparent to-accent-600/20" />
          <div className="absolute inset-0 bg-[#0d0d18]/80" />

          <div className="relative z-10 text-center py-20 px-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-slate-400 mb-8">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>No credit card required</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              Ready to ship{' '}
              <span className="gradient-text">10x faster?</span>
            </h2>

            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              Join 50,000+ developers and teams already using Lumina to build better software, faster.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#pricing"
                className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-semibold hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-brand-500/30"
              >
                Start for Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#"
                className="px-8 py-4 rounded-xl border border-white/15 text-slate-300 font-semibold hover:bg-white/5 transition-all"
              >
                Talk to Sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
