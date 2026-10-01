import React, { useState } from 'react';
import { Check, ArrowRight, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';

interface PricingSectionProps {
  onSelectTier: (tierName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectTier }) => {
  const [billingMode, setBillingMode] = useState<'onetime' | 'monthly'>('onetime');
  const [showEstimatedFigures, setShowEstimatedFigures] = useState(false);

  const packages = [
    {
      id: 'starter',
      name: 'Starter',
      target: 'Perfect for small businesses and personal brands.',
      placeholderPrice: '₹XX,XXX',
      sampleEstimate: '₹9,999/-',
      monthlyPrice: '₹2,499/mo',
      popular: false,
      features: [
        '5 Pages Website',
        'Mobile Responsive Design',
        'Basic SEO Setup',
        'Contact Form & Lead Capture',
        '1 Month Post-Launch Support',
      ],
    },
    {
      id: 'business',
      name: 'Business',
      target: 'Ideal for growing businesses that need real traction.',
      placeholderPrice: '₹XX,XXX',
      sampleEstimate: '₹14,999/-',
      monthlyPrice: '₹3,999/mo',
      popular: true, // Subtle orange moment
      features: [
        'Up to 10 Custom Pages',
        'Bespoke UI/UX Design',
        'Full SEO Optimization',
        'WhatsApp Direct Integration',
        'Speed & Performance Tuning',
        '3 Months Post-Launch Support',
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      target: 'For established businesses with bigger requirements.',
      placeholderPrice: '₹XX,XXX',
      sampleEstimate: '₹19,999/-',
      monthlyPrice: '₹5,999/mo',
      popular: false,
      features: [
        'Up to 20 Pages / Complex Scope',
        'Custom High-End Design & Motion',
        'Advanced Business Features & CMS',
        'Speed Optimization & Audit',
        'Security Hardening & Backups',
        '6 Months Post-Launch Support',
      ],
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce / Custom',
      target: 'For online stores or custom web applications.',
      placeholderPrice: '₹XX,XXX',
      sampleEstimate: '₹24,999/-',
      monthlyPrice: 'Custom Plan',
      popular: false,
      features: [
        'Product Catalog Management',
        'Payment Gateway Integration',
        'Order & Checkout Workflows',
        'Database & Inventory Logic',
        'Mobile-First Shopping Flow',
        '3 Months Priority Support',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (matches reference design) */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
            CHOOSE YOUR PLAN
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.12] mb-3">
            Simple Pricing. <span className="text-[#FF5A1F]">Real Value.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-normal leading-[1.65]">
            Transparent pricing with everything you need to get started. No hidden charges.
          </p>

          {/* Pricing Switcher Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            {/* Billing Mode Switcher (Monthly / One-Time) */}
            <div className="inline-flex items-center p-1 bg-zinc-200/70 rounded-full text-xs font-bold">
              <button
                onClick={() => setBillingMode('monthly')}
                className={`px-5 py-1.5 rounded-full transition-all cursor-pointer ${
                  billingMode === 'monthly'
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                Monthly Retainer
              </button>
              <button
                onClick={() => setBillingMode('onetime')}
                className={`px-5 py-1.5 rounded-full transition-all cursor-pointer ${
                  billingMode === 'onetime'
                    ? 'bg-[#FF5A1F] text-white shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                One-Time Project
              </button>
            </div>

            {/* Placeholder Indicator Toggle (Honesty Principle) */}
            <button
              onClick={() => setShowEstimatedFigures(!showEstimatedFigures)}
              className="text-xs font-medium text-zinc-500 hover:text-zinc-800 underline underline-offset-4 cursor-pointer"
            >
              {showEstimatedFigures ? 'View Standard Placeholder Format' : 'View Sample Baseline Estimates'}
            </button>
          </div>
        </div>

        {/* 4 Clean Vertical Package Cards (matches reference layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => {
            const price =
              billingMode === 'monthly'
                ? pkg.monthlyPrice
                : showEstimatedFigures
                ? pkg.sampleEstimate
                : pkg.placeholderPrice;

            return (
              <div
                key={pkg.id}
                id={`pricing-card-${pkg.id}`}
                className={`bg-white rounded-2xl p-6 sm:p-7 border flex flex-col justify-between transition-all duration-200 relative ${
                  pkg.popular
                    ? 'border-[#FF5A1F] shadow-lg ring-1 ring-[#FF5A1F]/20'
                    : 'border-zinc-200/90 hover:border-zinc-300 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  {/* Package Name & Subtle Badge */}
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-[#111111]">{pkg.name}</h3>
                    {pkg.popular && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FF5A1F] text-white">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#6B6B6B] min-h-[36px] leading-relaxed mb-4">
                    {pkg.target}
                  </p>

                  {/* Price Banner */}
                  <div className="py-4 border-y border-zinc-100 mb-6">
                    <div className="text-3xl font-black text-[#111111] tracking-tight">
                      {price}
                    </div>
                    <span className="text-[11px] text-zinc-400 block mt-0.5">
                      {billingMode === 'monthly'
                        ? 'Includes ongoing maintenance'
                        : 'Fixed project scope + handover'}
                    </span>
                  </div>

                  {/* Deliverables checklist */}
                  <div className="space-y-3 mb-6">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            pkg.popular
                              ? 'bg-[#FFF0E8] text-[#FF5A1F]'
                              : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Button */}
                <div className="pt-2">
                  <button
                    onClick={() => onSelectTier(pkg.name)}
                    className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      pkg.popular
                        ? 'bg-[#FF5A1F] hover:bg-[#e04a12] text-white shadow-sm'
                        : 'bg-white hover:bg-zinc-50 text-[#111111] border border-zinc-300 hover:border-zinc-400'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Custom Solution Banner (from reference image) */}
        <div className="mt-12 text-center">
          <p className="text-sm font-medium text-zinc-700 mb-3">
            Need a custom solution? Let's discuss your idea.
          </p>
          <button
            onClick={() => onSelectTier('Custom Quote')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-50 border border-zinc-300 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#FF5A1F] transition-all shadow-2xs cursor-pointer"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
          </button>
        </div>
      </div>
    </section>
  );
};
