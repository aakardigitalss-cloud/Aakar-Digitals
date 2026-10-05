import React from 'react';
import { ArrowRight, Eye, Sparkles } from 'lucide-react';
import { CONCEPT_PROJECTS } from '../data/content';
import { ProjectItem } from '../types';

import restaurantImg from '../assets/images/portfolio_restaurant_1789285468584.jpg';
import healthcareImg from '../assets/images/portfolio_healthcare_1789285490565.jpg';
import realestateImg from '../assets/images/portfolio_realestate_1789285511565.jpg';
import ecommerceImg from '../assets/images/portfolio_ecommerce_1789285530784.jpg';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenQuoteModal: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  onSelectProject,
  onOpenQuoteModal,
}) => {
  const getProjectImage = (id: string, idx: number) => {
    switch (id) {
      case 'bhojan':
        return restaurantImg;
      case 'swasthya':
        return healthcareImg;
      case 'utkal':
        return realestateImg;
      case 'hastakala':
        return ecommerceImg;
      default: {
        const fallback = [restaurantImg, healthcareImg, realestateImg, ecommerceImg];
        return fallback[idx % fallback.length];
      }
    }
  };

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              SELECTED PROJECTS & PORTFOLIO
            </span>
          </div>

          <h2 id="work-title" className="display section-head__title">
            PROVEN CRAFT. <br />
            <span className="accent">WORKING SOLUTIONS.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Explore our featured website concepts and production web applications built for
            commercial performance, responsiveness, and conversion.
          </p>
        </div>

        {/* Bento Grid Portfolio */}
        <div className="bento gap-6">
          {CONCEPT_PROJECTS.map((project, idx) => {
            const projectImg = getProjectImage(project.id, idx);
            const isWide = idx === 0 || idx === 3;

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className={`card ${
                  isWide ? 'col-span-12 lg:col-span-7' : 'col-span-12 lg:col-span-5'
                } p-6 sm:p-7 flex flex-col justify-between group overflow-hidden transition-all duration-300 hover:shadow-lift`}
              >
                <div>
                  {/* Image container with LeadBricks zoom and glass chip */}
                  <div className="relative rounded-2xl overflow-hidden mb-6 aspect-[16/10] bg-[#160a27]">
                    <img
                      src={projectImg}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="glass-chip text-xs font-bold text-[#17111f]">
                        {project.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="p-2.5 rounded-full bg-white/90 hover:bg-white text-[#17111f] shadow-md transition-all cursor-pointer"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Title & Industry */}
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-xl sm:text-2xl font-black uppercase text-[#17111f] tracking-tight">
                      {project.name}
                    </h3>
                    <span className="text-xs font-mono font-bold text-[#4a2372] bg-[#4a2372]/10 px-2 py-0.5 rounded-md flex-shrink-0">
                      Architectural Standard
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#776f85] uppercase tracking-wider mb-2">
                    {project.industry}
                  </p>

                  <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Highlights pills */}
                  {project.keyFeatures && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.keyFeatures.slice(0, 3).map((hl, hIdx) => (
                        <span
                          key={hIdx}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-[#4a2372]/15 text-[#463f52]"
                        >
                          {hl}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Action footer */}
                <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#776f85] uppercase tracking-wider">
                    {project.country}
                  </span>

                  <button
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#4a2372] hover:text-[#2A1245] cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Bar */}
        <div className="card card--tint-purple mt-8 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xl font-black uppercase text-[#17111f]">
              Want a website tailored specifically to your industry?
            </h4>
            <p className="text-xs sm:text-sm text-[#463f52] mt-1">
              We design and engineer bespoke solutions with verified performance.
            </p>
          </div>
          <button onClick={onOpenQuoteModal} className="btn btn--primary flex-shrink-0">
            <span>Request Bespoke Proposal</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
