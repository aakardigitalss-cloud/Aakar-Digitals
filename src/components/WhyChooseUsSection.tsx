import React from 'react';
import {
  Code2,
  ShieldCheck,
  Compass,
  Smartphone,
  TrendingUp,
  MessageSquare,
  Headphones,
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
        return MessageSquare;
      case 'HeartHandshake':
      case 'Headphones':
        return Headphones;
      default:
        return Code2;
    }
  };

  return (
    <section id="why-us" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (matches reference design) */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
            WHY CHOOSE AAKAR DIGITAL
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-3">
            A{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
              Partner
            </span>{' '}
            for <span className="text-[#FF5A1F] font-heading font-extrabold">Your Growth.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            We're not just a service provider; we're your dedicated digital growth partner.
          </p>
        </div>

        {/* Premium Editorial Grid (Clean, unified dividers rather than floating bubbly cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200/90 rounded-2xl overflow-hidden border border-zinc-200/90 shadow-2xs">
          {WHY_CHOOSE_DATA.map((item, idx) => {
            const IconComponent = getIcon(item.icon);

            return (
              <div
                key={item.title}
                id={`why-pillar-${idx}`}
                className="bg-white p-7 sm:p-8 flex flex-col justify-between hover:bg-[#FFF0E8]/30 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-zinc-300">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#111111] tracking-[-0.015em] mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FF5A1F]">
                    {item.highlight || 'Aakar Principle'}
                  </span>
                  <span className="text-xs text-zinc-400">Pillar 0{idx + 1}</span>
                </div>
              </div>
            );
          })}

          {/* Direct CTA Action Box in Grid */}
          <div className="bg-[#111111] text-white p-7 sm:p-8 flex flex-col justify-between md:col-span-2 lg:col-span-2">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF5A1F] block mb-2">
                WORK DIRECTLY WITH OUR TEAM
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Have a project or idea to discuss?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-lg">
                We offer free discovery consultations to review your business goals, recommended
                architecture, and a transparent project quote.
              </p>
            </div>

            <div className="pt-6 flex items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="px-6 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#e04a12] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <span>Book Free Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
