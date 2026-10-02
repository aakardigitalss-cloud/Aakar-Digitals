import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Rocket, Globe, Shield, RefreshCw } from 'lucide-react';
import { LAUNCH_SUPPORT_STAGES } from '../data/content';

export const LaunchSupportSection: React.FC = () => {
  return (
    <section id="launch-support" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>End-to-End Lifecycle</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-4">
            Build → Test → Launch →{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#FF5A1F]">
              Support.
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            Getting a website online involves more than uploading files. We help clients with every
            step of going live, and stay available afterward.
          </p>
        </div>

        {/* 4-Stage Post-Development Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {LAUNCH_SUPPORT_STAGES.map((stage, idx) => (
            <div
              key={stage.stage}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/90 shadow-2xs hover:border-orange-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-9 h-9 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] font-mono font-bold text-xs flex items-center justify-center">
                    {stage.stage}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                    Phase {idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 mb-2">{stage.title}</h3>
                <p className="text-xs text-[#6B6B6B] leading-relaxed mb-5">
                  {stage.description}
                </p>

                {/* Tasks List */}
                <div className="space-y-2 pt-3 border-t border-zinc-100">
                  {stage.tasks.map((task, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F] flex-shrink-0" />
                      <span>{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 text-[11px] font-mono text-zinc-400 border-t border-zinc-100">
                Aakar Full Handover
              </div>
            </div>
          ))}
        </div>

        {/* 10 Launch Essentials Pill List */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/90 shadow-2xs">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-4">
            Included in Every Launch & Handover Checklist:
          </span>
          <div className="flex flex-wrap gap-2.5">
            {[
              'Domain connection',
              'Hosting setup',
              'SSL certificate',
              'Deployment automation',
              'Google Analytics',
              'Google Search Console',
              'Website handover walkthrough',
              'Maintenance guidelines',
              'CMS / updates instructions',
              'Prompt bug fixes',
            ].map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-zinc-200 text-xs font-semibold text-zinc-800 flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
