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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#160a27]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div
        className="card max-w-3xl w-full overflow-hidden shadow-lift border border-[#4a2372]/20 relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Banner Header (LeadBricks Dark Panel) */}
        <div className="relative p-8 sm:p-10 text-white bg-gradient-to-r from-[#160a27] via-[#2A1245] to-[#4a2372] overflow-hidden">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="glass-chip text-xs font-bold text-[#fdb52b]">
              {project.category}
            </span>
            <span className="text-xs font-mono text-white/60">
              {project.clientType}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mb-2">
            {project.title}
          </h2>
          <p className="text-sm text-white/80 font-medium">
            {project.tagline}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto bg-[#f7f4f8]">
          {/* Transparent Notice */}
          <div className="p-4 rounded-xl bg-white border border-[#4a2372]/15 text-[#463f52] text-xs flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#4a2372] flex-shrink-0" />
            <span>
              <strong>Crafted Solution Standard:</strong> This project represents Aakar Digital's
              internal architectural benchmark for {project.category.toLowerCase()}.
            </span>
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4a2372] mb-2">
              Concept Overview & Objective
            </h3>
            <p className="text-sm text-[#463f52] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4a2372] mb-3">
              Included Functional Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.highlights.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#4a2372]/10 text-xs font-bold text-[#17111f]"
                >
                  <div className="w-4 h-4 rounded-full bg-[#4a2372]/10 text-[#4a2372] flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4a2372] mb-2.5">
              Technologies Utilized
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white border border-[#4a2372]/15 text-[#463f52]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-6 bg-white border-t border-[#4a2372]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="btn btn--ghost text-xs uppercase tracking-wider w-full sm:w-auto"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenQuoteWithProject(project.title);
            }}
            className="btn btn--primary text-xs uppercase tracking-wider w-full sm:w-auto"
          >
            <span>Request Website Like This</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
