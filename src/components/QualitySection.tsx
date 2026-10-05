import React from 'react';
import { CheckCircle2, ShieldCheck, Smartphone, Zap, Lock } from 'lucide-react';
import { QUALITY_CHECKLIST } from '../data/content';

export const QualitySection: React.FC = () => {
  // Group 6 checklist items by categories (Fix Issue 19)
  const categories = [
    {
      title: 'User Experience & Mobile',
      icon: Smartphone,
      badge: 'Visual & Device Verification',
      metric: '100% Mobile Fluidity',
      items: QUALITY_CHECKLIST.filter((i) => i.category === 'User Experience'),
    },
    {
      title: 'Engineering & Code Standards',
      icon: ShieldCheck,
      badge: 'Architecture & Scalability',
      metric: 'Clean Modular Architecture',
      items: QUALITY_CHECKLIST.filter((i) => i.category === 'Engineering'),
    },
    {
      title: 'Performance & Security',
      icon: Zap,
      badge: 'Speed & Data Protection',
      metric: 'Lighthouse 90+ Score',
      items: QUALITY_CHECKLIST.filter((i) => i.category === 'Performance & Security'),
    },
  ];

  return (
    <section id="quality" className="section quality" aria-labelledby="quality-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
            <span className="font-bold tracking-wide text-[#4a2372] text-xs">
              Zero Compromise Standards
            </span>
          </div>

          <h2 id="quality-title" className="display section-head__title">
            RIGOROUS QUALITY & <br />
            <span className="accent">TESTING.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-normal">
            Every website delivered by Aakar Digital undergoes rigorous pre-launch verification
            across real mobile devices, modern browsers, and accessibility audits.
          </p>
        </div>

        {/* 3 Pillar Cards grouping items (Fix Issue 19: replaces repetitive wall of text) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="card p-6 sm:p-8 flex flex-col justify-between hover:shadow-lift transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="glass-chip text-xs font-bold text-[#4a2372]">
                      Pillar 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#17111f] mb-1">
                    {cat.title}
                  </h3>
                  <span className="text-xs font-medium text-[#776f85] block mb-6">
                    {cat.badge}
                  </span>

                  {/* Grouped checks list */}
                  <div className="space-y-4 mb-6">
                    {cat.items.map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="p-3.5 rounded-xl bg-white border border-[#4a2372]/15 shadow-2xs"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle2 className="w-4 h-4 text-[#25d366] flex-shrink-0" />
                          <h4 className="text-sm font-bold text-[#17111f]">{item.title}</h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed pl-6">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#17111f]">
                    Target: {cat.metric}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#25d366]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mandatory Pass</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
