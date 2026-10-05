import React from 'react';
import { ShieldCheck, Check, Zap, Sparkles, UserCheck } from 'lucide-react';

export const AiDevelopmentSection: React.FC = () => {
  const aiAssistsWith = [
    'Speeding up prototyping and technical scaffolding',
    'Exploring design and layout directions faster',
    'Automating repetitive configuration boilerplates',
    'Benchmarking responsive edge cases efficiently',
  ];

  const teamControls = [
    'Business & Brand Strategy',
    'Bespoke Creative & UI/UX Design Decisions',
    'Frontend & Backend Architecture',
    'Cross-Device & Cross-Browser Testing',
    'Security Hardening & Privacy Protocols',
    'SEO Foundations & Core Web Vitals',
    'Production Launch & Post-Launch Support',
  ];

  return (
    <section id="ai-development" className="section bg-[#160a27] text-white relative overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6e3fa8]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#18a7e6]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10">
        {/* LeadBricks Section Header for Dark Theme */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow eyebrow--dark inline-flex items-center gap-2 mb-3">
            <span className="brick brick--yellow w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#fdb52b] text-xs uppercase">
              MODERN WORKFLOW • HUMAN EXPERTISE
            </span>
          </div>

          <h2 className="display text-white section-head__title">
            AI ACCELERATES OUR WORKFLOW. <br />
            <span className="text-[#fdb52b]">HUMAN EXPERTISE CONTROLS THE RESULT.</span>
          </h2>

          <p className="lead text-white/80 max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            We use modern AI-assisted development tools, including{' '}
            <strong className="text-white font-bold">Google AI Studio</strong> and{' '}
            <strong className="text-white font-bold">Antigravity</strong>, to work more efficiently.
            Even so, the people responsible for your website's success are our team, not the
            software.
          </p>
        </div>

        {/* Commitment Banner */}
        <div className="card card--dark border border-white/10 p-6 sm:p-8 mb-10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-2xl bg-[#fdb52b] text-[#160a27] grid place-items-center flex-shrink-0 font-bold">
              <ShieldCheck className="w-7 h-7 stroke-[2.5]" />
            </span>
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#fdb52b] uppercase block mb-1">
                OUR NON-NEGOTIABLE COMMITMENT
              </span>
              <p className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                No generic templates. No unverified code.
              </p>
            </div>
          </div>
          <span className="text-xs text-white/70 max-w-md">
            Every component is audited, tested, and tailored to your exact business requirements.
          </span>
        </div>

        {/* Two Column Bento Comparison Grid */}
        <div className="bento gap-6">
          {/* Column 1: AI Assists */}
          <div className="card card--dark col-span-12 md:col-span-5 p-6 sm:p-8 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-[#18a7e6]" />
                <span className="text-xs font-mono font-black uppercase text-[#18a7e6] tracking-wider">
                  Where AI Assists (Speed)
                </span>
              </div>
              <h3 className="text-xl font-black uppercase text-white mb-6">
                Development Acceleration
              </h3>
              <ul className="space-y-3.5">
                {aiAssistsWith.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="w-5 h-5 rounded-full bg-[#18a7e6]/20 text-[#18a7e6] grid place-items-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs text-white/60">
              Cuts turnaround times without compromising architectural integrity.
            </div>
          </div>

          {/* Column 2: Humans Control */}
          <div className="card card--dark col-span-12 md:col-span-7 p-6 sm:p-8 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="w-5 h-5 text-[#fdb52b]" />
                <span className="text-xs font-mono font-black uppercase text-[#fdb52b] tracking-wider">
                  Where Humans Lead (Quality & Craft)
                </span>
              </div>
              <h3 className="text-xl font-black uppercase text-white mb-6">
                Architectural & Creative Control
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {teamControls.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5 text-xs sm:text-sm text-white/90"
                  >
                    <Check className="w-4 h-4 text-[#fdb52b] flex-shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs text-white/60 flex items-center justify-between">
              <span>Human verification is non-negotiable on every project.</span>
              <span className="text-[#fdb52b] font-bold">Aakar Quality Standard</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
