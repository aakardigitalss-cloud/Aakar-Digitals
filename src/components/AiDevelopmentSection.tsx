import React from 'react';
import { ShieldCheck, Check, UserCheck, Zap, Sparkles } from 'lucide-react';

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
    <section
      id="ai-development"
      className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden border-y border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
            MODERN WORKFLOW • HUMAN EXPERTISE
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-[-0.03em] leading-[1.12] mb-4">
            AI Accelerates Our Workflow. <br />
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-white mr-2">
              Human Expertise
            </span>
            <span className="text-[#FF5A1F] font-heading font-extrabold">Controls the Final Result.</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-sans font-normal leading-[1.68]">
            We use modern AI-assisted development tools, including{' '}
            <strong className="text-white font-semibold">Google AI Studio</strong> and{' '}
            <strong className="text-white font-semibold">Antigravity</strong>, to work more efficiently. Even so,
            the people responsible for your website's success are our team, not the software.
          </p>
        </div>

        {/* Most Important Key Message Banner (Editorial & Bold) */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 mb-12 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A1F] uppercase block mb-1">
                OUR NON-NEGOTIABLE COMMITMENT
              </span>
              <p className="text-2xl sm:text-3xl font-serif italic text-white tracking-normal font-normal">
                “AI is part of how we work. It is not what we sell.”
              </p>
            </div>
          </div>

          <div className="text-xs text-zinc-400 max-w-sm md:text-right leading-relaxed">
            Every website that reaches you has been strategically planned, coded, reviewed, tested,
            and approved by our developers.
          </div>
        </div>

        {/* Two-Column Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: How AI Accelerates Workflow */}
          <div className="lg:col-span-6 bg-zinc-900/90 rounded-2xl p-7 sm:p-8 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-zinc-800 text-[#FF5A1F] flex items-center justify-center border border-zinc-700">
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
                explore layout alternatives faster, and validate edge cases rapidly.
              </p>

              <div className="space-y-3">
                {aiAssistsWith.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                    <div className="w-4 h-4 rounded-full bg-[#FF5A1F]/20 text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-800 text-xs font-mono text-zinc-400">
              Tooling: Google AI Studio • Antigravity Ecosystem
            </div>
          </div>

          {/* Right: Where Human Expertise Controls the Outcome */}
          <div className="lg:col-span-6 bg-zinc-900/90 rounded-2xl p-7 sm:p-8 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Where Our Team Remains 100% Responsible
                  </h3>
                  <span className="text-xs text-[#FF5A1F] font-mono">
                    Aakar Digital Human Leadership
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6">
                Our designers and engineers maintain complete authority over craftsmanship,
                empathy, business alignment, and technical reliability.
              </p>

              {/* Fixed Issues 9 & 10: Removed truncate so points display fully without clipping */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {teamControls.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 p-2.5 rounded-lg bg-zinc-800/80 text-xs font-medium text-zinc-200 border border-zinc-700/60"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] flex-shrink-0 mt-1.5" />
                    <span className="leading-snug break-words">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-800 text-xs font-mono text-zinc-400">
              Outcome: Zero generic templates — only tested, bespoke production code.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
