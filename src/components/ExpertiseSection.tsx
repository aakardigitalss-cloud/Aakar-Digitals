import React from 'react';
import {
  Stethoscope,
  ShoppingBag,
  UtensilsCrossed,
  Building2,
  Briefcase,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

interface ExpertiseSectionProps {
  onSelectIndustry: (industryName: string) => void;
}

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({ onSelectIndustry }) => {
  const industries = [
    {
      name: 'Healthcare & Clinics',
      description: 'Patient appointment booking, practitioner profiles, HIPAA compliance & secure records.',
      icon: Stethoscope,
      features: ['Appointment scheduling', 'Doctor directories', 'Mobile-first UX'],
      badge: 'Healthcare',
    },
    {
      name: 'Retail & E-Commerce',
      description: 'High-conversion online storefronts, catalog filters, payment gateways, and inventory sync.',
      icon: ShoppingBag,
      features: ['Razorpay & Stripe', 'Speed optimized checkout', 'Abandoned cart flows'],
      badge: 'E-Commerce',
    },
    {
      name: 'Hospitality & Food',
      description: 'Interactive digital menus, reservation flows, ambiance showcases, and location maps.',
      icon: UtensilsCrossed,
      features: ['Table reservations', 'Online ordering', 'Instant WhatsApp orders'],
      badge: 'Hospitality',
    },
    {
      name: 'Real Estate & Builders',
      description: 'High-impact project galleries, floor plan viewers, virtual tour embeds, and lead funnels.',
      icon: Building2,
      features: ['Interactive masterplans', 'Brochure downloads', 'Verified leads'],
      badge: 'Real Estate',
    },
    {
      name: 'Professional Services',
      description: 'Credibility-building portfolios, service architecture, case studies, and client portals.',
      icon: Briefcase,
      features: ['Lead capture forms', 'Service showcases', 'SEO authority'],
      badge: 'Corporate',
    },
    {
      name: 'Education & Training',
      description: 'Course curriculum catalogs, enrollment pipelines, student feedback, and event listings.',
      icon: GraduationCap,
      features: ['Course enrollment', 'Resource downloads', 'Campus showcase'],
      badge: 'Education',
    },
  ];

  return (
    <section id="industries" className="section industries" aria-labelledby="industries-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              DOMAINS WE SPECIALIZE IN
            </span>
          </div>

          <h2 id="industries-title" className="display section-head__title">
            INDUSTRIES WE <br />
            <span className="accent">SERVE.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            We build domain-specific solutions tailored to the unique operational workflows and
            commercial requirements of diverse industries.
          </p>
        </div>

        {/* 6-Card Bento Grid */}
        <div className="bento gap-4 sm:gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.name}
                className="card col-span-12 md:col-span-6 lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="glass-chip text-xs font-bold text-[#4a2372]">
                      {ind.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-black uppercase text-[#17111f] mb-2">
                    {ind.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed mb-6">
                    {ind.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {ind.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs font-semibold text-[#17111f]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#fdb52b]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between">
                  <span className="text-xs text-[#776f85] font-semibold">Custom Built</span>
                  <button
                    onClick={() => onSelectIndustry(ind.name)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#4a2372] hover:text-[#2A1245] uppercase tracking-wider cursor-pointer"
                  >
                    <span>Request Build</span>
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
