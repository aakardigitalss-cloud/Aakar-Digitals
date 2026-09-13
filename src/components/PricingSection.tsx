import React, { useState } from 'react';
import { Check, ArrowRight, HelpCircle, Sparkles, Shield, Clock } from 'lucide-react';
import { PRICING_TIERS } from '../data/content';
import { PricingTier } from '../types';

interface PricingSectionProps {
  onSelectTier: (tierName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectTier }) => {
  const [currencyMode, setCurrencyMode] = useState<'INR' | 'USD'>('INR');

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Pricing Model</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight mb-4">
            Structured Packages for <span className="text-[#FF5A1F]">Every Stage.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
            Every project is unique. We provide clear baseline scopes with placeholder starting
            rates. Request a personalized quote to get an exact itemized estimate tailored to your
            goals.
          </p>

          {/* Currency / Region Preference Switcher */}
          <div className="inline-flex items-center p-1 bg-zinc-200/70 rounded-full mt-6 text-xs font-semibold">
            <button
              onClick={() => setCurrencyMode('INR')}
              className={`px-4 py-1.5 rounded-full transition-all ${
                currencyMode === 'INR'
                  ? 'bg-white text-zinc-900 shadow-xs font-bold'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              India (INR ₹)
            </button>
            <button
              onClick={() => setCurrencyMode('USD')}
              className={`px-4 py-1.5 rounded-full transition-all ${
                currencyMode === 'USD'
                  ? 'bg-white text-zinc-900 shadow-xs font-bold'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              International (USD $)
            </button>
          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PRICING_TIERS.map((tier) => {
            const displayRate =
              currencyMode === 'INR'
                ? tier.priceDisplay
                : tier.id === 'custom'
                ? 'Custom Quote'
                : 'Starting at $XXX';

            return (
              <div
                key={tier.id}
                id={`pricing-card-${tier.id}`}
                className="bg-white rounded-3xl p-7 border border-zinc-200/90 hover:border-orange-300 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold font-mono tracking-widest text-[#FF5A1F] uppercase">
                      {tier.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 font-medium">
                      Fixed Scope
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-zinc-900 mb-4 min-h-[40px]">
                    {tier.tagline}
                  </p>

                  {/* Price Banner */}
                  <div className="py-4 border-y border-zinc-100 mb-5">
                    <div className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                      {displayRate}
                    </div>
                    <span className="text-xs text-[#6B6B6B] block mt-1">
                      {tier.period || 'tailored scope'}
                    </span>
                  </div>

                  {/* Description & Ideal For */}
                  <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                    {tier.description}
                  </p>

                  <div className="mb-5 p-3 rounded-xl bg-[#FAF9F6] border border-zinc-200/60">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-700 mb-1">
                      <Clock className="w-3 h-3 text-[#FF5A1F]" />
                      <span>Timeline: {tier.deliveryEstimate}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 block">
                      Best for: {tier.idealFor}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-2">
                      Included Deliverables:
                    </span>
                    {tier.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700">
                        <div className="w-4 h-4 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-4 border-t border-zinc-100">
                  <button
                    onClick={() => onSelectTier(tier.name)}
                    className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold text-zinc-900 group-hover:text-white bg-zinc-100 group-hover:bg-[#FF5A1F] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                  >
                    <span>Request {tier.name} Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Transparency Disclaimer / Honesty Note */}
        <div className="mt-12 p-6 rounded-2xl bg-[#FFF0E8]/50 border border-orange-200/70 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-10 h-10 rounded-full bg-white text-[#FF5A1F] border border-orange-200 flex items-center justify-center flex-shrink-0 shadow-xs">
            <Shield className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-zinc-900">
              Clear Quotes with No Hidden Additions
            </h4>
            <p className="text-xs text-zinc-600 leading-relaxed">
              We discuss your exact requirements during the Discovery phase. You receive an
              itemized statement of work, milestone breakdown, and confirmed timeline before any
              code is written.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
