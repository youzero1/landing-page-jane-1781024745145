import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '10x', label: 'Faster Shipping' },
  { value: '50K+', label: 'Active Teams' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '$2B+', label: 'Revenue Processed' },
];

export default function Stats() {
  return (
    <section className="relative py-16 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-4xl font-extrabold gradient-text">{stat.value}</span>
              <span className="text-sm text-slate-500 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
