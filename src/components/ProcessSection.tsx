import React, { useState } from 'react';
import {
  MessageSquare,
  FileCheck,
  Compass,
  Palette,
  Code,
  UploadCloud,
  CheckCircle,
  Eye,
  Rocket,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';

export const ProcessSection: React.FC = () => {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const [showAllStepsModal, setShowAllStepsModal] = useState(false);

  // Four Large Phases grouping the 10 steps (Section 12) - Fixed Issue 8: Title Case
  const phases = [
    {
      phaseNum: '01',
      title: 'Discover',
      subtitle: 'Discovery + Requirements',
      summary: 'We learn about your business, goals, audience, and define project requirements.',
      steps: [PROCESS_STEPS[0], PROCESS_STEPS[1]],
      accentColor: '#FF5A1F',
    },
    {
      phaseNum: '02',
      title: 'Plan & Design',
      subtitle: 'Strategy + Design',
      summary: 'We create a tailored digital strategy, wireframes, and modern visual UI architecture.',
      steps: [PROCESS_STEPS[2], PROCESS_STEPS[3]],
      accentColor: '#FF5A1F',
    },
    {
      phaseNum: '03',
      title: 'Develop & Test',
      subtitle: 'Development + Testing',
      summary: 'We build with precision using modern frameworks, business features, and thorough testing.',
      steps: [PROCESS_STEPS[4], PROCESS_STEPS[5], PROCESS_STEPS[6]],
      accentColor: '#FF5A1F',
    },
    {
      phaseNum: '04',
      title: 'Launch & Support',
      subtitle: 'Review & Deployment',
      summary: 'We review with you, test thoroughly, launch seamlessly, and stay available for ongoing care.',
      steps: [PROCESS_STEPS[7], PROCESS_STEPS[8], PROCESS_STEPS[9]],
      accentColor: '#FF5A1F',
    },
  ];

  return (
    <section id="process" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (matches reference design) */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
            HOW WE WORK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-3">
            From Idea{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
              to
            </span>
            <span className="text-[#FF5A1F] font-heading font-extrabold">Impact.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            A clear and simple process to turn your vision into a powerful digital experience.
          </p>
        </div>

        {/* 4 Large Phases Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase, idx) => {
            const isExpanded = expandedPhase === idx;

            return (
              <div
                key={phase.phaseNum}
                id={`process-phase-${phase.phaseNum}`}
                className={`bg-white rounded-2xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between ${
                  isExpanded
                    ? 'border-[#FF5A1F] shadow-lg ring-1 ring-[#FF5A1F]/20'
                    : 'border-zinc-200/90 hover:border-zinc-300 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  {/* Phase Number Header - Fixed Issue 7: text-xs instead of 10px */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl sm:text-3xl font-black font-mono text-[#FF5A1F]">
                      {phase.phaseNum}
                    </span>
                    <span className="text-xs font-medium text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full">
                      {phase.subtitle}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-[-0.02em] mb-2">{phase.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed font-normal mb-6">
                    {phase.summary}
                  </p>

                  {/* Expandable detailed steps */}
                  {isExpanded && (
                    <div className="space-y-3 pt-4 border-t border-zinc-100 animate-in fade-in duration-150">
                      {phase.steps.map((step) => (
                        <div key={step.step} className="p-3 bg-zinc-50 rounded-xl">
                          <span className="text-xs font-mono font-bold text-[#FF5A1F] block">
                            Step {step.step}: {step.title}
                          </span>
                          <p className="text-xs text-zinc-600 mt-1 leading-snug">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card footer expand toggle */}
                <div className="pt-4 mt-2 border-t border-zinc-100">
                  <button
                    onClick={() => setExpandedPhase(isExpanded ? null : idx)}
                    className="w-full py-2 text-xs font-bold text-zinc-700 hover:text-[#FF5A1F] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide Steps' : 'View Detailed Steps'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action button to view all 10 steps in one complete view */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setShowAllStepsModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-50 border border-zinc-300 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#FF5A1F] transition-all shadow-2xs cursor-pointer"
          >
            <span>Explore Complete 10-Step Lifecycle</span>
            <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
          </button>
        </div>

        {/* Complete 10-Step Modal Overlay if requested */}
        {showAllStepsModal && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setShowAllStepsModal(false)}
          >
            <div
              className="bg-[#FAF9F6] rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 border border-zinc-200 shadow-2xl space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase text-[#FF5A1F] tracking-widest">
                    Aakar Development Lifecycle
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900 mt-0.5">
                    Our Complete 10-Step Process
                  </h3>
                </div>
                <button
                  onClick={() => setShowAllStepsModal(false)}
                  className="p-2 rounded-full hover:bg-zinc-200 text-zinc-700 font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 bg-white rounded-xl border border-zinc-200/80 shadow-2xs flex gap-4"
                  >
                    <span className="text-sm font-black font-mono text-[#FF5A1F] bg-[#FFF0E8] w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-900">{step.title}</h4>
                      <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-right">
                <button
                  onClick={() => setShowAllStepsModal(false)}
                  className="px-6 py-2.5 rounded-full bg-[#111111] text-white font-bold text-xs hover:bg-zinc-800"
                >
                  Close Roadmap
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
