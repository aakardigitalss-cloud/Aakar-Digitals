import React from 'react';
import {
  Code2,
  ShieldCheck,
  Compass,
  Smartphone,
  TrendingUp,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';
import { WHY_CHOOSE_DATA } from '../data/content';

interface WhyChooseUsSectionProps {
  onOpenQuoteModal: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({ onOpenQuoteModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return Code2;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Compass':
      case 'GitPullRequest':
        return Compass;
      case 'Smartphone':
        return Smartphone;
      case 'Target':
      case 'TrendingUp':
        return TrendingUp;
      case 'MessageSquare':
      case 'Headphones':
        return MessageSquare;
      default:
        return Code2;
    }
  };

  const cardTints = [
    'card--tint-purple',
    'card--tint-cyan',
    'card--tint-purple',
    'card--tint-yellow',
    'card--tint-pink',
    '',
  ];

  return (
    <section id="why-us" className="section why" aria-labelledby="why-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
            <span className="font-bold tracking-wide text-[#4a2372] text-xs">
              Why Choose Aakar Digital
            </span>
          </div>

          <h2 id="why-title" className="display section-head__title">
            A PARTNER FOR <br />
            <span className="accent">YOUR GROWTH.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-normal">
            We're not just a service provider; we're your dedicated digital growth partner. Here is
            why growing businesses trust Aakar Digital.
          </p>
        </div>

        {/* Bento Why Grid */}
        <div className="bento gap-4 sm:gap-6">
          {WHY_CHOOSE_DATA.map((item, idx) => {
            const Icon = getIcon(item.icon);
            const tint = cardTints[idx % cardTints.length];
            const isDark = tint === 'card--dark';

            return (
              <div
                key={item.title}
                id={`why-card-${idx}`}
                className={`card ${tint} col-span-12 md:col-span-6 lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  idx === 2 ? '' : 'hover:-translate-y-1'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`w-10 h-10 rounded-xl grid place-items-center ${
                        isDark ? 'bg-white/10 text-[#fdb52b]' : 'bg-white shadow-2xs text-[#4a2372]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      className={`text-xs font-mono font-bold ${
                        isDark ? 'text-white/60' : 'text-[#776f85]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-tight mb-3 ${
                      isDark ? 'text-white' : 'text-[#17111f]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? 'text-white/80' : 'text-[#463f52]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between ${
                    isDark ? 'border-white/10 text-[#fdb52b]' : 'border-[#4a2372]/10 text-[#4a2372]'
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {item.highlight || 'Aakar Principle'}
                  </span>
                  <span
                    className={`text-xs font-mono ${isDark ? 'text-white/50' : 'text-[#776f85]'}`}
                  >
                    Pillar 0{idx + 1}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Fast Action Bar */}
        <div className="card mt-8 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#4a2372]/15 shadow-soft">
          <div>
            <h3 className="text-xl font-bold text-[#17111f]">
              Ready for a transparent, dedicated digital partner?
            </h3>
            <p className="text-sm text-[#463f52] mt-1">
              Speak directly with our engineering team to discuss your project scope and timeline.
            </p>
          </div>
          <button onClick={onOpenQuoteModal} className="btn btn--primary flex-shrink-0">
            <span>Schedule Discovery Session</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
