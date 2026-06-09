import { ArrowRight, PlayCircle, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-slate-50 to-white">
      {/* Background effects */}
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-400/8 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-accent-400/8 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-sm text-brand-600 mb-8 animate-slide-up">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span>Rated #1 by 10,000+ teams worldwide</span>
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tight mb-6 text-slate-900 animate-slide-up"
          style={{ animationDelay: '0.1s' }}
        >
          Build Faster,
          <br />
          <span className="gradient-text">Ship Smarter</span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          Lumina combines AI-powered workflows, seamless integrations, and real-time analytics
          to help your team ship products 10x faster — without the chaos.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="#pricing"
            className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-semibold text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-brand-500/25"
          >
            Start for Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 px-8 py-4 rounded-xl border border-slate-200 text-slate-600 font-semibold text-base hover:bg-slate-100 transition-all"
          >
            <PlayCircle className="w-4 h-4 text-brand-500" />
            See How It Works
          </a>
        </div>

        {/* Hero visual / Dashboard mockup */}
        <div
          className="relative mx-auto max-w-4xl animate-slide-up"
          style={{ animationDelay: '0.4s' }}
        >
          <div className="relative gradient-border rounded-2xl glow animate-float">
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/60">
              {/* Fake browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="ml-4 flex-1 bg-slate-100 rounded-md px-3 py-1 text-xs text-slate-400">app.lumina.io/dashboard</div>
              </div>

              {/* Fake Dashboard */}
              <div className="p-6 grid grid-cols-3 gap-4 bg-slate-50">
                {/* Stat cards */}
                {[
                  { label: 'Deployments', value: '1,284', color: 'from-brand-500 to-brand-600', change: '+12%' },
                  { label: 'Active Users', value: '48.3K', color: 'from-accent-500 to-accent-600', change: '+8%' },
                  { label: 'Revenue', value: '$92.4K', color: 'from-emerald-500 to-teal-600', change: '+23%' },
                ].map((card) => (
                  <div key={card.label} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                    <div className="text-xs text-slate-400 mb-1">{card.label}</div>
                    <div className={`text-2xl font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>{card.value}</div>
                    <div className="text-xs text-emerald-600 mt-1">{card.change} this week</div>
                  </div>
                ))}

                {/* Chart area */}
                <div className="col-span-2 bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                  <div className="text-xs text-slate-400 mb-3">Deployment Activity</div>
                  <div className="flex items-end gap-1 h-16">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-brand-600/60 to-brand-400"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Activity feed */}
                <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                  <div className="text-xs text-slate-400 mb-3">Live Activity</div>
                  <div className="flex flex-col gap-2">
                    {[
                      { text: 'Deploy #482 live', dot: 'bg-emerald-500' },
                      { text: 'AI review passed', dot: 'bg-brand-500' },
                      { text: 'Test suite OK', dot: 'bg-yellow-500' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                        <span className="text-xs text-slate-500">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
