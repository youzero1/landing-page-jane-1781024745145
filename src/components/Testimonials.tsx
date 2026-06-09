import { Star } from 'lucide-react';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Skyline Labs',
    avatar: 'SC',
    quote:
      'Lumina transformed how we ship. Our deploy frequency went from weekly to multiple times per day, and our bug rate dropped by 60%. It\'s the backbone of our engineering workflow.',
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'VP Engineering',
    company: 'TechFlow',
    avatar: 'MR',
    quote:
      'I was skeptical about another dev tool, but Lumina blew me away. The AI code review caught 3 production-level bugs in our first week. The ROI was immediate.',
    rating: 5,
  },
  {
    name: 'Aisha Johnson',
    role: 'Lead Developer',
    company: 'Momentum',
    avatar: 'AJ',
    quote:
      'The integrations work out of the box. We connected GitHub, Jira, and Datadog in under an hour. Our team\'s productivity metrics have never looked better.',
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Founder',
    company: 'Waveform',
    avatar: 'DP',
    quote:
      'As a solo founder, Lumina is like having a whole DevOps team. The automated pipelines and smart alerts let me ship fast without breaking things.',
    rating: 5,
  },
  {
    name: 'Emma Torres',
    role: 'Platform Engineer',
    company: 'Prism',
    avatar: 'ET',
    quote:
      'The analytics dashboard alone is worth it. Crystal-clear visibility into our entire deployment lifecycle. My stakeholders love the reporting.',
    rating: 5,
  },
  {
    name: 'James Liu',
    role: 'DevOps Lead',
    company: 'NovaBuild',
    avatar: 'JL',
    quote:
      'Enterprise security without enterprise complexity. SOC 2 compliance was a blocker for us, and Lumina solved it out of the box. Game changer.',
    rating: 5,
  },
];

const avatarColors = [
  'from-brand-500 to-violet-600',
  'from-accent-500 to-rose-600',
  'from-emerald-500 to-teal-600',
  'from-yellow-400 to-orange-500',
  'from-blue-500 to-cyan-500',
  'from-brand-400 to-accent-500',
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-500/5 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-400 uppercase tracking-widest">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-3 mb-4">
            Loved by engineering teams
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Join thousands of teams who ship better software, faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex flex-col gap-4 hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i]} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
