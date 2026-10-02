import React, { useState } from 'react';
import {
  PenTool,
  Code2,
  Workflow,
  Gauge,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/content';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>('design');

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
      case 'PenTool':
        return PenTool;
      case 'Code2':
        return Code2;
      case 'Workflow':
        return Workflow;
      case 'Gauge':
        return Gauge;
      case 'ShieldCheck':
        return ShieldCheck;
      default:
        return PenTool;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Eyebrow and Explore Link */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
              OUR SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12]">
              Everything You Need <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-2">
                to Grow
              </span>
              <span className="text-[#FF5A1F] font-heading font-extrabold">Online.</span>
            </h2>
          </div>

          <button
            onClick={() => onSelectService('All Services')}
            className="inline-flex items-center gap-2 text-sm font-bold font-heading text-[#FF5A1F] hover:text-[#e04a12] transition-colors cursor-pointer self-start sm:self-end"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Editorial Split Layout: Left Pitch & Right Interactive Expanding List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Editorial Philosophy & Context */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-base sm:text-lg text-zinc-600 font-normal leading-[1.7]">
              Aakar Digital offers end-to-end web development services, from first design concept to
              a fully functional, tested, and supported website.
            </p>

            <div className="p-6 rounded-2xl bg-white border border-zinc-200/80 shadow-2xs space-y-4">
              <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider block">
                How We Deliver Value:
              </span>
              <ul className="space-y-3 text-xs sm:text-sm text-zinc-700">
                <li className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span>
                    <strong>Business Alignment:</strong> Built around your real commercial goals,
                    not abstract design trends.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span>
                    <strong>Production Rigor:</strong> Handled with modern frameworks, clean code,
                    and cross-device verification.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span>
                    <strong>Long-Term Support:</strong> We stay by your side after launch for
                    updates, bug fixes, and maintenance.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onSelectService('Custom Consultation')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] hover:bg-zinc-800 text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
              </button>
            </div>
          </div>

          {/* RIGHT: Interactive Editorial Service List (Expands on Click/Hover) */}
          <div className="lg:col-span-7 space-y-3">
            {SERVICES_DATA.map((service, index) => {
              const Icon = getServiceIcon(service.icon);
              const isExpanded = activeServiceId === service.id;

              return (
                <div
                  key={service.id}
                  id={`service-item-${service.id}`}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`rounded-2xl transition-all duration-200 cursor-pointer border overflow-hidden ${
                    isExpanded
                      ? 'bg-white border-[#FF5A1F] shadow-md'
                      : 'bg-white/80 hover:bg-white border-zinc-200/90 hover:border-zinc-300'
                  }`}
                >
                  {/* Service Row Header */}
                  <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors flex-shrink-0 ${
                          isExpanded
                            ? 'bg-[#FF5A1F] text-white'
                            : 'bg-[#FFF0E8] text-[#FF5A1F]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-zinc-400">
                            {service.number}
                          </span>
                          <h3 className="text-lg sm:text-xl font-bold text-[#111111]">
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-xs text-[#6B6B6B] mt-0.5 line-clamp-1">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                        isExpanded
                          ? 'bg-[#FFF0E8] text-[#FF5A1F] rotate-90'
                          : 'bg-zinc-100 text-zinc-400'
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Expanded Sub-Services & Inquire Action */}
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-zinc-100 bg-[#FAF9F6]/50 animate-in fade-in duration-150">
                      <p className="text-sm text-zinc-700 leading-relaxed mb-4">
                        {service.description}
                      </p>

                      <div className="space-y-2 mb-5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 block">
                          Included Capabilities:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.subServices.map((sub) => (
                            <div
                              key={sub}
                              className="flex items-center gap-2 text-xs font-medium text-zinc-800 bg-white px-3 py-2 rounded-lg border border-zinc-200/70"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] flex-shrink-0" />
                              <span>{sub}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-zinc-500">
                          Tailored specifically to your business model
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectService(service.title);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-[#FF5A1F] hover:bg-[#e04a12] transition-colors cursor-pointer"
                        >
                          <span>Inquire About {service.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
