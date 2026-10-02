import React from 'react';
import { X, ExternalLink, Check, Sparkles, Layers, ArrowRight, Shield } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenQuoteWithProject: (projectName: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenQuoteWithProject,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-zinc-200 relative my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Banner Header */}
        <div
          className="relative p-8 sm:p-10 text-white overflow-hidden"
          style={{
            background: `linear-gradient(135deg, #18181B 0%, #27272A 60%, ${project.accentColor} 140%)`,
          }}
        >
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-orange-200">
              {project.badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/40 text-xs font-mono text-zinc-300">
              {project.country}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.1] text-white mb-2">
            {project.name}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            {project.industry}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
          {/* Transparent Notice */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-3">
            <Shield className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>
              <strong>Crafted Demo Concept:</strong> This project represents Aakar Digital's
              internal architectural standard for {project.industry.toLowerCase()}. Real client
              projects are built with this same standard of precision.
            </span>
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
              Concept Overview & Objective
            </h3>
            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features / Included Architecture */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Included Functional Architecture
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF9F6] border border-zinc-200 text-xs font-semibold text-zinc-800"
                >
                  <div className="w-4 h-4 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5">
              Technology Stack Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg bg-zinc-100 text-zinc-800 text-xs font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 bg-[#FAF9F6] border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-zinc-500 text-center sm:text-left">
            Interested in building a similar website for your business?
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-5 py-2.5 rounded-full border border-zinc-300 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenQuoteWithProject(project.name);
              }}
              className="w-1/2 sm:w-auto px-6 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#e04a12] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <span>Build Similar Website</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
