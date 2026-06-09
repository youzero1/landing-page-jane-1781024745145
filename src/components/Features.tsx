import { Zap, BrainCircuit, BarChart3, GitMerge, Shield, Rocket } from 'lucide-react';
import clsx from 'clsx';

type FeatureItem = {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
  span?: boolean;
};

const features: FeatureItem[] = [
  {
    icon: BrainCircuit,
    title: 'AI-Powered Code Review',
    description: 'Our intelligent AI analyzes every pull request, catches bugs before they ship, and suggests improvements — automatically.',
    gradient: 'from-brand-500 to-teal-400',
    span: true,
  },
  {
    icon: Zap,
    title: 'Instant Deployments',
    description: 'One-click deployments with zero downtime. Roll back in seconds if something goes wrong.',
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Beautiful dashboards showing performance, usage, and revenue — all in one place.',
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    icon: GitMerge,
    title: 'Smart Integrations',
    description: 'Connect with GitHub, Jira, Slack, and 200+ tools in minutes with our native integrations.',
    gradient: 'from-accent-400 to-rose-500',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified. End-to-end encryption, SSO, and fine-grained access control keep your data safe.',
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Rocket,
    title: 'Blazing Performance',
    description: 'Edge-optimized infrastructure with 99.9% uptime. Your apps run fast, everywhere.',
    gradient: 'from-brand-400 to-accent-500',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative bg-slate-50">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-500 uppercase tracking-widest">Features</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-4">
            Everything your team needs
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            From code review to deployment, Lumina handles the entire lifecycle so you can focus on building.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={clsx(
                  'group relative bg-white border border-slate-200 rounded-2xl p-6 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-100 transition-all duration-300 cursor-default',
                  i === 0 && 'lg:col-span-1'
                )}
              >
                {/* Icon */}
                <div className={clsx('w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-5', feature.gradient)}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>

                {/* Hover glow */}
                <div className={clsx(
                  'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none',
                  `bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.03]`
                )} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
