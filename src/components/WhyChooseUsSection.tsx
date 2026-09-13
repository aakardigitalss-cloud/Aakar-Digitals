import React from 'react';
import {
  Code2,
  ShieldCheck,
  GitPullRequest,
  Smartphone,
  Target,
  MessageSquare,
  HeartHandshake,
  Sparkles,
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
      case 'GitPullRequest':
        return GitPullRequest;
      case 'Smartphone':
        return Smartphone;
      case 'Target':
        return Target;
      case 'MessageSquare':
        return MessageSquare;
      case 'HeartHandshake':
        return HeartHandshake;
      default:
        return Sparkles;
    }
  };

  return (
    <section id="why-us" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Aakar Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight mb-4">
            Why Choose <span className="text-[#FF5A1F]">Aakar Digital?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
            We don’t treat websites like disposable templates or assembly-line commodities. Here is
            what defines our standard of delivery for every client.
          </p>
        </div>

        {/* 7 Interactive Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_DATA.map((item, idx) => {
            const IconComponent = getIcon(item.icon);
            const isFeatured = idx === 0 || idx === 1;

            return (
              <div
                key={item.title}
                id={`why-card-${idx}`}
                className={`rounded-3xl p-7 transition-all duration-300 flex flex-col justify-between border ${
                  isFeatured
                    ? 'bg-white border-orange-200 shadow-sm hover:shadow-md'
                    : 'bg-white/80 hover:bg-white border-zinc-200/90 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 font-mono">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-zinc-900 mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#6B6B6B] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-500">
                  <span>Pillar {idx + 1} of 7</span>
                  <span className="text-[#FF5A1F] font-bold">Standard</span>
                </div>
              </div>
            );
          })}

          {/* 8th Action Card to complete balanced bento grid */}
          <div className="rounded-3xl p-7 bg-gradient-to-br from-zinc-900 to-zinc-950 text-white flex flex-col justify-between border border-zinc-800 shadow-md">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Ready to Build With Purpose?</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Let's discuss how our approach can give your business a dependable, custom-designed
                web presence.
              </p>
            </div>

            <div className="pt-6">
              <button
                onClick={onOpenQuoteModal}
                className="w-full py-3 px-4 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a12] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <span>Start Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
