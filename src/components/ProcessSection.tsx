import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';

export const ProcessSection: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<number>(0);

  const phases = [
    {
      phaseNum: '01',
      title: 'Discovery & Requirements',
      subtitle: 'Understanding Goals & Scoping',
      summary: 'We learn about your business, audience, and define crystal-clear project requirements.',
      steps: [PROCESS_STEPS[0], PROCESS_STEPS[1]],
    },
    {
      phaseNum: '02',
      title: 'Architecture & Design',
      subtitle: 'Form, Structure & UI/UX',
      summary: 'We give your idea form: creating wireframes, visual design, and interactive prototypes.',
      steps: [PROCESS_STEPS[2], PROCESS_STEPS[3]],
    },
    {
      phaseNum: '03',
      title: 'Full-Stack Development',
      subtitle: 'Code, AI Scaffolding & Testing',
      summary: 'We engineer with clean modern code, fast databases, responsive layouts, and rigorous testing.',
      steps: [PROCESS_STEPS[4], PROCESS_STEPS[5], PROCESS_STEPS[6]],
    },
    {
      phaseNum: '04',
      title: 'Staging, Launch & Care',
      subtitle: 'Deployment & Ongoing Support',
      summary: 'We preview on staging, launch smoothly to production, and stand behind what we build.',
      steps: [PROCESS_STEPS[7], PROCESS_STEPS[8], PROCESS_STEPS[9]],
    },
  ];

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              HOW WE WORK
            </span>
          </div>

          <h2 id="process-title" className="display section-head__title">
            FROM IDEA TO <br />
            <span className="accent">IMPACT.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            A clear, disciplined 10-step process to turn your vision into a powerful, reliable digital
            experience without confusion or delays.
          </p>
        </div>

        {/* Phase Progress Rail Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {phases.map((phase, idx) => {
            const isActive = selectedPhase === idx;
            return (
              <button
                key={phase.phaseNum}
                onClick={() => setSelectedPhase(idx)}
                className={`card p-5 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'card--dark ring-2 ring-[#4a2372] shadow-lift'
                    : 'hover:bg-white/80'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-mono font-black ${
                      isActive ? 'text-[#fdb52b]' : 'text-[#4a2372]'
                    }`}
                  >
                    PHASE {phase.phaseNum}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? 'bg-[#fdb52b] animate-ping' : 'bg-[#4a2372]/30'
                    }`}
                  />
                </div>
                <h4
                  className={`text-sm sm:text-base font-bold uppercase tracking-tight ${
                    isActive ? 'text-white' : 'text-[#17111f]'
                  }`}
                >
                  {phase.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Active Phase Details Bento Card */}
        <div className="card p-6 sm:p-10 mb-8 border border-[#4a2372]/15 shadow-soft">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 mb-8 border-b border-[#4a2372]/10 gap-4">
            <div>
              <span className="kicker text-xs font-bold tracking-widest text-[#4a2372] uppercase block mb-1">
                Phase {phases[selectedPhase].phaseNum} • {phases[selectedPhase].subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#17111f]">
                {phases[selectedPhase].title}
              </h3>
              <p className="text-sm sm:text-base text-[#463f52] mt-2 max-w-2xl font-medium">
                {phases[selectedPhase].summary}
              </p>
            </div>
            <span className="glass-chip self-start text-xs font-bold text-[#4a2372]">
              {phases[selectedPhase].steps.length} Milestones
            </span>
          </div>

          {/* Sub-steps in this phase */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {phases[selectedPhase].steps.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-2xl bg-white border border-[#4a2372]/15 shadow-2xs flex flex-col justify-between hover:border-[#4a2372]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-7 h-7 rounded-lg bg-[#4a2372]/10 text-[#4a2372] font-mono font-black text-xs grid place-items-center">
                      {st.step}
                    </span>
                    <span className="text-[11px] font-bold text-[#776f85] uppercase">
                      Milestone
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#17111f] mb-2">{st.title}</h4>
                  <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed">
                    {st.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#4a2372]/10 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#4a2372] uppercase">
                    Aakar Standard
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#4a2372]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 10-Step Quick Reference Strip */}
        <div className="card card--tint-purple p-6">
          <span className="kicker text-xs font-bold tracking-widest text-[#4a2372] uppercase block mb-3">
            All 10 Steps at a Glance
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-bold">
            {PROCESS_STEPS.map((s, idx) => (
              <div
                key={s.step}
                onClick={() => setSelectedPhase(idx < 2 ? 0 : idx < 4 ? 1 : idx < 7 ? 2 : 3)}
                className="p-2.5 rounded-xl bg-white/70 hover:bg-white border border-[#4a2372]/10 transition-colors cursor-pointer text-center"
              >
                <span className="font-mono text-[#4a2372] block">{s.step}</span>
                <span className="truncate block text-[#17111f] mt-0.5">{s.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
