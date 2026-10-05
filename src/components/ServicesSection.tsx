import React from 'react';
import {
  PenTool,
  Code2,
  Workflow,
  Gauge,
  RefreshCw,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/content';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'design':
        return PenTool;
      case 'custom-dev':
        return Code2;
      case 'ai-development':
        return Workflow;
      case 'performance':
        return Gauge;
      case 'redesign':
        return RefreshCw;
      case 'maintenance':
        return ShieldCheck;
      default:
        return PenTool;
    }
  };

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              OUR CAPABILITIES
            </span>
          </div>

          <h2 id="services-title" className="display section-head__title">
            EVERYTHING YOU NEED TO <br />
            <span className="accent">GROW ONLINE.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Aakar Digital offers end-to-end web development services, from first design concept to a
            fully functional, tested, and supported website.
          </p>
        </div>

        {/* 12-Column Services Bento Grid */}
        <div className="bento gap-4 sm:gap-6">
          {SERVICES_DATA.map((svc, index) => {
            const Icon = getServiceIcon(svc.id);
            const isFeatured = index === 0;
            const isDark = index === 1;

            // Layout arrangement for dynamic Bento visual rhythm
            const colSpan =
              index === 0
                ? 'col-span-12 lg:col-span-7'
                : index === 1
                ? 'col-span-12 lg:col-span-5'
                : index === 5
                ? 'col-span-12'
                : 'col-span-12 md:col-span-6 lg:col-span-4';

            return (
              <div
                key={svc.id}
                id={`service-card-${svc.id}`}
                className={`card ${isDark ? 'card--dark' : ''} ${
                  index === 2 ? 'card--tint-cyan' : index === 3 ? 'card--tint-yellow' : index === 4 ? 'card--tint-pink' : ''
                } ${colSpan} p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300`}
              >
                <div>
                  {/* Top Bar: Number + Tag */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={`text-xs font-mono font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                        isDark
                          ? 'bg-white/10 text-white'
                          : 'bg-[#4a2372]/10 text-[#4a2372]'
                      }`}
                    >
                      {svc.number} • {svc.tag}
                    </span>

                    <span
                      className={`w-10 h-10 rounded-xl grid place-items-center ${
                        isDark ? 'bg-white/10 text-white' : 'bg-white shadow-2xs text-[#4a2372]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-2xl sm:text-3xl font-black uppercase tracking-tight mb-3 ${
                      isDark ? 'text-white' : 'text-[#17111f]'
                    }`}
                  >
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-sm sm:text-base leading-relaxed mb-6 font-normal ${
                      isDark ? 'text-white/80' : 'text-[#463f52]'
                    }`}
                  >
                    {svc.description}
                  </p>

                  {/* Subservices Tag Pills */}
                  {svc.subServices && svc.subServices.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2 mb-6">
                      {svc.subServices.map((sub, sIdx) => (
                        <span
                          key={sIdx}
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            isDark
                              ? 'bg-white/10 text-white/90 border border-white/10'
                              : 'bg-white border border-[#4a2372]/15 text-[#463f52]'
                          }`}
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Action */}
                <div
                  className={`pt-5 border-t flex items-center justify-between ${
                    isDark ? 'border-white/10' : 'border-[#4a2372]/10'
                  }`}
                >
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDark ? 'text-white/60' : 'text-[#776f85]'
                    }`}
                  >
                    Production Standard
                  </span>

                  <button
                    onClick={() => onSelectService(svc.title)}
                    className={`inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider py-2 px-4 rounded-full transition-all cursor-pointer ${
                      isDark
                        ? 'bg-white text-[#2A1245] hover:bg-white/90'
                        : 'bg-[#4a2372] text-white hover:bg-[#5b2c8d]'
                    }`}
                  >
                    <span>Request Service</span>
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
