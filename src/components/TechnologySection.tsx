import React from 'react';
import { Layers, Database, Cpu, Cloud, Shield } from 'lucide-react';
import { TECH_CATEGORIES } from '../data/content';

export const TechnologySection: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'design':
        return Layers;
      case 'frontend':
        return Layers;
      case 'backend & api':
      case 'backend':
        return Database;
      case 'ai & modern tooling':
        return Cpu;
      case 'devops & infrastructure':
      case 'cloud & infrastructure':
        return Cloud;
      default:
        return Shield;
    }
  };

  return (
    <section id="technology" className="section technology" aria-labelledby="tech-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              MODERN TECHNICAL STACK
            </span>
          </div>

          <h2 id="tech-title" className="display section-head__title">
            ENGINEERED WITH <br />
            <span className="accent">PRECISION.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            We avoid outdated bloat and fragile page-builders. We build exclusively on industry-standard,
            high-performance open technologies.
          </p>
        </div>

        {/* Category Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_CATEGORIES.map((cat, idx) => {
            const Icon = getCategoryIcon(cat.category);
            return (
              <div
                key={cat.category}
                className="card p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-bold text-[#776f85]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-black uppercase text-[#17111f] mb-2 tracking-tight">
                    {cat.category}
                  </h3>

                  <p className="text-xs text-[#776f85] mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {cat.tools.map((tool, iIdx) => (
                      <span
                        key={iIdx}
                        className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#4a2372]/15 text-[#17111f] shadow-2xs"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between text-[11px] font-bold text-[#4a2372] uppercase">
                  <span>Industry Grade</span>
                  <span>100% Tested</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
