import { Link2, Cog, TrendingUp } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Link2,
    title: 'Connect Your Stack',
    description:
      'Link your repositories, project management tools, and cloud infrastructure in under 5 minutes using our guided setup wizard.',
    color: 'text-brand-500',
    bgColor: 'bg-brand-500/10',
    borderColor: 'border-brand-500/20',
  },
  {
    step: '02',
    icon: Cog,
    title: 'Configure & Automate',
    description:
      'Set up AI-powered rules, deployment pipelines, and smart alerts tailored to your workflow. No YAML hell required.',
    color: 'text-accent-500',
    bgColor: 'bg-accent-500/10',
    borderColor: 'border-accent-500/20',
  },
  {
    step: '03',
    icon: TrendingUp,
    title: 'Ship & Scale',
    description:
      'Watch your team velocity soar. Deploy with confidence, monitor in real-time, and scale without limits.',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-500 uppercase tracking-widest">How It Works</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-4">
            Up and running in minutes
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            No complex setup. No DevOps degree required. Just connect, configure, and ship.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-brand-500/30 via-accent-500/30 to-emerald-500/30" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.step} className="relative flex flex-col items-center text-center">
                  {/* Step number circle */}
                  <div className={`relative z-10 w-14 h-14 rounded-2xl ${step.bgColor} border ${step.borderColor} flex items-center justify-center mb-6`}>
                    <Icon className={`w-7 h-7 ${step.color}`} />
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white border border-slate-200 shadow-sm text-[10px] font-bold text-slate-500 flex items-center justify-center">
                      {step.step.replace('0', '')}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
