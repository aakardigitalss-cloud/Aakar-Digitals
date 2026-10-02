import React, { useState } from 'react';
import {
  HardHat,
  Building2,
  Stethoscope,
  Hotel,
  UtensilsCrossed,
  ShoppingBag,
  Briefcase,
  Zap,
  Factory,
  GraduationCap,
  UserCheck,
  Palette,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { EXPERTISE_ITEMS, INDUSTRIES_ITEMS } from '../data/content';

interface ExpertiseSectionProps {
  onSelectIndustry?: (industry: string) => void;
}

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({ onSelectIndustry }) => {
  const [activeTab, setActiveTab] = useState<'industries' | 'expertise'>('industries');

  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'HardHat':
        return HardHat;
      case 'Building2':
        return Building2;
      case 'Stethoscope':
        return Stethoscope;
      case 'Hotel':
        return Hotel;
      case 'UtensilsCrossed':
        return UtensilsCrossed;
      case 'ShoppingBag':
        return ShoppingBag;
      case 'Briefcase':
        return Briefcase;
      case 'Zap':
        return Zap;
      case 'Factory':
        return Factory;
      case 'GraduationCap':
        return GraduationCap;
      case 'UserCheck':
        return UserCheck;
      case 'Palette':
        return Palette;
      default:
        return Building2;
    }
  };

  return (
    <section id="expertise" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Scope & Domains</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12]">
              Industries We Serve &{' '}
              <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
                Our
              </span>
              <span className="text-[#FF5A1F] font-heading font-extrabold">Expertise.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
              We work with businesses across a wide range of industries, adapting our technical and
              design approach to each one's specific operational needs.
            </p>
          </div>

          {/* Interactive Toggle */}
          <div className="inline-flex items-center p-1 bg-zinc-200/80 rounded-2xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('industries')}
              className={`px-5 py-2 rounded-xl transition-all ${
                activeTab === 'industries'
                  ? 'bg-white text-zinc-900 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              12 Industries We Serve
            </button>
            <button
              onClick={() => setActiveTab('expertise')}
              className={`px-5 py-2 rounded-xl transition-all ${
                activeTab === 'expertise'
                  ? 'bg-white text-zinc-900 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              12 Technical Expertise Areas
            </button>
          </div>
        </div>

        {/* View 1: Industries We Serve (12 items) */}
        {activeTab === 'industries' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 animate-in fade-in duration-200">
            {INDUSTRIES_ITEMS.map((ind) => {
              const Icon = getIndustryIcon(ind.icon);
              return (
                <div
                  key={ind.name}
                  onClick={() => onSelectIndustry?.(ind.name)}
                  className="bg-white rounded-2xl p-5 border border-zinc-200/90 hover:border-orange-300 shadow-2xs hover:shadow-md transition-all group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-white transition-colors flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-zinc-900 group-hover:text-[#FF5A1F] transition-colors mb-1.5">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      {ind.note}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px] font-semibold text-zinc-400 group-hover:text-[#FF5A1F]">
                    <span>Custom Solution</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* View 2: Our Technical Expertise (12 items) */}
        {activeTab === 'expertise' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in duration-200">
            {EXPERTISE_ITEMS.map((exp, idx) => (
              <div
                key={exp}
                className="bg-white rounded-2xl p-5 border border-zinc-200/90 shadow-2xs hover:border-orange-300 transition-all flex items-center gap-3.5"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold">
                  {(idx + 1).toString().padStart(2, '0')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">{exp}</h4>
                  <span className="text-[11px] text-zinc-500">Core Capability</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
