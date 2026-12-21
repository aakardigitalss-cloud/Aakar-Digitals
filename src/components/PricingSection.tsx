import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { PRICING_TIERS } from '../data/content';
import {
  ToggleSquash,
  TabPillGlide,
  SkeletonHandoff,
  MagneticButton,
} from './ui/MotionPrimitives';

interface PricingSectionProps {
  onSelectTier: (tierName: string) => void;
}

const USD_PRICES: Record<string, string> = {
  starter: '$99',
  business: '$179',
  premium: '$299',
  custom: '$449+',
};

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectTier }) => {
  const [filter, setFilter] = useState<'all' | 'essential' | 'growth'>('all');
  const [isUsd, setIsUsd] = useState(false);
  const [showComparisonTable, setShowComparisonTable] = useState(false);

  const filteredTiers = PRICING_TIERS.filter((tier) => {
    if (filter === 'essential') return tier.id === 'starter' || tier.id === 'business';
    if (filter === 'growth') return tier.id === 'custom' || tier.id === 'growth';
    return true;
  });

  const comparisonFeatures = [
    { feature: 'Custom Responsive Pages', starter: 'Up to 5 Pages', business: 'Up to 12 Pages', custom: 'Unlimited Architecture' },
    { feature: 'Mobile-First Design (375px+)', starter: true, business: true, custom: true },
    { feature: 'Core Web Vitals & Speed Score 90+', starter: true, business: true, custom: true },
    { feature: 'Contact Form & WhatsApp Routing', starter: true, business: true, custom: true },
    { feature: 'CMS / Dynamic Content Management', starter: false, business: true, custom: true },
    { feature: 'Database & User Authentication', starter: false, business: 'Basic Portal', custom: 'Advanced Multi-Role' },
    { feature: 'Payment Gateway Integration', starter: false, business: 'Razorpay / Stripe', custom: 'Custom Checkout Flows' },
    { feature: 'AI-Assisted Workflow & Scaffolding', starter: true, business: true, custom: true },
    { feature: 'Included Post-Launch Care', starter: '14 Days Warranty', business: '30 Days Priority', custom: '60 Days Dedicated SLA' },
  ];

  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--center mb-10 sm:mb-12">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
            <span className="font-bold tracking-wide text-[#4a2372] text-xs">
              Clear & Predictable Investment
            </span>
          </div>

          <h2 id="pricing-title" className="display section-head__title">
            SIMPLE PRICING. <br />
            <span className="accent">REAL VALUE.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-normal">
            Affordable introductory pricing with everything you need to get started. No hidden
            charges. Transparent deliverables from day one.
          </p>

          {/* Filter Tabs (Tab Pill Glide) & Currency Switch (Toggle Squash) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-[#4a2372]/15 shadow-2xs">
              {(
                [
                  { id: 'all', label: 'All Packages' },
                  { id: 'essential', label: 'Websites' },
                  { id: 'growth', label: 'Custom & Apps' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-4 py-1.5 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#463f52] hover:text-[#17111f]'
                    }`}
                  >
                    {active && (
                      <TabPillGlide
                        layoutId="pricing-filter-pill"
                        className="absolute inset-0 rounded-full bg-[#4a2372] shadow-xs"
                      />
                    )}
                    <span
                      className={`relative z-10 transition-colors ${
                        active ? 'text-white' : 'text-[#463f52] hover:text-[#17111f]'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="px-4 py-1.5 rounded-full bg-white/80 border border-[#4a2372]/15 shadow-2xs">
              <ToggleSquash
                checked={isUsd}
                onChange={setIsUsd}
                leftLabel="INR ₹"
                rightLabel="USD $"
                ariaLabel="Switch pricing currency between INR and USD"
              />
            </div>
          </div>
        </div>

        {/* Pricing Cards with Skeleton Shimmer Handoff on Filter/Currency Switch */}
        <SkeletonHandoff triggerKey={`${filter}-${isUsd ? 'usd' : 'inr'}`} className="pt-4 -mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch pt-3">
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
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#fdb52b] text-[#17111f] text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  {/* Category Tag */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-mono font-bold tracking-wider px-3 py-1 rounded-full ${
                        isFeatured
                          ? 'bg-white/10 text-[#fdb52b]'
                          : 'bg-[#4a2372]/10 text-[#4a2372]'
                      }`}
                    >
                      {tier.tagline}
                    </span>
                    <span
                      className={`text-xs font-medium ${isFeatured ? 'text-white/70' : 'text-[#776f85]'}`}
                    >
                      {tier.deliveryEstimate}
                    </span>
                  </div>

                  {/* Tier Title */}
                  <h3
                    className={`text-2xl font-bold tracking-tight mb-2 ${
                      isFeatured ? 'text-white' : 'text-[#17111f]'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  {/* Target Audience Description */}
                  <p
                    className={`text-sm mb-6 leading-relaxed ${
                      isFeatured ? 'text-white/80' : 'text-[#463f52]'
                    }`}
                  >
                    {tier.idealFor || tier.description}
                  </p>

                  {/* Price Banner */}
                  <div
                    className={`p-4 rounded-xl mb-6 ${
                      isFeatured ? 'bg-white/10' : 'bg-white/90 border border-[#4a2372]/15 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-3xl sm:text-4xl font-black font-mono tracking-tight ${
                          isFeatured ? 'text-white' : 'text-[#17111f]'
                        }`}
                      >
                        {isUsd ? USD_PRICES[tier.id] || tier.priceDisplay : tier.priceDisplay}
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

                  {/* Primary 3-4 Key Deliverables (Concise & Scannable) */}
                  <div className="space-y-3 mb-8">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${
                        isFeatured ? 'text-white/90' : 'text-[#17111f]'
                      }`}
                    >
                      Key Deliverables:
                    </span>
                    <ul className="space-y-2.5">
                      {tier.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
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
                            className={`leading-snug ${isFeatured ? 'text-white/90' : 'text-[#463f52]'}`}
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
                  <MagneticButton
                    strength={6}
                    onClick={() => onSelectTier(tier.name)}
                    className={`w-full py-3 px-6 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isFeatured
                        ? 'bg-[#fdb52b] text-[#17111f] hover:bg-[#ffc652] shadow-md'
                        : 'bg-[#4a2372] text-white hover:bg-[#5b2c8d] shadow-sm'
                    }`}
                  >
                    <span className={isFeatured ? 'text-[#17111f]' : 'text-white'}>
                      Choose {tier.name}
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isFeatured ? 'text-[#17111f]' : 'text-white'}`} />
                  </MagneticButton>
                </div>
              </div>
            );
          })}
          </div>
        </SkeletonHandoff>

        {/* Comparison Table Toggle Button (Fix Issue 18) */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setShowComparisonTable(!showComparisonTable)}
            className="btn btn--ghost inline-flex items-center gap-2 text-sm font-bold text-[#4a2372] cursor-pointer"
            aria-expanded={showComparisonTable}
          >
            <span>{showComparisonTable ? 'Hide Detailed Comparison Table' : 'Compare All Features in Table'}</span>
            {showComparisonTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Feature Comparison Table (Fix Issue 18: Clean Side-by-Side Comparison) */}
        {showComparisonTable && (
          <div className="mt-8 card p-6 sm:p-8 overflow-x-auto shadow-soft animate-fade-in">
            <h3 className="text-xl font-bold text-[#17111f] mb-6">
              Complete Features & Capabilities Comparison
            </h3>
            <table className="w-full text-left text-sm border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#4a2372]/15 text-xs uppercase text-[#776f85]">
                  <th className="py-3 px-4 font-bold">Feature / Specification</th>
                  <th className="py-3 px-4 font-bold text-[#4a2372]">Starter</th>
                  <th className="py-3 px-4 font-bold text-[#4a2372]">Business</th>
                  <th className="py-3 px-4 font-bold text-[#4a2372]">Custom App</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4a2372]/10 text-sm text-[#463f52]">
                {comparisonFeatures.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#4a2372]/5 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#17111f]">{row.feature}</td>
                    <td className="py-3.5 px-4">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? (
                          <Check className="w-4 h-4 text-[#25d366] stroke-[3]" />
                        ) : (
                          <span className="text-[#776f85]">—</span>
                        )
                      ) : (
                        <span className="font-medium text-[#17111f]">{row.starter}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 bg-[#4a2372]/5 rounded-md">
                      {typeof row.business === 'boolean' ? (
                        row.business ? (
                          <Check className="w-4 h-4 text-[#25d366] stroke-[3]" />
                        ) : (
                          <span className="text-[#776f85]">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-[#4a2372]">{row.business}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {typeof row.custom === 'boolean' ? (
                        row.custom ? (
                          <Check className="w-4 h-4 text-[#25d366] stroke-[3]" />
                        ) : (
                          <span className="text-[#776f85]">—</span>
                        )
                      ) : (
                        <span className="font-medium text-[#17111f]">{row.custom}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
