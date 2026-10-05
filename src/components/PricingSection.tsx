import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '../data/content';

interface PricingSectionProps {
  onSelectTier: (tierName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectTier }) => {
  const [filter, setFilter] = useState<'all' | 'essential' | 'growth'>('all');

  const filteredTiers = PRICING_TIERS.filter((tier) => {
    if (filter === 'essential') return tier.id === 'starter' || tier.id === 'business';
    if (filter === 'growth') return tier.id === 'custom' || tier.id === 'growth';
    return true;
  });

  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              CLEAR & PREDICTABLE INVESTMENT
            </span>
          </div>

          <h2 id="pricing-title" className="display section-head__title">
            SIMPLE PRICING. <br />
            <span className="accent">REAL VALUE.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Affordable introductory pricing with everything you need to get started. No hidden
            charges. Transparent deliverables from day one.
          </p>

          {/* Interactive Filter Tabs matching LeadBricks style */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-[#4a2372]/15 shadow-2xs">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  filter === 'all'
                    ? 'bg-[#4a2372] text-white shadow-xs'
                    : 'text-[#463f52] hover:text-[#17111f]'
                }`}
              >
                All Packages
              </button>
              <button
                onClick={() => setFilter('essential')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  filter === 'essential'
                    ? 'bg-[#4a2372] text-white shadow-xs'
                    : 'text-[#463f52] hover:text-[#17111f]'
                }`}
              >
                Websites
              </button>
              <button
                onClick={() => setFilter('growth')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  filter === 'growth'
                    ? 'bg-[#4a2372] text-white shadow-xs'
                    : 'text-[#463f52] hover:text-[#17111f]'
                }`}
              >
                Custom & Apps
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredTiers.map((tier) => {
            const isFeatured = tier.isPopular || tier.id === 'business';
            const isCustom = tier.id === 'custom';

            return (
              <div
                key={tier.id}
                id={`pricing-card-${tier.id}`}
                className={`card ${isFeatured ? 'card--dark shadow-lift ring-2 ring-[#fdb52b]' : ''} ${
                  isCustom ? 'card--tint-purple' : ''
                } p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1.5`}
              >
                {/* Popular Pill Badge */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#fdb52b] text-[#17111f] text-xs font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  {/* Category Tag */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        isFeatured
                          ? 'bg-white/10 text-[#fdb52b]'
                          : 'bg-[#4a2372]/10 text-[#4a2372]'
                      }`}
                    >
                      {tier.tagline}
                    </span>
                    <span
                      className={`text-xs font-medium ${isFeatured ? 'text-white/60' : 'text-[#776f85]'}`}
                    >
                      {tier.deliveryEstimate}
                    </span>
                  </div>

                  {/* Tier Title */}
                  <h3
                    className={`text-2xl font-black uppercase tracking-tight mb-2 ${
                      isFeatured ? 'text-white' : 'text-[#17111f]'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  {/* Target Audience Description */}
                  <p
                    className={`text-xs mb-6 font-normal min-h-[34px] leading-relaxed ${
                      isFeatured ? 'text-white/80' : 'text-[#776f85]'
                    }`}
                  >
                    {tier.idealFor || tier.description}
                  </p>

                  {/* Price Banner */}
                  <div
                    className={`p-4 rounded-2xl mb-6 ${
                      isFeatured ? 'bg-white/10' : 'bg-white/90 border border-[#4a2372]/15 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-3xl sm:text-4xl font-black font-mono tracking-tight ${
                          isFeatured ? 'text-white' : 'text-[#17111f]'
                        }`}
                      >
                        {tier.priceDisplay}
                      </span>
                      {tier.period && (
                        <span
                          className={`text-xs font-semibold ${
                            isFeatured ? 'text-white/70' : 'text-[#776f85]'
                          }`}
                        >
                          / {tier.period}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features Checklist */}
                  <div className="space-y-3 mb-8">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${
                        isFeatured ? 'text-white/90' : 'text-[#17111f]'
                      }`}
                    >
                      Included In This Plan:
                    </span>
                    <ul className="space-y-2.5">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              isFeatured
                                ? 'bg-[#fdb52b] text-[#17111f]'
                                : 'bg-[#4a2372]/10 text-[#4a2372]'
                            }`}
                          >
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span
                            className={`leading-tight ${isFeatured ? 'text-white/90' : 'text-[#463f52]'}`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="pt-4 border-t border-current/10">
                  <button
                    onClick={() => onSelectTier(tier.name)}
                    className={`w-full py-3 px-6 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isFeatured
                        ? 'bg-[#fdb52b] text-[#17111f] hover:bg-[#ffc652] shadow-md'
                        : 'bg-[#4a2372] text-white hover:bg-[#5b2c8d] shadow-sm'
                    }`}
                  >
                    <span>Choose {tier.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
