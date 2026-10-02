import React, { useState } from 'react';
import { CASE_STUDIES_DATA } from '../data/content';
import { Sparkles, FileText, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export const CaseStudiesSection: React.FC = () => {
  const [activeCaseIndex, setActiveCaseIndex] = useState<number>(0);

  const activeCase = CASE_STUDIES_DATA[activeCaseIndex];

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Structured Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-4">
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1.5">
              Case
            </span>
            <span className="text-[#FF5A1F] font-heading font-extrabold">Studies.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            A closer look at how we approach specific projects, from the initial challenge to the
            final outcome.
          </p>
        </div>

        {/* Case Study Selector Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {CASE_STUDIES_DATA.map((cs, idx) => (
            <button
              key={cs.id}
              onClick={() => setActiveCaseIndex(idx)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCaseIndex === idx
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'bg-white text-zinc-600 hover:text-zinc-900 border border-zinc-200/90'
              }`}
            >
              Case Study {idx + 1}: {cs.client.replace('[CLIENT: ', '').replace(']', '')}
            </button>
          ))}
        </div>

        {/* Structured Case Study Container following PDF Fields Verbatim */}
        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-zinc-200/90 shadow-sm relative overflow-hidden">
          {/* Top Banner Indicator */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-zinc-200 gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-[#FF5A1F] uppercase tracking-wider">
                Project Dossier • PDF Schema Compliant
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">
                {activeCase.client}
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium self-start sm:self-center">
              Awaiting Live Client Release Confirmation
            </span>
          </div>

          {/* Grid of 5 Mandatory PDF Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
            {/* 01. Client & Industry */}
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                01. Client & Industry
              </span>
              <p className="text-sm font-semibold text-zinc-900">{activeCase.client}</p>
              <p className="text-xs text-zinc-600">{activeCase.industry}</p>
            </div>

            {/* 02. The Challenge */}
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                02. Initial Challenge
              </span>
              <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-mono">
                {activeCase.challenge}
              </p>
            </div>

            {/* 03. Strategic Solution */}
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                03. Strategic Solution
              </span>
              <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-mono">
                {activeCase.solution}
              </p>
            </div>

            {/* 04. Engineering & Development */}
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-zinc-200/70 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A1F]">
                04. Development Details
              </span>
              <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-mono">
                {activeCase.development}
              </p>
            </div>
          </div>

          {/* 05. Outcome / Results (Honest Placeholder) */}
          <div className="p-6 rounded-2xl bg-zinc-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
                05. Final Outcome
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 font-mono">
                {activeCase.outcome}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
              <span>Zero Fake Analytics</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
