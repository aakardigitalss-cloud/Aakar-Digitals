import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ShieldAlert, Check, ShieldCheck } from 'lucide-react';
import { QUALITY_CHECKLIST } from '../data/content';

export const QualitySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'User Experience', 'Engineering', 'Performance & Security'];

  const filteredItems =
    activeCategory === 'All'
      ? QUALITY_CHECKLIST
      : QUALITY_CHECKLIST.filter((i) => i.category === activeCategory);

  return (
    <section id="quality" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quality & Testing Rigor</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-4">
            A Website Isn't Finished{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
              Until
            </span>
            <span className="text-[#FF5A1F] font-heading font-extrabold">It Works.</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            A good-looking website is only half the job. Before any website goes live, we check it
            against a full list of practical requirements across devices, browsers, and user flows.
          </p>
        </div>

        {/* Brand Statement Callout */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-white border border-orange-200/80 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FF5A1F] text-white flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A1F] uppercase block mb-1">
                The Aakar Standard
              </span>
              <p className="text-xl sm:text-2xl font-serif italic text-zinc-900 leading-snug font-normal">
                “We don't consider a website finished just because it looks good. It needs to work.”
              </p>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#FF5A1F] text-white shadow-xs'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 11-Point Interactive Quality Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-2xs hover:border-orange-300 hover:shadow-md transition-all flex items-start gap-4 group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-zinc-900">{item.title}</h4>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-zinc-100 text-zinc-500">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
