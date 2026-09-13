import React, { useState } from 'react';
import { ExternalLink, Sparkles, ArrowRight, Eye, Code, Layers } from 'lucide-react';
import { CONCEPT_PROJECTS } from '../data/content';
import { ProjectItem } from '../types';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenQuoteModal: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  onSelectProject,
  onOpenQuoteModal,
}) => {
  const [filterIndustry, setFilterIndustry] = useState<string>('All');

  const industries = ['All', 'Restaurants & Hospitality', 'Healthcare & Clinics', 'Real Estate & Properties', 'Startups & SaaS'];

  const filteredProjects =
    filterIndustry === 'All'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((p) => p.industry === filterIndustry);

  return (
    <section id="work" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Portfolio Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight">
              Our <span className="text-[#FF5A1F]">Work.</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
              Our portfolio reflects the range of websites we design and build. Each project is
              chosen to show design quality, working functionality, an understanding of the
              client's business, and a consistent experience across devices.
            </p>
          </div>

          <div className="text-left md:text-right">
            <span className="inline-block px-3 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 font-semibold text-xs mb-2">
              Honest Notice: Concept & Demo Projects
            </span>
            <p className="text-xs text-zinc-500 max-w-xs">
              Demonstrating our design & engineering standards while client work is in development.
            </p>
          </div>
        </div>

        {/* Industry Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setFilterIndustry(ind)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filterIndustry === ind
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'bg-white text-zinc-600 hover:text-zinc-900 border border-zinc-200/90'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="bg-white rounded-3xl overflow-hidden border border-zinc-200/90 hover:border-orange-300 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Project Visual Banner Simulation */}
              <div
                className="relative h-56 sm:h-64 p-6 flex flex-col justify-between text-white overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, #18181B 0%, #27272A 50%, ${project.accentColor} 140%)`,
                }}
              >
                <div className="flex items-center justify-between z-10">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider text-orange-200">
                    {project.badge}
                  </span>
                  <span className="text-xs font-mono text-zinc-300 bg-black/30 px-2.5 py-1 rounded-lg">
                    {project.country}
                  </span>
                </div>

                {/* Mockup Preview Inside Card */}
                <div className="my-auto text-center z-10">
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white group-hover:scale-105 transition-transform duration-300">
                    {project.name}
                  </h3>
                  <span className="text-xs text-zinc-300 font-medium tracking-wide">
                    {project.industry}
                  </span>
                </div>

                <div className="flex items-center justify-between z-10 pt-2 text-xs text-zinc-300">
                  <span>Interactive Architecture</span>
                  <button
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white text-white hover:text-zinc-900 font-semibold backdrop-blur-sm transition-all text-xs"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Concept</span>
                  </button>
                </div>
              </div>

              {/* Project Card Metadata (PDF Format Structure) */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
                    <span className="font-semibold text-zinc-700">{project.industry}</span>
                  </div>

                  <p className="text-sm text-zinc-700 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-1.5 mb-5 bg-[#FAF9F6] p-3.5 rounded-xl border border-zinc-200/60">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                      Included Architecture:
                    </span>
                    {project.keyFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-zinc-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Action Link */}
                  <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-bold text-zinc-900 group-hover:text-[#FF5A1F] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Explore Case Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={onOpenQuoteModal}
                      className="text-xs font-semibold text-[#FF5A1F] hover:underline"
                    >
                      Build Similar →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
