import React from 'react';
import { Sparkles, Cpu, ShieldCheck, Check, UserCheck, Code, Zap } from 'lucide-react';

export const AiDevelopmentSection: React.FC = () => {
  const aiAssistsWith = [
    'Speed up development cycles and technical prototyping',
    'Explore diverse UI design and layout directions faster',
    'Improve overall engineering productivity and focus',
    'Reduce repetitive, manual scaffolding and boilerplates',
  ];

  const teamControls = [
    'Business & Brand Strategy',
    'Creative & UI/UX Design Decisions',
    'Frontend & Backend Engineering',
    'End-to-End Cross-Device Testing',
    'Security Hardening & Data Privacy',
    'Accessibility & Performance Quality',
    'Final Production Deployment & Hosting',
  ];

  return (
    <section
      id="ai-development"
      className="py-20 md:py-28 bg-[#18181B] text-white relative overflow-hidden border-y border-zinc-800"
    >
      {/* Background ambient lighting accents */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Modern Engineering Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            AI Accelerates Our Workflow.{' '}
            <span className="text-[#FF5A1F] block sm:inline">
              Human Expertise Controls the Final Result.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            We use modern AI-assisted development tools, including{' '}
            <strong className="text-white">Google AI Studio</strong> and{' '}
            <strong className="text-white">Antigravity</strong>, to work more efficiently. Even so,
            the people responsible for your website's success are our team, not the software.
          </p>
        </div>

        {/* Most Important Statement Callout Banner */}
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-850 to-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 mb-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-[#FF5A1F] uppercase block mb-1">
                Our Non-Negotiable Standard
              </span>
              <p className="text-xl sm:text-2xl font-black text-white tracking-tight">
                “AI is part of how we work. It is not what we sell.”
              </p>
            </div>
          </div>

          <div className="text-xs text-zinc-400 max-w-sm md:text-right">
            Every website that reaches you has been strategically planned, coded, reviewed, tested,
            and approved by our team.
          </div>
        </div>

        {/* Two-Column Comparison / Collaboration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: How AI Accelerates Workflow */}
          <div className="lg:col-span-6 bg-zinc-900/90 rounded-3xl p-7 sm:p-9 border border-zinc-800/90 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-zinc-800 text-orange-400 flex items-center justify-center border border-zinc-700">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">How Modern AI Tools Assist Us</h3>
                  <span className="text-xs text-zinc-400 font-mono">
                    Google AI Studio & Antigravity
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6">
                Modern developer tools empower our developers to eliminate manual boilerplate,
                benchmark architecture variations, and validate edge cases rapidly.
              </p>

              <div className="space-y-3.5">
                {aiAssistsWith.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-800 text-xs text-zinc-500">
              Assistance toolset: Google AI Studio • Antigravity • Gemini API Architectures
            </div>
          </div>

          {/* Right: Where Human Expertise Controls the Outcome */}
          <div className="lg:col-span-6 bg-zinc-900/90 rounded-3xl p-7 sm:p-9 border border-orange-500/30 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5A1F]/10 rounded-full blur-xl" />

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center shadow-xs">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Where Our Team Remains 100% Responsible
                  </h3>
                  <span className="text-xs text-orange-400 font-mono">
                    Aakar Digital Human Leadership
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6">
                Our designers and engineers maintain complete authority over craftsmanship,
                empathy, business alignment, and technical reliability.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {teamControls.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700/80 text-xs font-medium text-zinc-200"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-800 text-xs text-zinc-400">
              Result: Zero cookie-cutter AI hallucination — only intentional, tested code.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
