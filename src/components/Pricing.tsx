import { Check, Zap } from 'lucide-react';
import clsx from 'clsx';
import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for solo developers and small projects.',
    features: [
      '3 projects',
      '5 deployments/day',
      'Basic analytics',
      'Community support',
      'GitHub integration',
    ],
    highlighted: false,
    cta: 'Start for Free',
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per month',
    description: 'For growing teams that ship fast and need more power.',
    features: [
      'Unlimited projects',
      'Unlimited deployments',
      'AI code review',
      'Advanced analytics',
      'All integrations',
      'Priority support',
      'Custom domains',
    ],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'per month',
    description: 'For large teams with advanced security and compliance needs.',
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'SOC 2 compliance',
      'Dedicated support',
      'SLA guarantee',
      'Custom contracts',
      'On-prem option',
    ],
    highlighted: false,
    cta: 'Contact Sales',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative bg-white">
      <div className="absolute inset-0 hero-glow opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-500 uppercase tracking-widest">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            No hidden fees. No surprises. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={clsx(
                'relative rounded-2xl p-8 flex flex-col transition-all duration-300',
                plan.highlighted
                  ? 'bg-gradient-to-b from-brand-500/10 to-accent-500/5 border border-brand-500/40 scale-105 shadow-2xl shadow-brand-500/10'
                  : 'bg-slate-50 border border-slate-200 hover:bg-white hover:border-slate-300 hover:shadow-lg hover:shadow-slate-100'
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-bold">
                  <Zap className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-1">{plan.name}</h3>
                <p className="text-slate-500 text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-extrabold text-slate-900">{plan.price}</span>
                <span className="text-slate-400 ml-2 text-sm">/{plan.period}</span>
              </div>

              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-slate-600">
                    <div className={clsx(
                      'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0',
                      plan.highlighted ? 'bg-brand-500/15 text-brand-500' : 'bg-slate-200 text-slate-500'
                    )}>
                      <Check className="w-3 h-3" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={clsx(
                  'block text-center py-3 rounded-xl font-semibold text-sm transition-all',
                  plan.highlighted
                    ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white hover:opacity-90 hover:scale-105'
                    : 'border border-slate-300 text-slate-600 hover:bg-slate-100'
                )}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-sm mt-10">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
