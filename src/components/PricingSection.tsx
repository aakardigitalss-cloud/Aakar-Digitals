import React from 'react';
import { Check, ArrowRight, ShieldCheck, Sparkles, Clock, Compass, Zap } from 'lucide-react';
import { PRICING_TIERS } from '../data/content';

interface PricingSectionProps {
  onSelectTier: (tierName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectTier }) => {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
            CHOOSE YOUR PLAN
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-3">
            Simple Pricing.{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
              Real
            </span>
            <span className="text-[#FF5A1F] font-heading font-extrabold">Value.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            Affordable introductory pricing with everything you need to get started. No hidden charges.
          </p>
        </div>

        {/* 4 Differentiated Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isBusiness = tier.id === 'business';
            const isCustom = tier.id === 'custom';
            const isPremium = tier.id === 'premium';

            return (
              <div
                key={tier.id}
                id={`pricing-card-${tier.id}`}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  isBusiness
                    ? 'bg-[#111111] text-white shadow-2xl border-2 border-[#FF5A1F] scale-[1.02] z-10'
                    : isCustom
                    ? 'bg-white text-zinc-900 border-2 border-orange-200/80 shadow-md'
                    : isPremium
                    ? 'bg-white text-zinc-900 border border-orange-300/80 shadow-sm'
                    : 'bg-white text-zinc-900 border border-zinc-200/90 shadow-2xs hover:border-zinc-300'
                }`}
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3 min-h-[26px]">
                    <span
                      className={`text-[11px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full ${
                        isBusiness
                          ? 'bg-[#FF5A1F] text-white'
                          : isCustom
                          ? 'bg-[#FFF0E8] text-[#FF5A1F]'
                          : isPremium
                          ? 'bg-zinc-100 text-zinc-800'
                          : 'bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      {tier.tagline}
                    </span>

                    {isBusiness && (
                      <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white text-[#111111]">
                        MOST POPULAR
                      </span>
                    )}

                    {isCustom && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FFF0E8] text-[#FF5A1F]">
                        Built Around You
                      </span>
                    )}
                  </div>

                  {/* Tier Title */}
                  <h3
                    className={`text-2xl font-black tracking-tight ${
                      isBusiness ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  {/* Short positioning explanation */}
                  <p
                    className={`text-xs mt-1 leading-relaxed min-h-[34px] ${
                      isBusiness ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {tier.idealFor}
                  </p>

                  {/* Price Banner */}
                  <div
                    className={`py-4 my-4 border-y ${
                      isBusiness ? 'border-zinc-800' : 'border-zinc-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-3xl sm:text-4xl font-black tracking-tight ${
                          isBusiness ? 'text-white' : 'text-[#111111]'
                        }`}
                      >
                        {tier.priceDisplay}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                      <Clock
                        className={`w-3.5 h-3.5 ${
                          isBusiness ? 'text-[#FF5A1F]' : 'text-zinc-400'
                        }`}
                      />
                      <span
                        className={`font-medium ${
                          isBusiness ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {tier.deliveryEstimate}
                      </span>
                    </div>
                  </div>

                  {/* Features Deliverable List */}
                  <div className="space-y-2.5 mb-6">
                    <span
                      className={`text-[11px] font-mono font-bold tracking-wider uppercase block mb-1 ${
                        isBusiness ? 'text-[#FF5A1F]' : 'text-zinc-400'
                      }`}
                    >
                      Included Deliverables:
                    </span>
                    {tier.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            isBusiness
                              ? 'bg-[#FF5A1F] text-white'
                              : isCustom
                              ? 'bg-[#FFF0E8] text-[#FF5A1F]'
                              : 'bg-zinc-100 text-zinc-700'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span
                          className={`leading-snug ${
                            isBusiness
                              ? 'text-zinc-200'
                              : idx === 0 && feat.includes('PLUS')
                              ? 'font-bold text-zinc-900'
                              : 'text-zinc-700'
                          }`}
                        >
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-3 border-t border-zinc-100/10">
                  <button
                    id={`pricing-select-${tier.id}`}
                    onClick={() => onSelectTier(`${tier.name} Package`)}
                    className={`w-full py-3.5 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isBusiness
                        ? 'bg-[#FF5A1F] hover:bg-[#e04a12] text-white shadow-md hover:shadow-lg'
                        : isCustom
                        ? 'bg-[#111111] hover:bg-zinc-800 text-white'
                        : 'bg-white hover:bg-zinc-50 text-[#111111] border border-zinc-300 hover:border-zinc-400'
                    }`}
                  >
                    <span>{isCustom ? 'Discuss Custom Scope' : `Choose ${tier.name}`}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clear Comparison Clarification between Premium & Custom (Section 9 & 10) */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200/90 shadow-2xs max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <span className="text-[11px] font-mono font-bold tracking-widest text-[#FF5A1F] uppercase block">
                Scope Transparency
              </span>
              <h4 className="text-base sm:text-lg font-bold text-[#111111]">
                Understanding Premium vs. Custom
              </h4>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                <strong>Premium (₹19,999)</strong> covers advanced predefined website features
                (bookings, payments, CMS, high-end motion). <br />
                <strong>Custom (₹29,999+)</strong> is a flexible-scope, bespoke digital product or
                application (portals, dashboards, databases, APIs) engineered entirely around your
                exact business workflows.
              </p>
            </div>

            <button
              onClick={() => onSelectTier('Custom Consultation')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer flex-shrink-0"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#FF5A1F]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
