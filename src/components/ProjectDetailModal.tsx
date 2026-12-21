import React from 'react';
import { X, Check, ArrowRight, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenQuoteWithProject: (projectName: string) => void;
  origin?: { x: number; y: number } | null;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenQuoteWithProject,
  origin,
}) => {
  const offsetX =
    origin && typeof window !== 'undefined' ? origin.x - window.innerWidth / 2 : 0;
  const offsetY =
    origin && typeof window !== 'undefined' ? origin.y - window.innerHeight / 2 : 24;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] bg-[#160a27]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.25, x: offsetX, y: offsetY }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.25, x: offsetX, y: offsetY }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }}
            className="max-w-xl w-full max-h-[82vh] flex flex-col rounded-3xl bg-white/65 backdrop-blur-[22px] backdrop-saturate-[180%] overflow-hidden border border-white/90 shadow-[0_0_0_1px_rgba(74,35,114,0.12),0_24px_60px_-20px_rgba(22,10,39,0.45)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Modal Banner Header */}
            <div className="relative px-5 py-5 sm:px-6 sm:py-5 pr-12 text-white bg-gradient-to-r from-[#160a27]/85 via-[#2A1245]/80 to-[#4a2372]/80 backdrop-blur-md border-b border-white/20 overflow-hidden flex-shrink-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="glass-chip text-[11px] font-bold text-[#fdb52b] py-1 px-2.5">
                  {project.industry}
                </span>
                <span className="text-[11px] font-mono text-white/70">
                  {project.badge}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-1">
                {project.name}
              </h2>
              <p className="text-xs sm:text-sm text-white/80 font-medium">
                {project.country}
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-4 flex-1 min-h-0 overflow-y-auto bg-transparent">
              {/* Transparent Notice */}
              <div className="p-3 rounded-xl bg-white/55 backdrop-blur-md border border-white/75 text-[#463f52] text-xs flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#4a2372] flex-shrink-0" />
                <span>
                  <strong>Crafted Solution Standard:</strong> This project represents Aakar Digital's
                  internal architectural benchmark for {project.industry.toLowerCase()}.
                </span>
              </div>

              {/* Overview */}
              <div>
                <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4a2372] mb-1.5">
                  Concept Overview & Objective
                </h3>
                <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4a2372] mb-2">
                  Included Functional Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-white/55 backdrop-blur-md border border-white/75 text-xs font-bold text-[#17111f]"
                    >
                      <div className="w-4 h-4 rounded-full bg-[#4a2372]/15 text-[#4a2372] flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack */}
              <div>
                <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4a2372] mb-2">
                  Technologies Utilized
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-white/55 backdrop-blur-md border border-white/75 text-[#463f52]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="px-5 py-3.5 sm:px-6 bg-white/45 backdrop-blur-md border-t border-white/70 flex flex-col sm:flex-row items-center justify-between gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="btn btn--ghost btn--sm w-full sm:w-auto justify-center"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenQuoteWithProject(project.name);
                }}
                className="btn btn--primary btn--sm w-full sm:w-auto justify-center"
              >
                <span>Request Website Like This</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
