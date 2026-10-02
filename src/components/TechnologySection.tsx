import React from 'react';
import {
  PenTool,
  Laptop,
  Server,
  Database,
  Cloud,
  Share2,
  Sparkles,
  Check,
} from 'lucide-react';
import { TECH_CATEGORIES } from '../data/content';

export const TechnologySection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'PenTool':
        return PenTool;
      case 'Laptop':
        return Laptop;
      case 'Server':
        return Server;
      case 'Database':
        return Database;
      case 'Cloud':
        return Cloud;
      case 'Share2':
        return Share2;
      case 'Sparkles':
        return Sparkles;
      default:
        return Laptop;
    }
  };

  return (
    <section id="technology" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Architecture & Frameworks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-4">
            Technology Chosen for{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
              Real
            </span>
            <span className="text-[#FF5A1F] font-heading font-extrabold">Needs.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            We choose technology based on what each project actually needs, not a fixed stack. Below
            is the range of tools, platforms, and AI-accelerated frameworks we work with.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_CATEGORIES.map((cat) => {
            const Icon = getIcon(cat.icon);
            const isAi = cat.category.includes('AI-Assisted');

            return (
              <div
                key={cat.category}
                className={`rounded-3xl p-7 border transition-all flex flex-col justify-between ${
                  isAi
                    ? 'bg-zinc-900 text-white border-zinc-800 shadow-md md:col-span-2 lg:col-span-1'
                    : 'bg-white text-zinc-900 border-zinc-200/90 shadow-2xs hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        isAi
                          ? 'bg-[#FF5A1F] text-white'
                          : 'bg-[#FFF0E8] text-[#FF5A1F]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3
                        className={`text-lg font-bold leading-snug ${
                          isAi ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        {cat.category}
                      </h3>
                      <span
                        className={`text-[11px] block ${
                          isAi ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {cat.description}
                      </span>
                    </div>
                  </div>

                  {/* List of tools */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                          isAi
                            ? 'bg-zinc-800 border-zinc-700 text-zinc-200'
                            : 'bg-[#FAF9F6] border-zinc-200 text-zinc-700'
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-6 pt-4 border-t text-[11px] font-mono ${
                    isAi ? 'border-zinc-800 text-orange-400' : 'border-zinc-100 text-zinc-400'
                  }`}
                >
                  {isAi ? 'Speed & Prototyping' : 'Production Grade'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
