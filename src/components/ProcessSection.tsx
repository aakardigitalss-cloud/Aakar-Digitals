import React, { useState } from 'react';
import {
  Compass,
  FileCheck,
  Map,
  PenTool,
  Terminal,
  Cpu,
  CheckCircle2,
  Users,
  Rocket,
  Headphones,
  ArrowRight,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return Compass;
      case 'FileCheck':
        return FileCheck;
      case 'Map':
        return Map;
      case 'PenTool':
        return PenTool;
      case 'Terminal':
        return Terminal;
      case 'Cpu':
        return Cpu;
      case 'CheckCircle2':
        return CheckCircle2;
      case 'Users':
        return Users;
      case 'Rocket':
        return Rocket;
      case 'Headphones':
        return Headphones;
      default:
        return Compass;
    }
  };

  const currentStep = PROCESS_STEPS[activeStepIndex];
  const CurrentIcon = getStepIcon(currentStep.icon);

  return (
    <section id="process" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Structured Delivery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight mb-4">
            How We Build <span className="text-[#FF5A1F]">Your Website.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
            A clear, step-by-step process from first conversation to ongoing support. You always
            know what stage your website is at, what is being worked on, and what comes next.
          </p>
        </div>

        {/* Desktop Horizontal Step Navigation Selector */}
        <div className="hidden lg:block mb-8">
          <div className="relative flex items-center justify-between border-b border-zinc-200 pb-4">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStepIndex(idx)}
                  className="flex flex-col items-center group focus:outline-none cursor-pointer relative"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-xs transition-all ${
                      isActive
                        ? 'bg-[#FF5A1F] text-white shadow-md scale-110'
                        : 'bg-white text-zinc-600 border border-zinc-300 group-hover:border-[#FF5A1F] group-hover:text-[#FF5A1F]'
                    }`}
                  >
                    {step.step}
                  </div>
                  <span
                    className={`text-[11px] font-semibold mt-2 transition-colors ${
                      isActive ? 'text-[#FF5A1F]' : 'text-zinc-500 group-hover:text-zinc-900'
                    }`}
                  >
                    {step.title}
                  </span>

                  {isActive && (
                    <div className="absolute -bottom-4 w-12 h-1 bg-[#FF5A1F] rounded-t-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Step Feature Card (Desktop Presentation) */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 sm:p-10 border border-zinc-200/90 shadow-sm mb-12">
          <div className="col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold font-mono">
              <span>STEP {currentStep.step} OF 10</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center">
                <CurrentIcon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-zinc-900">{currentStep.title}</h3>
            </div>
            <p className="text-base text-zinc-700 leading-relaxed">{currentStep.description}</p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() =>
                  setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1))
                }
                className="px-4 py-2 rounded-xl border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
              >
                ← Previous Step
              </button>
              <button
                onClick={() =>
                  setActiveStepIndex((prev) => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0))
                }
                className="px-4 py-2 rounded-xl bg-[#FF5A1F] text-white text-xs font-semibold hover:bg-[#e04a12] cursor-pointer flex items-center gap-1.5"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="col-span-7 bg-[#FAF9F6] rounded-2xl p-6 border border-zinc-200/80">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-3">
              Key Deliverables & Activities:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentStep.deliverables?.map((deliv, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-zinc-200/70 text-xs sm:text-sm font-semibold text-zinc-800"
                >
                  <div className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                  <span>{deliv}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-500 mt-4 italic">
              Every step is communicated directly through progress updates and milestone check-ins.
            </p>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Interactive Accordion Timeline */}
        <div className="lg:hidden space-y-3">
          {PROCESS_STEPS.map((step, idx) => {
            const isOpen = activeStepIndex === idx;
            const StepIcon = getStepIcon(step.icon);

            return (
              <div
                key={step.step}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? 'bg-white border-[#FF5A1F] shadow-sm'
                    : 'bg-white/80 border-zinc-200/90'
                }`}
              >
                <button
                  onClick={() => setActiveStepIndex(isOpen ? -1 : idx)}
                  className="w-full p-4.5 flex items-center justify-between text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs transition-colors ${
                        isOpen ? 'bg-[#FF5A1F] text-white' : 'bg-[#FFF0E8] text-[#FF5A1F]'
                      }`}
                    >
                      {step.step}
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-zinc-900">
                        {step.title}
                      </h4>
                      <span className="text-[11px] text-zinc-500 line-clamp-1">
                        {step.description}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-zinc-400 transition-transform ${
                      isOpen ? 'rotate-90 text-[#FF5A1F]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-zinc-100 text-xs text-zinc-600 space-y-3">
                    <p className="leading-relaxed">{step.description}</p>
                    {step.deliverables && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
                          Deliverables:
                        </span>
                        {step.deliverables.map((d, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-zinc-800 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
