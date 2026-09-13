import React, { useState } from 'react';
import {
  Layout,
  Code2,
  Workflow,
  Gauge,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/content';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('design');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return Layout;
      case 'Code2':
        return Code2;
      case 'Workflow':
        return Workflow;
      case 'Gauge':
        return Gauge;
      case 'ShieldCheck':
        return ShieldCheck;
      default:
        return Layout;
    }
  };

  const activeService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];
  const ActiveIcon = getIcon(activeService.icon);

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight">
              Everything You Need to <span className="text-[#FF5A1F]">Grow Online.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
              Aakar Digital offers end-to-end web development services, from first design concept to
              a fully functional, tested, and supported website.
            </p>
          </div>

          <button
            onClick={() => onSelectService('All Services')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A1F] hover:text-[#e04a12] group cursor-pointer"
          >
            <span>Inquire About All Services</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 5-Column Interactive Cards Grid (as in visual reference) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-12">
          {SERVICES_DATA.map((service) => {
            const Icon = getIcon(service.icon);
            const isSelected = service.id === selectedServiceId;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onClick={() => setSelectedServiceId(service.id)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between border ${
                  isSelected
                    ? 'bg-white border-[#FF5A1F] shadow-lg ring-2 ring-[#FF5A1F]/10 -translate-y-1'
                    : 'bg-white/80 hover:bg-white border-zinc-200/90 hover:border-orange-300 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-[#FF5A1F] text-white' : 'bg-[#FFF0E8] text-[#FF5A1F]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-zinc-400">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 mb-2 leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-xs text-[#6B6B6B] leading-relaxed mb-4 line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className={`font-semibold ${isSelected ? 'text-[#FF5A1F]' : 'text-zinc-600'}`}>
                    {service.subServices.length} Features
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      isSelected ? 'text-[#FF5A1F]' : 'text-zinc-400'
                    }`}
                  >
                    <span>View</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Service In-Depth Feature Breakdown Drawer / Card */}
        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-zinc-200/90 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Detail */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider">
                <ActiveIcon className="w-3.5 h-3.5" />
                <span>Service {activeService.number} • {activeService.tag}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                {activeService.description}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onSelectService(activeService.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#FF5A1F] hover:bg-[#e04a12] shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <span>Request {activeService.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Sub-Services List */}
            <div className="lg:col-span-7 bg-[#FAF9F6] rounded-2xl p-6 sm:p-8 border border-zinc-200/80">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-4">
                Included Capabilities & Scope:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeService.subServices.map((sub, idx) => (
                  <div
                    key={sub}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white border border-zinc-200/80 shadow-2xs hover:border-[#FF5A1F]/50 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-lg bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-zinc-800">
                      {sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
